/* Score-only epilogue matching. Ranges and tie order are authored in endings.yml. */
(function (global) {
  "use strict";
  const METER_IDS = ["learner", "personalLife", "colleagues", "instructor", "university", "society"];
  function fail(message) { throw new Error(message); }
  function validateRules(rules) {
    if (!rules || !Number.isInteger(rules.scoreMin) || !Number.isInteger(rules.scoreMax) || rules.scoreMin >= rules.scoreMax) fail("The epilogue score bounds are invalid.");
    if (!rules.weights || Object.keys(rules.weights).length !== METER_IDS.length || !METER_IDS.every(id => Number.isInteger(rules.weights[id]) && rules.weights[id] > 0)) fail("Each epilogue meter needs a positive whole-number weight.");
    if (!Array.isArray(rules.profiles) || rules.profiles.length !== 4) fail("Exactly four epilogue profiles are required.");
    const ids = new Set(), priorities = new Set();
    rules.profiles.forEach(profile => {
      if (!profile || typeof profile.id !== "string" || !/^[a-z][a-z0-9-]*$/.test(profile.id) || ids.has(profile.id)) fail("Epilogue identifiers must be unique.");
      ids.add(profile.id);
      if (!Number.isInteger(profile.tieOrder) || profile.tieOrder < 1 || priorities.has(profile.tieOrder)) fail("Epilogue tie priorities must be unique positive whole numbers.");
      priorities.add(profile.tieOrder);
      if (!profile.targets || Object.keys(profile.targets).length !== METER_IDS.length) fail("Each epilogue needs all six target ranges.");
      METER_IDS.forEach(id => {
        const range = profile.targets[id];
        if (!Array.isArray(range) || range.length !== 2 || !range.every(Number.isInteger) || range[0] < rules.scoreMin || range[1] > rules.scoreMax || range[0] > range[1]) fail("An epilogue target range is invalid: " + profile.id + "/" + id);
      });
    });
    return true;
  }
  function rankEndings(scores, rules) {
    validateRules(rules);
    if (!scores || Array.isArray(scores) || Object.keys(scores).length !== METER_IDS.length || !METER_IDS.every(id => Number.isInteger(scores[id]) && scores[id] >= rules.scoreMin && scores[id] <= rules.scoreMax)) fail("Epilogue selection needs exactly six valid final scores.");
    return rules.profiles.map(profile => {
      const mismatch = METER_IDS.reduce((sum, id) => {
        const [low, high] = profile.targets[id];
        const gap = Math.max(low - scores[id], 0, scores[id] - high);
        return sum + rules.weights[id] * gap * gap;
      }, 0);
      return {id: profile.id, mismatch, tieOrder: profile.tieOrder};
    }).sort((a, b) => a.mismatch - b.mismatch || a.tieOrder - b.tieOrder);
  }
  function selectEnding(scores, rules) { return rankEndings(scores, rules)[0]; }
  const api = {METER_IDS, validateRules, rankEndings, selectEnding};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.AdventureEpilogues = api;
})(typeof window !== "undefined" ? window : globalThis);
