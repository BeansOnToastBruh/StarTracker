/**
 * Current Star Citizen LIVE target.
 * Patch notes, UEX stock preference, and contract balance tweaks read this
 * instead of hardcoding a version in each module.
 */

const CURRENT_LIVE_PATCH = "4.10.3";
const CURRENT_LIVE_BUILD = "4.10.3-LIVE.13165946";

const RSI_PATCH_PAGES = [
  {
    wikiId: 21429,
    versionRe: /^4\.10\.3$/,
    majorVersion: "4.10.3",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21429-Star-Citizen-Alpha-4103",
    fallbackIntro: [
      "IAE 2956 and the Vanduul Incursion in Nyx. New ships: RSI Galaxy and Anvil Liberator.",
      "Salvage hull buffers increased (Reclaimer 448 SCU, MOTH 240, Vulture 16, Fortune 14, Salvation 8).",
      "High Risk Target bounties award 4,000 Bounty Hunters Guild reputation. Size 5 and 7 torpedoes arm at 700m.",
    ],
  },
  {
    wikiId: 21351,
    versionRe: /^4\.10\.2$/,
    majorVersion: "4.10.2",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21351-Star-Citizen-Alpha-4102",
    fallbackIntro: [
      "RSI Discovery Month, Constellation Mk IV rework, physics networking overhaul, and bug fixes.",
      "Open the RSI patch notes link for the full LIVE build list.",
    ],
  },
  {
    wikiId: 21330,
    versionRe: /^4\.10\.1$/,
    majorVersion: "4.10.1",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21330-Star-Citizen-Alpha-4101",
    fallbackIntro: [
      "Official RSI patch notes for this LIVE build.",
      "Open the RSI link below for the full feature and bug-fix list.",
    ],
  },
  {
    wikiId: 21293,
    versionRe: /^4\.10$/,
    majorVersion: "4.10",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21293-Star-Citizen-Alpha-410",
    fallbackIntro: [
      "Siege of Orison and the Alpha 4.10 LIVE feature set.",
      "Open the RSI link below for the full feature and bug-fix list.",
    ],
  },
  {
    wikiId: 21245,
    versionRe: /^4\.9(?:\.\d+)?$/,
    majorVersion: "4.9",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21245-Star-Citizen-Alpha-49",
    fallbackIntro: [
      "Official RSI patch notes for this LIVE build.",
      "Open the RSI link below for the full feature and bug-fix list.",
    ],
  },
  {
    wikiId: 21168,
    versionRe: /^4\.8(?:\.\d+)?$/,
    majorVersion: "4.8",
    url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21168-Star-Citizen-Alpha-48",
    fallbackIntro: [
      "Official RSI patch notes for this LIVE build.",
      "Open the RSI link below for the full feature and bug-fix list.",
    ],
  },
];

/**
 * Datamines lag balance passes. Apply known 4.10.3 contract changes
 * when the bundled seed still has the previous numbers.
 */
function applyLiveContractBalance(mission) {
  if (!mission) return mission;
  const title = String(mission.title || "");
  const faction = String(
    mission.faction?.name || mission.mission_giver || ""
  );
  if (
    /high risk target/i.test(title) &&
    /bounty/i.test(faction) &&
    Number(mission.reputation_amount) === 2000
  ) {
    return {
      ...mission,
      reputation_amount: 4000,
      balanceNote:
        "4.10.3 raised High Risk Target Bounty Hunters Guild rep from 2000 to 4000",
    };
  }
  return mission;
}

module.exports = {
  CURRENT_LIVE_PATCH,
  CURRENT_LIVE_BUILD,
  RSI_PATCH_PAGES,
  applyLiveContractBalance,
};
