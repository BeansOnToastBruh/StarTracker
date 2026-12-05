/**
 * LIVE patch target and the 4.10.3 contract balance tweak.
 */
const assert = require("assert");
const {
  CURRENT_LIVE_PATCH,
  CURRENT_LIVE_BUILD,
  RSI_PATCH_PAGES,
  applyLiveContractBalance,
} = require("../electron/livePatch");
const { CURRENT_LIVE_PATCH: stockPatch } = require("../electron/uexStock");

assert.strictEqual(CURRENT_LIVE_PATCH, "4.10.3");
assert.strictEqual(stockPatch, CURRENT_LIVE_PATCH, "UEX stock uses the same LIVE patch");
assert.ok(CURRENT_LIVE_BUILD.startsWith("4.10.3-LIVE."));
assert.strictEqual(RSI_PATCH_PAGES[0].majorVersion, "4.10.3");
assert.strictEqual(RSI_PATCH_PAGES[0].wikiId, 21429);
assert.ok(RSI_PATCH_PAGES[0].fallbackIntro.length >= 2);

const bumped = applyLiveContractBalance({
  title: "Bounty Hunt: High Risk Target",
  reputation_amount: 2000,
  faction: { name: "Bounty Hunters Guild" },
});
assert.strictEqual(bumped.reputation_amount, 4000, "4.10.3 high-risk BHG rep");

const untouched = applyLiveContractBalance({
  title: "Bounty Hunt: High Risk Target",
  reputation_amount: 4000,
  faction: { name: "Bounty Hunters Guild" },
});
assert.strictEqual(untouched.reputation_amount, 4000, "already-updated rep stays");

const otherFaction = applyLiveContractBalance({
  title: "High Risk Target",
  reputation_amount: 2000,
  faction: { name: "Headhunters" },
});
assert.strictEqual(
  otherFaction.reputation_amount,
  2000,
  "only Bounty Hunters Guild rows are rewritten"
);

console.log("test-live-patch: OK");
