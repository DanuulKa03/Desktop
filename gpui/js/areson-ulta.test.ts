import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import {
  PULSAR_COMMAND as CMD, PULSAR_CONFIG_PACKET_LENGTH, PULSAR_FLASH as FLASH,
  pulsarDataChecksum, pulsarEncodePollingRate, pulsarVgnEncodeDpi,
} from "@openmouse/protocol/pulsar";
import { FALLEN_RGB_ADDRESS } from "@openmouse/protocol/fallen";
import { connectToInterface, listCandidateInterfaces } from "./native-hid/scan";
import { setDpi, setLighting, setPollingRate } from "./native-hid/write";
import { isHidOpenLocked } from "./native-hid/hid-open-lock";

// The two control collections from the 189-byte interface 01 descriptor
// (25a7-fa7c.json). Edge Air Ultra has the same descriptor. Neither the
// descriptor nor the receiver's product string identifies the mouse.
const items = [{ reportSize: 8, reportCount: 16 }];
const receiver = {
  key: "25a7:fa7c", vendorId: 0x25a7, productId: 0xfa7c,
  manufacturerString: "", productString: "2.4G Wireless Receiver",
  collections: [
    { usagePage: 0xff01, usage: 0, children: [], inputReports: [{ reportId: 9, items }], outputReports: [], featureReports: [] },
    { usagePage: 0xff02, usage: 2, children: [], inputReports: [], outputReports: [], featureReports: [{ reportId: 8, items }] },
  ],
};

// Synthetic identities. Ulta's pair comes from Cfg.ini [DEV_1]. No Edge CID/MID is assumed.
const ULTA = [0x08, 0x07];
const LAMZU = [0x27, 0x01];
type Identity = number[] | null;

async function plugIn(t: TestContext, initial: Identity = ULTA) {
  const globals = globalThis as any;
  const { __host, window } = globals;
  globals.window ??= globalThis;
  t.after(() => {
    if (__host === undefined) delete globals.__host;
    else globals.__host = __host;
    if (window === undefined) delete globals.window;
    else globals.window = window;
  });

  const flash = new Uint8Array(FLASH.performanceTime + 2);
  flash.set([1, 0x54, 1, 0x54, 0, 0x55]); // 1000 Hz, one active stage
  flash.set(pulsarVgnEncodeDpi(800), FLASH.dpiValues);
  flash.set([0, 0xff, 0, 0xff, 3, 0xfc, 0x58], FALLEN_RGB_ADDRESS);
  const sessions: number[][] = [];
  let opened = false;
  let listeners = 0;
  let identity = initial;
  globals.__host = {
    setInputListeners(routes: unknown[]) { listeners = routes.length; },
    async invoke(command: string, args: string) {
      const { vendorIds, key } = JSON.parse(args);
      if (command === "hid_list_interfaces") return JSON.stringify(vendorIds.includes(receiver.vendorId) ? [receiver] : []);
      if (command === "hid_take_ended") return "[]";
      if (command === "log_line") return "";
      assert.equal(key, receiver.key);
      assert.equal(command, opened ? "hid_close" : "hid_open");
      opened = command === "hid_open";
      if (opened) sessions.push([]);
      return "";
    },
    async hidSendFeatureReport(key: string, vid: number, pid: number, id: number, data: Uint8Array) {
      assert.ok(opened);
      assert.deepEqual([key, vid, pid, id], [receiver.key, receiver.vendorId, receiver.productId, 8]);
      const [command, , high, low, length] = data;
      sessions.at(-1)!.push(command);
      const reply = new Uint8Array(PULSAR_CONFIG_PACKET_LENGTH);
      reply.set(data.subarray(0, 5));
      const address = (high << 8) | low;
      if (command === CMD.encryptionData) {
        if (!identity) return; // A real driver timeout on the simulated link.
        reply.set(data.subarray(5, 9), 5);
        reply.set(identity, 9);
      }
      if (command === CMD.deviceOnline) reply[5] = 1;
      if (command === CMD.readFlashData) reply.set(flash.subarray(address, address + length), 5);
      if (command === CMD.writeFlashData) flash.set(data.subarray(5, 5 + length), address);
      reply[15] = pulsarDataChecksum(Uint8Array.of(9, ...reply.subarray(0, 15)));
      globals.__dispatchInputReport(key, 9, reply);
    },
  };
  const candidates = await listCandidateInterfaces();
  assert.equal(candidates.length, 1);
  const { info, brands } = candidates[0];
  assert.deepEqual(brands, ["Pulsar"]);
  function assertClosed(sessionCount: number) {
    assert.equal(sessions.length, sessionCount);
    assert.equal(opened, false);
    assert.equal(listeners, 0);
    assert.equal(isHidOpenLocked(info.key), false);
  }
  const { status, driver } = await connectToInterface(info);
  assert.equal(driver, "PulsarAresonHidClient");
  assertClosed(1);
  assert.equal(sessions[0][0], CMD.encryptionData);
  assert.ok(!sessions[0].includes(CMD.writeFlashData));
  assert.equal(status.dpi, 800);
  assert.equal(status.pollingRateHz, 1000);
  if (initial === ULTA) assert.equal(status.name, "ARDOR GAMING Ulta");

  const afterWrite = (expectedProbes?: number) => {
    assertClosed(2);
    const commands = sessions[1];
    const writes = commands.filter((cmd) => cmd === CMD.writeFlashData).length;
    t.diagnostic(`commands [${commands.map(cmd => cmd.toString(16).padStart(2, "0")).join(" ")}], 0x07 count ${writes}`);
    if (writes && commands[0] !== CMD.encryptionData) t.diagnostic("MP-3: write without identification on this client");
    if (writes) {
      assert.ok(commands.slice(commands.indexOf(CMD.writeFlashData) + 1).includes(CMD.readFlashData));
    }
    if (expectedProbes !== undefined) {
      assert.equal(commands[0], CMD.encryptionData);
      assert.equal(commands.filter((cmd) => cmd === CMD.encryptionData).length, expectedProbes);
    }
    return writes;
  };
  return { info, status, flash, afterWrite, change: (next: Identity) => { identity = next; } };
}

test("the shared Edge/Ulta descriptor alone does not identify an Ulta", async (t) => {
  const { status } = await plugIn(t, [0x7d, 0x3e]);
  assert.notEqual(status.name, "ARDOR GAMING Ulta");
});

for (const dpi of [1600, 26_000]) {
  test(`changing Ulta DPI to ${dpi} on a fresh client`, async (t) => {
    const { info, flash, afterWrite } = await plugIn(t);
    const applied = await setDpi(info, dpi).catch((error) => {
      // MP-4: a fresh client currently uses the X2 limit. Accept a verified fix too.
      assert.equal(dpi, 26_000);
      assert.match(error.message, /26000 DPI is not supported/);
      t.diagnostic("MP-4: rejected before the driver identified Ulta");
      return null;
    });
    assert.equal(afterWrite(), applied === null ? 0 : 1);
    if (applied !== null) assert.equal(applied, dpi);
    assert.deepEqual(flash.slice(FLASH.dpiValues, FLASH.dpiValues + 4), pulsarVgnEncodeDpi(applied ?? 800));
  });
}

test("setting static RGB on a fresh Ulta client", async (t) => {
  const { info, status, afterWrite } = await plugIn(t);
  assert.ok(status.lighting);
  const applied = await setLighting(info, { ...status.lighting, mode: "Static", color: "#00ff00", brightness: 60 }).catch((error) => {
    assert.match(error.message, /does not support changing the lighting/);
    t.diagnostic("MP-5: rejected before the driver identified Ulta");
    return null;
  });
  assert.equal(afterWrite(), applied === null ? 0 : 1);
  if (applied !== null) assert.equal(applied.color, "#00ff00");
});

for (const [scenario, identity] of [["Ulta", ULTA], ["a different model", LAMZU], ["no identity reply", null]] as const) {
  test(`500 Hz on a fresh client with ${scenario}`, async (t) => {
    const { info, flash, change, afterWrite } = await plugIn(t);
    change(identity);
    const applied = await setPollingRate(info, 500).catch((error) => {
      if (identity === ULTA) throw error;
      assert.match(error.message, /model mismatch|identity mismatch|could not confirm (?:the )?model|did not answer command 0x01/i);
      return null;
    });
    const writes = afterWrite(identity === null ? 2 : 1);
    // Characterise the current path, without making an unsafe write a requirement.
    if (identity !== ULTA && writes) t.diagnostic("MP-3 / DESK-4: unexpected write without a confirmed Ulta");
    assert.equal(writes, applied === null ? 0 : 1);
    if (applied !== null) assert.equal(applied, 500);
    assert.equal(flash[FLASH.reportRate], pulsarEncodePollingRate(applied ?? 1000));
  });
}
