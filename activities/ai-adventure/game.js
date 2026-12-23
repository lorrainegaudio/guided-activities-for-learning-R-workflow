/* Human-Centered AI Adventure. Story text is authored in the QMD fragments. */
(function (global) {
  "use strict";

  const SCHEMA_VERSION = 1;
  const DAY = 86400000;
  const copy = value => JSON.parse(JSON.stringify(value));
  const timestamp = now => Number.isFinite(now) ? now : Date.now();
  const fail = message => { throw new Error(message); };
  const sameStats = (config, a, b) => Boolean(a && b) &&
    Object.keys(a).length === config.meters.length &&
    Object.keys(b).length === config.meters.length &&
    config.meters.every(meter => a[meter.id] === b[meter.id]);

  const facesForCharacter = (outcome, characterId) =>
    outcome.facesByCharacter?.[characterId] ?? outcome.faces;

  function fixedOutcomeForCharacter(choice, characterId) {
    const variants = choice.fixedByCharacter;
    if (variants && Object.hasOwn(variants, characterId)) {
      return {effects: variants[characterId].effects, characterId};
    }
    return {effects: choice.effects, characterId: null};
  }

  function validateConfig(config) {
    if (!config || !Array.isArray(config.meters) || !config.meters.length) fail("The meter settings are missing.");
    if (!(Number.isInteger(config.minScore) && Number.isInteger(config.maxScore) && config.maxScore > config.minScore)) fail("The score range is invalid.");
    if (!config.contentVersion || !config.storageKey) fail("The game version or storage key is missing.");
    const ids = new Set();
    config.meters.forEach(meter => {
      if (!meter.id || !meter.label || ids.has(meter.id)) fail("Meter identifiers must be unique.");
      ids.add(meter.id);
    });
    function checkEffects(effects) {
      if (!effects || typeof effects !== "object" || Array.isArray(effects)) fail("A choice's score changes are missing.");
      Object.entries(effects).forEach(([id, value]) => {
        if (!ids.has(id) || !Number.isInteger(value)) fail("A score change has an unknown meter or a noninteger value.");
      });
    }
    const characterIds = new Set();
    if (!Array.isArray(config.characters) || !config.characters.length) fail("The character settings are missing.");
    config.characters.forEach(character => {
      if (!character.id || characterIds.has(character.id)) fail("Character identifiers must be unique.");
      characterIds.add(character.id);
      if (!character.starts || Object.keys(character.starts).length !== ids.size) fail("Each character needs all starting values.");
      config.meters.forEach(meter => {
        const value = character.starts[meter.id];
        if (!Number.isInteger(value) || value < config.minScore || value > config.maxScore) fail("A character starting value is out of range.");
      });
    });
    const vignetteIds = new Set();
    if (!Array.isArray(config.vignettes) || !config.vignettes.length) fail("The vignette order is missing.");
    config.vignettes.forEach(vignette => {
      if (!vignette.id || vignetteIds.has(vignette.id)) fail("Vignette identifiers must be unique.");
      vignetteIds.add(vignette.id);
      if (!Array.isArray(vignette.choices) || vignette.choices.length !== 4) fail("Every vignette needs four choices.");
      const choiceIds = new Set();
      vignette.choices.forEach(choice => {
        if (!choice.id || choiceIds.has(choice.id)) fail("Choice identifiers must be unique within a vignette.");
        choiceIds.add(choice.id);
        checkEffects(choice.effects);
        const variants = choice.fixedByCharacter;
        if (variants !== undefined) {
          if (!variants || typeof variants !== "object" || Array.isArray(variants)) fail("Character-specific fixed outcomes must be a mapping.");
          Object.entries(variants).forEach(([characterId, variant]) => {
            if (!characterIds.has(characterId)) fail("A fixed outcome names an unknown character.");
            checkEffects(variant?.effects);
          });
        }
        if (choice.dice) {
          const dice = choice.dice;
          if (!Number.isInteger(dice.sides) || dice.sides < 2 || dice.sides > 100) fail("A die needs between two and one hundred sides.");
          if (!Array.isArray(dice.outcomes) || !dice.outcomes.length) fail("A dice event needs outcomes.");
          const results = new Set();
          function checkFaces(faces) {
            if (!Array.isArray(faces) || faces.some(face => !Number.isInteger(face) || face < 1 || face > dice.sides) ||
                new Set(faces).size !== faces.length) fail("A die has an invalid or repeated face.");
          }
          dice.outcomes.forEach(outcome => {
            if (!outcome.id || results.has(outcome.id)) fail("Dice result identifiers must be unique.");
            results.add(outcome.id);
            checkEffects(outcome.effects);
            checkFaces(outcome.faces);
            if (outcome.facesByCharacter !== undefined) {
              const overrides = outcome.facesByCharacter;
              if (!overrides || typeof overrides !== "object" || Array.isArray(overrides)) fail("Character-specific die faces must be a mapping.");
              Object.entries(overrides).forEach(([characterId, faces]) => {
                if (!characterIds.has(characterId)) fail("A die face override names an unknown character.");
                checkFaces(faces);
              });
            }
          });
          characterIds.forEach(characterId => {
            const faces = dice.outcomes.flatMap(outcome => facesForCharacter(outcome, characterId));
            if (faces.length !== dice.sides || new Set(faces).size !== dice.sides) {
              fail("Every die face must lead to exactly one outcome for " + characterId + ".");
            }
          });
        }
      });
    });
    return true;
  }

  function percentage(config, points) {
    return Math.round(((points - config.minScore) / (config.maxScore - config.minScore)) * 100);
  }

  function applyEffects(config, stats, effects) {
    return Object.fromEntries(config.meters.map(meter => [meter.id,
      Math.max(config.minScore, Math.min(config.maxScore, stats[meter.id] + (effects[meter.id] || 0)))
    ]));
  }

  function createInitialState(config, now) {
    return {schemaVersion: SCHEMA_VERSION, contentVersion: config.contentVersion,
      character: null, phase: "welcome", index: 0, stats: {}, history: [], updatedAt: timestamp(now)};
  }

  function selectCharacter(config, state, characterId, now) {
    if (state.phase !== "welcome") fail("A character has already been chosen.");
    const character = config.characters.find(item => item.id === characterId);
    if (!character) fail("This character does not exist.");
    return {...copy(state), character: characterId, phase: "starting", stats: copy(character.starts), updatedAt: timestamp(now)};
  }

  function beginAdventure(config, state, now) {
    if (state.phase !== "starting") fail("The starting-point summary must come first.");
    return {...copy(state), phase: "choice", updatedAt: timestamp(now)};
  }

  function choose(config, state, choiceId, now) {
    if (state.phase !== "choice") fail("This decision has already been committed.");
    const vignette = config.vignettes[state.index];
    const choice = vignette && vignette.choices.find(item => item.id === choiceId);
    if (!choice) fail("This choice does not exist.");
    const next = copy(state);
    next.history.push({vignetteId: vignette.id, choiceId: choice.id, roll: null});
    const fixedOutcome = fixedOutcomeForCharacter(choice, state.character);
    next.stats = applyEffects(config, state.stats, fixedOutcome.effects);
    next.phase = choice.dice ? "roll" : "feedback";
    next.updatedAt = timestamp(now);
    return next;
  }

  function resolveDice(config, state, face, now) {
    if (state.phase !== "roll") fail("There is no unresolved dice event.");
    const vignette = config.vignettes[state.index];
    const entry = state.history[state.history.length - 1];
    const choice = vignette.choices.find(item => item.id === entry.choiceId);
    if (entry.roll || !choice.dice || !Number.isInteger(face)) fail("This dice event cannot be rolled again.");
    const outcome = choice.dice.outcomes.find(item => facesForCharacter(item, state.character).includes(face));
    if (!outcome) fail("The rolled face is out of range.");
    const next = copy(state);
    next.history[next.history.length - 1].roll = {face, outcomeId: outcome.id};
    next.stats = applyEffects(config, state.stats, outcome.effects);
    next.phase = "feedback";
    next.updatedAt = timestamp(now);
    return next;
  }

  function continueAdventure(config, state, now) {
    if (state.phase !== "feedback") fail("Resolve this choice before continuing.");
    const next = copy(state);
    next.index += 1;
    next.phase = next.index === config.vignettes.length ? "conclusion" : "choice";
    next.updatedAt = timestamp(now);
    return next;
  }

  function validateState(config, candidate, now) {
    try {
      validateConfig(config);
      if (!candidate || candidate.schemaVersion !== SCHEMA_VERSION || candidate.contentVersion !== config.contentVersion) fail("This saved run belongs to a different template version.");
      if (!Number.isFinite(candidate.updatedAt) || candidate.updatedAt > timestamp(now) + 60000) fail("The saved time is invalid.");
      if (timestamp(now) - candidate.updatedAt > (config.storageDays || 7) * DAY) fail("This saved run has expired.");
      if (!Array.isArray(candidate.history) || candidate.history.length > config.vignettes.length) fail("The saved history is invalid.");
      if (!Number.isInteger(candidate.index) || candidate.index < 0 || candidate.index > config.vignettes.length) fail("The saved position is invalid.");
      let reconstructed = createInitialState(config, candidate.updatedAt);
      if (!candidate.character) {
        if (candidate.phase !== "welcome" || candidate.index !== 0 || candidate.history.length || !candidate.stats || Object.keys(candidate.stats).length) fail("The saved opening state is invalid.");
      } else {
        reconstructed = selectCharacter(config, reconstructed, candidate.character, candidate.updatedAt);
        if (candidate.phase !== "starting" || candidate.history.length) {
          reconstructed = beginAdventure(config, reconstructed, candidate.updatedAt);
        }
        candidate.history.forEach((entry, index) => {
          if (!entry || entry.vignetteId !== config.vignettes[index].id) fail("The saved vignette order is invalid.");
          reconstructed = choose(config, reconstructed, entry.choiceId, candidate.updatedAt);
          const currentChoice = config.vignettes[index].choices.find(item => item.id === entry.choiceId);
          if (entry.roll !== null) {
            if (!entry.roll || !currentChoice.dice) fail("The saved dice result is invalid.");
            reconstructed = resolveDice(config, reconstructed, entry.roll.face, candidate.updatedAt);
            const restored = reconstructed.history[index].roll;
            if (restored.outcomeId !== entry.roll.outcomeId) fail("The saved die face and outcome disagree.");
          }
          if (index < candidate.history.length - 1 || candidate.index === index + 1) {
            reconstructed = continueAdventure(config, reconstructed, candidate.updatedAt);
          }
        });
      }
      if (reconstructed.phase !== candidate.phase || reconstructed.index !== candidate.index) fail("The saved screen and history disagree.");
      if (candidate.character && !sameStats(config, reconstructed.stats, candidate.stats)) fail("The saved scores do not match the committed decisions.");
      return {valid: true, state: reconstructed, error: null};
    } catch (error) {
      return {valid: false, state: null, error: error.message};
    }
  }

  function getDecisionBreakdown(config, state, index) {
    const target = Number.isInteger(index) ? index : state.history.length - 1;
    if (target < 0 || target >= state.history.length) fail("This decision has not been made.");
    const character = config.characters.find(item => item.id === state.character);
    let stats = copy(character.starts);
    for (let position = 0; position <= target; position += 1) {
      const entry = state.history[position];
      const vignette = config.vignettes[position];
      const choice = vignette.choices.find(item => item.id === entry.choiceId);
      const before = copy(stats);
      const fixedOutcome = fixedOutcomeForCharacter(choice, state.character);
      const fixedAfter = applyEffects(config, before, fixedOutcome.effects);
      const outcome = entry.roll ? choice.dice.outcomes.find(item => item.id === entry.roll.outcomeId) : null;
      const rollAfter = outcome ? applyEffects(config, fixedAfter, outcome.effects) : fixedAfter;
      if (position === target) return {entry, vignette, choice, fixedOutcome, outcome, before, fixedAfter, rollAfter};
      stats = rollAfter;
    }
  }

  const api = {SCHEMA_VERSION, validateConfig, percentage, applyEffects, createInitialState,
    selectCharacter, beginAdventure, choose, resolveDice, continueAdventure, validateState, getDecisionBreakdown};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.AdventureEngine = api;

  function initialize() {
    const root = document.getElementById("ai-adventure");
    if (!root) return;
    const source = document.getElementById("adventure-source");
    const stage = document.getElementById("adventure-stage");
    const meterRegion = document.getElementById("adventure-meters");
    const live = document.getElementById("adventure-status");
    const saveControl = document.getElementById("save-progress");
    const storageStatus = document.getElementById("storage-status");
    let narrationUrls = {};
    let currentNarration = null;
    let narrationPlayer = null;
    const soundControl = document.getElementById("sound-effects");
    const soundClips = {
      selection: document.getElementById("adventure-sound-selection"),
      dice: document.getElementById("adventure-sound-dice"),
      paladin: document.getElementById("adventure-sound-paladin"),
      tinkerer: document.getElementById("adventure-sound-tinkerer"),
      bard: document.getElementById("adventure-sound-bard"),
      rogue: document.getElementById("adventure-sound-rogue")
    };
    let currentSound = null;
    Object.values(soundClips).forEach(clip => {
      if (!clip) return;
      // A delayed media load must not restart a cancelled or muted cue.
      clip.addEventListener("play", () => {
        if (currentSound?.clip !== clip || !canPlay() || currentNarration) {
          try { clip.pause(); clip.currentTime = 0; } catch (_) {}
          if (currentSound?.clip === clip) stopSounds();
        }
      });
    });
    let config;
    let epilogueRules;
    let epiloguePreview = null;
    let state;
    let persistence = false;
    let storage;
    let fragmentNumber = 0;
    let helpPopovers = [];
    let pointerPosition;
    let storageWarning = false;
    let pageHeader, pageTitle, pageSubtitle, originalTitle;
    let storageMessage = "Saving is off. Your choices stay together while this page is open; refreshing or leaving starts a new run.";

    function el(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function cloneContent(container, selector) {
      const original = selector ? container.querySelector(selector) : container;
      const node = el("div");
      if (original) node.innerHTML = original.innerHTML;
      // Included Quarto headings can have IDs. Give visible copies their own IDs.
      const renamed = new Map();
      fragmentNumber += 1;
      node.querySelectorAll("[id]").forEach(item => {
        const oldId = item.id;
        item.id = "adventure-copy-" + fragmentNumber + "-" + oldId;
        renamed.set(oldId, item.id);
      });
      node.querySelectorAll("[aria-labelledby], [aria-describedby], [aria-controls], [for], a[href^='#']").forEach(item => {
        ["aria-labelledby", "aria-describedby", "aria-controls", "for"].forEach(attribute => {
          if (item.hasAttribute(attribute)) item.setAttribute(attribute, item.getAttribute(attribute).split(/\s+/).map(id => renamed.get(id) || id).join(" "));
        });
        if (item.tagName === "A" && item.getAttribute("href").startsWith("#")) {
          const id = item.getAttribute("href").slice(1);
          if (renamed.has(id)) item.setAttribute("href", "#" + renamed.get(id));
        }
      });
      return node;
    }
    function characterSource(id) {
      return Array.from(source.querySelectorAll(".character-source")).find(node => node.dataset.character === id);
    }
    function vignetteSource(id) {
      return Array.from(source.querySelectorAll(".vignette-source")).find(node => node.dataset.vignette === id);
    }
    function choiceSource(vignetteId, choiceId) {
      return Array.from(vignetteSource(vignetteId).querySelectorAll(".choice-source")).find(node => node.dataset.choice === choiceId);
    }
    function fixedSource(choiceNode, fixedOutcome) {
      if (!fixedOutcome.characterId) return choiceNode;
      return Array.from(choiceNode.querySelectorAll(".fixed-outcome-source"))
        .find(node => node.dataset.character === fixedOutcome.characterId);
    }
    function fixedNarrative(container) {
      return Array.from(container.querySelectorAll(".choice-outcome")).find(node =>
        (node.closest(".fixed-outcome-source") ?? container) === container);
    }
    function rollSource(choiceNode, outcomeId) {
      return Array.from(choiceNode.querySelectorAll(".dice-outcome-source")).find(node => node.dataset.result === outcomeId);
    }
    function rationale(container, meterId, excludeRolls) {
      return Array.from(container.querySelectorAll(".effect-rationale")).find(node =>
        node.dataset.meter === meterId && (!excludeRolls ||
          (!node.closest(".dice-outcome-source") && (node.closest(".fixed-outcome-source") ?? container) === container)));
    }
    function assertContent() {
      ["welcome-source", "starting-point-source", "conclusion-source"].forEach(id => {
        if (!source.querySelector("#" + id)) fail("Missing authored content: " + id);
      });
      epilogueRules.profiles.forEach(profile => {
        const passages = Array.from(source.querySelectorAll(".epilogue-source"))
          .filter(node => node.dataset.epilogue === profile.id);
        if (passages.length !== 1 || !passages[0].querySelector(".epilogue-title") || !passages[0].querySelector(".epilogue-passage")) fail("An epilogue passage is missing or duplicated: " + profile.id);
      });
      config.characters.forEach(character => {
        const node = characterSource(character.id);
        if (!node || !node.querySelector(".character-description")) fail("A character description is missing.");
        config.meters.forEach(meter => {
          if (!Array.from(node.querySelectorAll(".starting-rationale")).some(item => item.dataset.meter === meter.id)) fail("A starting-score explanation is missing.");
        });
      });
      config.vignettes.forEach(vignette => {
        const node = vignetteSource(vignette.id);
        if (!node || !node.querySelector(".vignette-story")) fail("A vignette story is missing.");
        vignette.choices.forEach(choice => {
          const choiceNode = choiceSource(vignette.id, choice.id);
          if (!choiceNode || !choiceNode.querySelector(".choice-label")) fail("A choice label is missing.");
          function checkFixedContent(content, effects) {
            if (!fixedNarrative(content)) fail("A fixed outcome is missing.");
            config.meters.forEach(meter => {
              if (effects[meter.id] && !rationale(content, meter.id, true)) fail("A changed score needs an authored explanation.");
            });
          }
          checkFixedContent(choiceNode, choice.effects);
          const variantNodes = Array.from(choiceNode.querySelectorAll(".fixed-outcome-source"));
          const variantIds = Object.keys(choice.fixedByCharacter ?? {});
          if (variantNodes.length !== variantIds.length || variantIds.some(characterId =>
            variantNodes.filter(variant => variant.dataset.character === characterId).length !== 1)) {
            fail("Character-specific fixed outcomes must have matching authored content.");
          }
          variantIds.forEach(characterId => {
            const fixedOutcome = fixedOutcomeForCharacter(choice, characterId);
            checkFixedContent(fixedSource(choiceNode, fixedOutcome), fixedOutcome.effects);
          });
          if (choice.dice) choice.dice.outcomes.forEach(outcome => {
            const resultNode = rollSource(choiceNode, outcome.id);
            if (!resultNode || !resultNode.querySelector(".roll-narrative")) fail("A dice result explanation is missing.");
            config.meters.forEach(meter => {
              if (outcome.effects[meter.id] && !rationale(resultNode, meter.id, false)) fail("A dice score change needs an authored explanation.");
            });
          });
        });
      });
    }
    function characterPortrait(characterNode) {
      const portrait = el("span", "adventure-character-image");
      const authored = characterNode.querySelector(".character-image");
      const image = authored && authored.querySelector("img");
      if (image) portrait.append(image.cloneNode(true));
      else {
        const placeholder = el("span", "adventure-image-slot", authored ? authored.textContent.trim() : "Portrait to come");
        placeholder.setAttribute("aria-hidden", "true");
        portrait.append(placeholder);
      }
      return portrait;
    }
    function initializeHeader() {
      pageHeader = document.getElementById("title-block-header");
      pageTitle = pageHeader && pageHeader.querySelector("h1.title");
      const controls = document.getElementById("adventure-controls");
      if (!pageTitle || !controls) return;
      originalTitle = pageTitle.textContent;
      pageSubtitle = pageHeader.querySelector(".quarto-title");
      const row = el("div", "adventure-header-row");
      row.append(pageTitle, controls);
      pageHeader.prepend(row);
      pageHeader.classList.add("adventure-header");
    }
    function showGameplayMeters() {
      return !epiloguePreview && ["choice", "roll", "feedback"].includes(state.phase);
    }
    function renderHeader() {
      if (!pageTitle) return;
      const playing = Boolean(state.character || epiloguePreview);
      pageTitle.textContent = showGameplayMeters() ? "Your relationships" : originalTitle;
      pageHeader.classList.toggle("is-playing", playing);
      pageHeader.classList.toggle("has-relationship-panel", showGameplayMeters());
      if (pageSubtitle) pageSubtitle.hidden = playing;
    }
    function disposeHelpPopovers() {
      helpPopovers.forEach(entry => entry.dispose());
      helpPopovers = [];
    }
    function initializeHelpPopovers() {
      const definitions = [
        ...stage.querySelectorAll(".adventure-stakeholder-tile, .adventure-meter"),
        ...meterRegion.querySelectorAll(".adventure-meter")
      ].map(tile => ({
        trigger: tile.querySelector(".adventure-stakeholder-trigger"),
        detail: tile.querySelector(".stakeholder-detail")
      }));
      definitions.push({
        trigger: document.getElementById("save-progress-help"),
        detail: document.getElementById("save-progress-help-text"),
        title: "Saving progress"
      });
      definitions.push({
        trigger: document.getElementById("sound-effects-help"),
        detail: document.getElementById("sound-effects-help-text"),
        title: "Sound"
      });
      definitions.forEach(({trigger, detail, title}) => {
        if (!trigger || !detail) return;
        const helpName = trigger.querySelector(".adventure-help-name");
        const helpTitle = title || (helpName || trigger).textContent.trim();
        if (!trigger.hasAttribute("aria-label")) trigger.setAttribute("aria-label", "About " + helpTitle);
        if (!global.bootstrap || !global.bootstrap.Popover) {
          // The long definition remains readable if the popover library is unavailable.
          detail.hidden = false;
          trigger.replaceWith(el("span", "", helpTitle));
          return;
        }
        const interactive = Boolean(detail.querySelector("a[href]"));
        if (interactive) trigger.setAttribute("aria-haspopup", "dialog");
        const popover = new global.bootstrap.Popover(trigger, {
          container: "body", trigger: "manual", placement: "auto", html: true,
          // Bootstrap sanitizes this authored HTML, retaining paragraphs, emphasis,
          // links, target/rel, and accessible names while removing unsafe markup.
          sanitize: true, animation: false, title: helpTitle, content: detail.innerHTML.trim(),
          customClass: "glossary-popover adventure-help-popover",
          popperConfig: defaults => {
            const modifiers = defaults.modifiers || [];
            const overflow = modifiers.find(item => item.name === "preventOverflow") || {};
            return {...defaults, modifiers: [
              ...modifiers.filter(item => item.name !== "preventOverflow"),
              {...overflow, name: "preventOverflow", options: {...overflow.options,
                rootBoundary: "viewport", padding: 8, altAxis: true, tether: false}}
            ]};
          }
        });
        detail.hidden = true;
        const listeners = new global.AbortController();
        let overTrigger = false, overPopup = false;
        let pinned = false, open = false, dismissed = false, disposed = false, hideTimer;
        let popup;
        let dismissedPointer;
        const hasFocus = () => document.activeElement === trigger || Boolean(popup && popup.contains(document.activeElement));
        const popupLinks = () => popup ? Array.from(popup.querySelectorAll("a[href]")).filter(link => link.getClientRects().length) : [];
        function nextPageControl() {
          const controls = Array.from(document.querySelectorAll("a[href], button, input, select, textarea, summary, [tabindex]"))
            .filter(node => node.tabIndex >= 0 && !node.disabled && node.getClientRects().length &&
              !node.closest(".popover, #adventure-source"));
          return controls[controls.indexOf(trigger) + 1];
        }
        const entry = {
          trigger,
          isOpen: () => open,
          isFocused: hasFocus,
          contains: target => trigger.contains(target) || (popup && popup.contains(target)),
          close: (dismiss = false, restoreFocus = false) => {
            if (disposed) return;
            global.clearTimeout(hideTimer);
            // Focus before closing so the trigger's focus event cannot reopen a
            // popup that Escape has just dismissed.
            if (restoreFocus && popup && popup.contains(document.activeElement)) trigger.focus({preventScroll: true});
            pinned = false;
            if (dismiss) { dismissed = true; dismissedPointer = pointerPosition; }
            open = false;
            popover.hide();
            overPopup = false;
            popup = undefined;
            trigger.setAttribute("aria-expanded", "false");
            trigger.removeAttribute("aria-controls");
          },
          dispose: () => {
            disposed = true;
            global.clearTimeout(hideTimer);
            listeners.abort();
            popover.dispose();
            trigger.setAttribute("aria-expanded", "false");
            trigger.removeAttribute("aria-controls");
            trigger.removeAttribute("aria-describedby");
            trigger.removeAttribute("aria-haspopup");
            overPopup = false;
            popup = undefined;
          }
        };
        function scheduleHide() {
          if (disposed || !open) return;
          global.clearTimeout(hideTimer);
          hideTimer = global.setTimeout(() => {
            if (open && !overTrigger && !overPopup && !hasFocus() && !pinned) entry.close();
          }, 250);
        }
        function show(origin) {
          global.clearTimeout(hideTimer);
          if (disposed || dismissed || open) return;
          if (origin === "hover" && helpPopovers.some(other => other !== entry && other.isFocused())) return;
          helpPopovers.forEach(other => { if (other !== entry) other.close(); });
          popover.show();
          popup = document.getElementById(trigger.getAttribute("aria-describedby"));
          if (popup) {
            open = true;
            trigger.setAttribute("aria-expanded", "true");
            trigger.setAttribute("aria-controls", popup.id);
            if (interactive) {
              popup.setAttribute("role", "dialog");
              popup.setAttribute("aria-modal", "false");
              popup.setAttribute("aria-label", "About " + helpTitle);
              popup.querySelectorAll("a[href]").forEach(link => {
                const destination = new URL(link.getAttribute("href"), document.baseURI);
                if (/^https?:$/.test(destination.protocol) && destination.origin !== global.location.origin) {
                  link.target = "_blank";
                  link.rel = "noopener noreferrer";
                  if (!link.hasAttribute("aria-label")) link.setAttribute("aria-label", link.textContent.trim() + " (opens in a new tab)");
                }
              });
              // The popup lives under body for positioning. Keep keyboard order
              // beside its trigger rather than sending the reader to the footer.
              popup.addEventListener("keydown", event => {
                if (event.key !== "Tab") return;
                const links = popupLinks();
                if (event.shiftKey && document.activeElement === links[0]) {
                  event.preventDefault();
                  trigger.focus({preventScroll: true});
                } else if (!event.shiftKey && document.activeElement === links[links.length - 1]) {
                  const next = nextPageControl();
                  entry.close();
                  if (next) { event.preventDefault(); next.focus(); }
                  else trigger.focus({preventScroll: true});
                }
              }, {signal: listeners.signal});
            }
            popup.addEventListener("mouseenter", () => { overPopup = true; global.clearTimeout(hideTimer); }, {signal: listeners.signal});
            popup.addEventListener("mouseleave", () => { overPopup = false; scheduleHide(); }, {signal: listeners.signal});
            popup.addEventListener("focusin", () => { global.clearTimeout(hideTimer); }, {signal: listeners.signal});
            popup.addEventListener("focusout", () => { scheduleHide(); }, {signal: listeners.signal});
          }
        }
        trigger.addEventListener("mouseenter", event => {
          overTrigger = true;
          // Removing a popup can expose its trigger under the same stationary pointer.
          // Keep Escape effective until a genuine re-entry or an explicit action.
          if (!dismissedPointer || event.clientX !== dismissedPointer.x || event.clientY !== dismissedPointer.y) dismissed = false;
          show("hover");
        }, {signal: listeners.signal});
        trigger.addEventListener("mouseleave", () => { overTrigger = false; dismissed = false; scheduleHide(); }, {signal: listeners.signal});
        trigger.addEventListener("focus", () => { dismissed = false; show("focus"); }, {signal: listeners.signal});
        trigger.addEventListener("blur", () => { dismissed = false; scheduleHide(); }, {signal: listeners.signal});
        trigger.addEventListener("keydown", event => {
          if (!interactive || !((event.key === "Tab" && !event.shiftKey && open) || event.key === "ArrowDown")) return;
          if (!open) { dismissed = false; show("keyboard"); }
          const firstLink = popupLinks()[0];
          if (firstLink) {
            event.preventDefault();
            // Keep focus entry from scrolling the page and moving Popper's anchor.
            firstLink.focus({preventScroll: true});
            const body = popup.querySelector(".popover-body");
            if (body) {
              const linkBounds = firstLink.getBoundingClientRect();
              const bodyBounds = body.getBoundingClientRect();
              if (linkBounds.top < bodyBounds.top + 6) body.scrollTop += linkBounds.top - bodyBounds.top - 6;
              else if (linkBounds.bottom > bodyBounds.bottom - 6) body.scrollTop += linkBounds.bottom - bodyBounds.bottom + 6;
            }
          }
        }, {signal: listeners.signal});
        trigger.addEventListener("click", () => {
          if (pinned) entry.close(true);
          else { pinned = true; dismissed = false; show("click"); }
        }, {signal: listeners.signal});
        helpPopovers.push(entry);
      });
    }
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && currentSound?.card) stopSounds();
      if (event.key === "Escape" && helpPopovers.some(entry => entry.isOpen())) {
        helpPopovers.forEach(entry => entry.close(true, true));
        event.preventDefault();
      }
    });
    document.addEventListener("pointerdown", event => {
      pointerPosition = {x: event.clientX, y: event.clientY};
      helpPopovers.forEach(entry => { if (!entry.contains(event.target)) entry.close(); });
    });
    document.addEventListener("pointermove", event => { pointerPosition = {x: event.clientX, y: event.clientY}; });
    function readControlPreferences() {
      const defaults = {save: saveControl.defaultChecked, sound: Boolean(soundControl && soundControl.defaultChecked)};
      try {
        const raw = global.sessionStorage.getItem(config.storageKey + "-controls");
        const preferences = raw ? JSON.parse(raw) : null;
        if (preferences && typeof preferences === "object") {
          if (typeof preferences.save === "boolean") defaults.save = preferences.save;
          if (typeof preferences.sound === "boolean") defaults.sound = preferences.sound;
        }
      } catch (_) { /* Defaults remain usable when preference storage is blocked. */ }
      return defaults;
    }
    function rememberControlPreferences() {
      try {
        global.sessionStorage.setItem(config.storageKey + "-controls", JSON.stringify({
          save: saveControl.checked, sound: Boolean(soundControl && soundControl.checked)
        }));
      } catch (_) { /* Controls still work for the current page. */ }
    }
    function updateStorageControls() {
      saveControl.checked = persistence;
      storageStatus.textContent = storageMessage;
      storageStatus.classList.toggle("adventure-sr-only", !storageWarning);
      storageStatus.classList.toggle("adventure-storage-warning", storageWarning);
    }
    function storageFailure() {
      storageWarning = persistence || saveControl.checked;
      persistence = false;
      storageMessage = "Browser saving is unavailable. You can continue playing, but refreshing, closing, or leaving this page will lose this run.";
      updateStorageControls();
    }
    function persist() {
      if (!persistence) return;
      try {
        storage = global.localStorage;
        storage.setItem(config.storageKey, JSON.stringify(state));
        storageWarning = false;
        storageMessage = "Progress is saved only on this browser for " + (config.storageDays || 7) + " days after your last action. Choices and dice results are not sent to the instructor.";
        updateStorageControls();
      } catch (_) { storageFailure(); }
    }
    function removeSave() {
      persistence = false;
      try {
        storage = global.localStorage;
        storage.removeItem(config.storageKey);
        storageWarning = false;
        storageMessage = "Saved progress has been removed. This open run continues, but refreshing or leaving starts a new run.";
      } catch (_) {
        storageWarning = true;
        storageMessage = "This run continues without saving. Your browser prevented access to the saved run, so its removal could not be confirmed.";
      }
      updateStorageControls();
    }
    function restore() {
      try {
        storage = global.localStorage;
        const raw = storage.getItem(config.storageKey);
        if (!raw) return "new";
        let candidate;
        try { candidate = JSON.parse(raw); }
        catch (_) { candidate = null; }
        const restored = validateState(config, candidate);
        if (restored.valid) {
          state = restored.state;
          persistence = true;
          storageWarning = false;
          storageMessage = "Your saved run is restored on this browser, including committed choices and dice results. It expires " + (config.storageDays || 7) + " days after the last saved action.";
          return "restored";
        } else {
          storage.removeItem(config.storageKey);
          storageWarning = true;
          storageMessage = "Your previous saved journey could not be restored. A new journey is ready.";
          return "invalid";
        }
      } catch (_) { storageFailure(); return "unavailable"; }
    }
    function announce(message) {
      live.textContent = "";
      global.setTimeout(() => { live.textContent = message; }, 30);
    }
    function heading(text) {
      const node = el("h2", "adventure-stage-heading", text);
      node.tabIndex = -1;
      stage.append(node);
      return node;
    }
    function button(text, handler, className) {
      const node = el("button", className || "adventure-button", text);
      node.type = "button";
      node.addEventListener("click", () => {
        if (node.disabled) return;
        node.disabled = true;
        try { handler(); }
        catch (error) {
          node.disabled = false;
          announce("This action could not be completed. Your previous choice is still recorded.");
          console.error("Adventure action failed:", error);
        }
      });
      return node;
    }
    function canPlay() {
      return soundControl?.checked && !document.hidden;
    }
    function stopSounds() {
      currentSound?.cancel();
      currentSound = null;
    }
    // A cue belongs to the screen that requested it. Only normal completion,
    // failure or a short timeout may start that screen's narration.
    function playSound(name, after) {
      stopSounds();
      if (!canPlay()) return;
      const clip = soundClips[name];
      if (!clip) { after?.(); return; }
      function finish() {
        if (currentSound !== cue) return;
        stopSounds();
        if (canPlay()) after?.();
      }
      const cue = {
        clip,
        cancel() {
          global.clearTimeout(timer);
          clip.removeEventListener("ended", finish);
          clip.removeEventListener("error", finish);
          try { clip.pause(); clip.currentTime = 0; } catch (_) {}
        }
      };
      currentSound = cue;
      // Give the spoken name (up to 1.64 s) time to load as well as finish.
      const timer = after ? global.setTimeout(finish, state.phase === "starting" ? 4000 : 2000) : null;
      clip.addEventListener("ended", finish);
      clip.addEventListener("error", finish);
      try {
        clip.volume = 0.35;
        clip.loop = false;
        clip.play()?.catch(finish);
      } catch (_) { finish(); }
    }

    function stopNarration() {
      if (currentNarration) {
        try { currentNarration.pause(); currentNarration.currentTime = 0; } catch (_) {}
        currentNarration = null;
      }
    }
    function addNarration(container, key, path, label = "Listen to the scene") {
      if (!path || !soundControl) return;
      const wrapper = el("div", "adventure-narration");
      wrapper.hidden = !soundControl.checked;
      wrapper.append(el("p", "adventure-narration-label", label));
      const clip = el("audio");
      clip.controls = true;
      clip.preload = "none";
      clip.src = path;
      clip.defaultPlaybackRate = 1.0;
      clip.playbackRate = 1.0;
      clip.setAttribute("aria-label", label);
      const status = el("p", "adventure-narration-status");
      status.setAttribute("role", "status");
      const replay = el("button", "adventure-narration-replay", "Replay narration");
      replay.type = "button";
      replay.setAttribute("aria-label", "Replay narration. " + label);
      function finished() {
        if (currentNarration === clip) currentNarration = null;
      }
      function unavailable() {
        clip.hidden = true;
        replay.disabled = true;
        status.textContent = "Narration is unavailable. You can read the passage and continue playing.";
        finished();
      }
      clip.addEventListener("play", () => {
        if (!canPlay() || !clip.isConnected || clip.paused) { clip.pause(); return; }
        // Manual Play takes over from a pending sound effect.
        if (currentNarration && currentNarration !== clip) stopNarration();
        stopSounds();
        currentNarration = clip;
        status.textContent = "";
      });
      clip.addEventListener("playing", () => container.classList.add("is-narrating"));
      for (const event of ["pause", "ended", "error"]) {
        clip.addEventListener(event, () => container.classList.remove("is-narrating"));
      }
      clip.addEventListener("ended", finished);
      clip.addEventListener("error", unavailable);
      function playbackFailed(error) {
        if (currentNarration !== clip || !clip.isConnected || !canPlay()) return;
        if (error?.name === "AbortError") return;
        if (error?.name === "NotSupportedError") { unavailable(); return; }
        stopNarration();
        status.textContent = "Use the audio player's Play button to listen.";
      }
      function playNarration(rewind = false) {
        if (!canPlay() || !clip.isConnected) return;
        if (replay.disabled) return;
        stopSounds();
        // Own pending playback immediately, so muting or leaving can cancel it.
        currentNarration = clip;
        try {
          if (rewind) clip.currentTime = 0;
          status.textContent = "";
          clip.play()?.catch(playbackFailed);
        } catch (error) { playbackFailed(error); }
      }
      replay.addEventListener("click", () => {
        stopNarration();
        playNarration(true);
      });
      wrapper.append(clip, replay, status);
      container.append(wrapper);
      narrationPlayer = {key, play: playNarration};
      return clip;
    }
    function addSceneNarration(container, vignette, clipId, label) {
      addNarration(container, vignette.id + "/" + clipId, narrationUrls[vignette.id]?.[clipId], label);
    }
    function commit(next, message, cue = "selection") {
      state = next;
      persist();
      render(true, cue);
      if (message) announce(message);
    }
    function relationshipMeter(meter, scores, baseline) {
      const colors = config.meterColors || {amberFrom: 35, greenFrom: 70};
      const compact = showGameplayMeters();
      const card = el("section", compact ? "adventure-meter" : "section-card adventure-meter");
      const label = el("h3", "adventure-meter-label", meter.label);
      label.id = "adventure-meter-label-" + meter.id;
      let detail;
      // Reuse the landing-page definition, including its citations.
      const sourceTile = Array.from(source.querySelectorAll(".adventure-stakeholder-tile"))
        .find(tile => tile.dataset.meter === meter.id);
      const sourceDetail = sourceTile && sourceTile.querySelector(".stakeholder-detail");
      if (sourceDetail) {
        const trigger = el("button", "adventure-stakeholder-trigger");
        trigger.type = "button";
        trigger.setAttribute("aria-expanded", "false");
        const name = el("span", "adventure-help-name", meter.label);
        const info = el("span", "adventure-info-mark", "ⓘ");
        info.setAttribute("aria-hidden", "true");
        trigger.append(name, info);
        label.replaceChildren(trigger);
        detail = cloneContent(sourceDetail);
        detail.classList.add("stakeholder-detail");
        detail.hidden = true;
      }
      const description = el("p", "adventure-meter-description", meter.description);
      description.id = "adventure-meter-description-" + meter.id;
      const value = percentage(config, scores[meter.id]);
      const number = el("p", "adventure-meter-value", value + "%");
      let delta;
      if (baseline) {
        const start = percentage(config, baseline[meter.id]);
        delta = el("p", "adventure-meter-delta");
        delta.id = "adventure-meter-delta-" + meter.id;
        delta.append(el("span", "adventure-meter-delta-number", signed(value - start)),
          el("span", "adventure-meter-delta-caption", "percentage points from baseline"));
        number.className = "adventure-meter-baseline";
        number.textContent = "Start " + start + "% · Final " + value + "%";
      }
      const track = el("div", "adventure-meter-track");
      track.setAttribute("role", "meter");
      // Keep the meter's name independent of its "About" help button.
      track.setAttribute("aria-label", meter.label);
      track.setAttribute("aria-describedby", description.id + (delta ? " " + delta.id : ""));
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(value));
      track.setAttribute("aria-valuetext", value + " percent");
      const fill = el("span", "adventure-meter-fill");
      fill.dataset.band = value >= colors.greenFrom ? "green" : value >= colors.amberFrom ? "amber" : "red";
      fill.style.width = value + "%";
      track.append(fill);
      card.append(label);
      if (compact) {
        // Keep the exact value in the help popover and on the accessible meter.
        description.classList.add("adventure-sr-only");
        card.append(description, track);
        if (detail) {
          const summary = el("p");
          summary.append(el("strong", "", number.textContent), " · " + meter.description);
          detail.prepend(summary);
        }
      } else if (delta) card.append(delta, number, description, track);
      else card.append(description, number, track);
      if (detail) card.append(detail);
      return card;
    }
    function renderMeters() {
      meterRegion.replaceChildren();
      meterRegion.hidden = !showGameplayMeters();
      if (meterRegion.hidden) return;
      meterRegion.classList.add("section-card");
      meterRegion.style.setProperty("--meter-steps", String(config.maxScore - config.minScore));
      if (!pageTitle) meterRegion.append(el("h2", "adventure-meters-title", "Your relationships"));
      config.meters.forEach(meter => meterRegion.append(relationshipMeter(meter, state.stats)));
    }
    // Use the cue slot even during the dwell delay so navigation, manual Play,
    // mute and page hiding all cancel both pending and active card readings.
    function attachCardPreview(card, path) {
      if (!path || !soundControl) return;
      function available() {
        return canPlay() && state.phase === "welcome" && card.isConnected &&
          (!currentNarration || currentNarration.paused);
      }
      function start() {
        if (!available() || currentSound?.card === card) return;
        if (currentSound && !currentSound.card) return;
        stopSounds();
        let clip;
        const preview = {
          card,
          cancel() {
            global.clearTimeout(timer);
            if (!clip) return;
            try { clip.pause(); clip.currentTime = 0; } catch (_) {}
          }
        };
        currentSound = preview;
        function finish() {
          if (currentSound === preview) stopSounds();
        }
        const timer = global.setTimeout(() => {
          if (currentSound !== preview || !available()) { finish(); return; }
          clip = el("audio");
          clip.preload = "none";
          clip.src = path;
          clip.defaultPlaybackRate = clip.playbackRate = 1;
          clip.addEventListener("ended", finish);
          clip.addEventListener("error", finish);
          clip.addEventListener("play", () => {
            if (currentSound !== preview || !available()) {
              clip.pause();
              finish();
            }
          });
          try { clip.play()?.catch(finish); }
          catch (_) { finish(); }
        }, 600);
      }
      function leave() {
        if (currentSound?.card === card) stopSounds();
      }
      card.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch" && !event.buttons) start();
      });
      card.addEventListener("pointerleave", leave);
      card.addEventListener("pointercancel", leave);
      card.addEventListener("focus", () => {
        if (card.matches(":focus-visible")) start();
      });
      card.addEventListener("blur", leave);
    }

    function renderWelcome() {
      const title = heading("Your journey begins");
      const welcome = cloneContent(source.querySelector("#welcome-source"));
      const visual = welcome.querySelector(".adventure-welcome-visual");
      if (visual) addNarration(visual, "welcome", narrationUrls.welcome, "Listen to the opening");
      stage.append(welcome);
      const grid = el("div", "adventure-grid adventure-character-grid");
      config.characters.forEach(character => {
        const node = characterSource(character.id);
        const card = button("", () => {
          commit(selectCharacter(config, state, character.id), null, character.id);
        }, "section-card adventure-card adventure-character-card");
        attachCardPreview(card, narrationUrls.cardPreviews?.[character.id]);
        card.append(characterPortrait(node));
        card.append(el("span", "adventure-card-title", "Choose " + character.label));
        // Keep paragraph breaks and inline emphasis within the character button.
        for (const paragraph of node.querySelectorAll(".character-description p")) {
          const text = el("span", "adventure-card-description");
          text.append(...paragraph.cloneNode(true).childNodes);
          card.append(text);
        }
        grid.append(card);
      });
      stage.append(grid);
      return title;
    }
    function renderStarting() {
      const character = config.characters.find(item => item.id === state.character);
      const node = characterSource(character.id);
      const title = heading(character.label);
      const intro = source.querySelector("#starting-point-source");
      if (intro.textContent.trim()) stage.append(cloneContent(intro));
      // One native player spans the six authored passages, just like a vignette.
      const story = el("div", "adventure-starting-story");
      const track = config.narrateStartingStories && narrationUrls.characters?.[character.id];
      const clip = addNarration(story, "characters/" + character.id, track?.opening);
      const scores = el("details", "adventure-starting-scores");
      scores.append(el("summary", "", "Your starting scores"));

      const passages = new Map(Array.from(node.querySelectorAll(".starting-rationale"),
        part => [part.dataset.meter, part]));
      for (const meter of config.meters) {
        const passage = cloneContent(passages.get(meter.id));
        passage.dataset.meter = meter.id;
        story.append(passage);

        const row = relationshipMeter(meter, state.stats);
        row.classList.remove("section-card");
        row.querySelector(".adventure-meter-description").classList.add("adventure-sr-only");
        scores.append(row);
      }
      // Follow the audio clock so seeking and changing speed keep the text in sync.
      if (clip && track.starts?.length === config.meters.length) {
        const sections = story.querySelectorAll(":scope > [data-meter]");
        const highlight = () => sections.forEach((section, i) => {
          section.classList.toggle("is-narrating", !clip.paused && !clip.ended &&
            clip.currentTime >= track.starts[i] && clip.currentTime < (track.starts[i + 1] ?? Infinity));
        });
        for (const event of ["playing", "timeupdate", "seeked", "pause", "ended"]) {
          clip.addEventListener(event, highlight);
        }
      }
      stage.append(story, scores, button("Begin adventure", () => {
        commit(beginAdventure(config, state), "Your adventure has begun.");
      }));
      return title;
    }
    function progress(vignette) {
      const character = config.characters.find(item => item.id === state.character);
      const number = vignette.sceneNumber ?? state.index + 1;
      const position = (state.index + 1) + " of " + config.vignettes.length;
      const progressText = number === state.index + 1 ? position : number + " (" + position + ")";
      stage.append(el("p", "adventure-progress", character.label + " · Vignette " + progressText + " · " + vignette.module));
    }
    function renderChoice() {
      const vignette = config.vignettes[state.index];
      const node = vignetteSource(vignette.id);
      progress(vignette);
      const title = heading(vignette.title);
      const scene = el("div", "adventure-scene");
      const story = cloneContent(node, ".vignette-story");
      story.className = "adventure-scene-text";
      scene.append(story);
      addSceneNarration(story, vignette, "scene");
      if (node.querySelector(".vignette-image")) {
        const illustration = cloneContent(node, ".vignette-image");
        illustration.className = "adventure-scene-image";
        scene.append(illustration);
      }
      stage.append(scene);
      const grid = el("div", "adventure-grid adventure-choice-grid");
      vignette.choices.forEach((choice, index) => {
        const authored = choiceSource(vignette.id, choice.id).querySelector(".choice-label");
        const card = button("", () => {
          const next = choose(config, state, choice.id);
          const breakdown = getDecisionBreakdown(config, next);
          const message = choice.dice
            ? "Choice " + (index + 1) + " is recorded. Roll the die to see the complete result."
            : "Choice " + (index + 1) + " is recorded. " + describeChanges(breakdown.before, breakdown.fixedAfter) + " Continue when you have reviewed the reasons.";
          commit(next, message);
        }, "section-card adventure-card adventure-choice-card");
        card.append(el("span", "adventure-choice-number", "Choose option " + (index + 1)));
        card.append(el("span", "adventure-card-description", authored.textContent.trim()));
        grid.append(card);
      });
      stage.append(grid);
      return title;
    }
    function signed(value) { return value > 0 ? "+" + value : String(value); }
    function describeChanges(before, after) {
      const changes = config.meters.filter(meter => before[meter.id] !== after[meter.id]).map(meter =>
        meter.label + " " + signed(percentage(config, after[meter.id]) - percentage(config, before[meter.id])) + " percentage points");
      return changes.length ? changes.join("; ") + "." : "The six meters are unchanged.";
    }
    function effectTable(before, after, effects, content, isRoll, caption, combinedExplanation) {
      const wrapper = el("div", "adventure-table-scroll");
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", caption + ". Scroll horizontally if needed.");
      const table = el("table", "adventure-change-table");
      table.append(el("caption", "", caption));
      const head = el("thead");
      const row = el("tr");
      ["Relationship", "Before", "After", combinedExplanation ? "Net change" : "Change", "Why"].forEach(text => {
        const th = el("th", "", text); th.scope = "col"; row.append(th);
      });
      head.append(row); table.append(head);
      const body = el("tbody");
      config.meters.forEach(meter => {
        const tr = el("tr");
        const th = el("th", "", meter.label); th.scope = "row"; tr.append(th);
        const previous = percentage(config, before[meter.id]);
        const current = percentage(config, after[meter.id]);
        const difference = current - previous;
        tr.append(el("td", "", previous + "%"), el("td", "", current + "%"),
          el("td", "", difference ? signed(difference) + " percentage points" : (combinedExplanation ? "No net change" : "No change")));
        const explanation = el("td");
        if (combinedExplanation) explanation.append(combinedExplanation(meter));
        else {
          const authored = rationale(content, meter.id, !isRoll);
          if (authored) explanation.append(cloneContent(authored));
          else explanation.textContent = "This choice leaves this meter unchanged in the template.";
          const planned = (effects[meter.id] || 0) * 100 / (config.maxScore - config.minScore);
          if (Math.abs(planned - difference) > 0.01) explanation.append(el("p", "adventure-limit-note", "The planned change was " + signed(planned) + " percentage points. The meter stopped at its " + (planned > 0 ? "upper" : "lower") + " limit."));
        }
        tr.append(explanation); body.append(tr);
      });
      table.append(body); wrapper.append(table);
      return wrapper;
    }
    function decisionResultTable(details, choiceNode) {
      const {fixedOutcome, outcome, before, fixedAfter, rollAfter} = details;
      const fixedNode = fixedSource(choiceNode, fixedOutcome);
      const fixedEffects = fixedOutcome.effects;
      if (!outcome) return effectTable(before, fixedAfter, fixedEffects, fixedNode, false, "Changes from your decision");
      const resultNode = rollSource(choiceNode, outcome.id);
      function explanationFor(meter) {
        const explanation = el("div");
        const fixedReason = rationale(fixedNode, meter.id, true);
        const rollReason = rationale(resultNode, meter.id, false);
        // An outcome-specific explanation replaces a zero-effect base reason,
        // which may still ask the player to roll. Nonzero base effects keep
        // their own reason even if a later dice effect cancels their movement.
        const includeFixed = fixedReason && ((fixedEffects[meter.id] || 0) !== 0 || !rollReason);
        if (includeFixed) {
          if (rollReason) explanation.append(el("p", "adventure-reason-label", "Your choice:"));
          explanation.append(cloneContent(fixedReason));
        }
        if (rollReason) {
          if (includeFixed) explanation.append(el("p", "adventure-reason-label", "Dice result:"));
          explanation.append(cloneContent(rollReason));
        }
        if (!explanation.hasChildNodes()) explanation.append(el("p", "", "No change to this relationship."));
        // Limits apply in sequence, once for the choice and once for the roll.
        // A summed requested effect cannot explain clipping at either step.
        [["Your choice", before, fixedAfter, fixedEffects],
          ["The dice result", fixedAfter, rollAfter, outcome.effects]].forEach(([label, start, end, effects]) => {
          const planned = (effects[meter.id] || 0) * 100 / (config.maxScore - config.minScore);
          const actual = percentage(config, end[meter.id]) - percentage(config, start[meter.id]);
          if (Math.abs(planned - actual) > 0.01) {
            explanation.append(el("p", "adventure-limit-note", label + " requested " + signed(planned) +
              " percentage points. The meter reached its " + (planned > 0 ? "upper" : "lower") + " limit during that step."));
          }
        });
        return explanation;
      }
      return effectTable(before, rollAfter, {}, choiceNode, false,
        "Final changes from your choice and dice roll", explanationFor);
    }
    function randomFace(sides) {
      if (global.crypto && typeof global.crypto.getRandomValues === "function") {
        const range = 4294967296;
        const limit = range - (range % sides);
        const values = new Uint32Array(1);
        do { global.crypto.getRandomValues(values); } while (values[0] >= limit);
        return values[0] % sides + 1;
      }
      return Math.floor(Math.random() * sides) + 1;
    }
    function renderFeedback() {
      const details = getDecisionBreakdown(config, state);
      const {entry, vignette, choice, fixedOutcome, outcome} = details;
      const node = vignetteSource(vignette.id);
      const choiceNode = choiceSource(vignette.id, choice.id);
      progress(vignette);
      const title = heading((entry.roll ? "Your result: " : "Your choice: ") + vignette.title);
      let finalPanel;
      // The recorded decision is read before the roll. Once resolved, focus on
      // the chance event and combined changes without repeating its narration.
      if (!choice.dice || !entry.roll) {
        const feedback = el("section", "section-card adventure-feedback");
        feedback.append(el("h3", "", "Decision recorded"));
        feedback.append(el("p", "adventure-selected-choice", choiceNode.querySelector(".choice-label").textContent.trim()));
        feedback.append(cloneContent(fixedNarrative(fixedSource(choiceNode, fixedOutcome))));
        const variant = fixedOutcome.characterId ? "-" + fixedOutcome.characterId : "";
        addSceneNarration(feedback, vignette, "outcome-" + choice.id + variant, "Listen to this outcome");
        stage.append(feedback);
        finalPanel = feedback;
      }
      if (choice.dice) {
        // A chance event is a sibling card, never a card inside the decision.
        let dicePanel;
        if (!entry.roll) {
          const rollLabel = "Roll the " + choice.dice.sides + "-sided die";
          // One action card: its whole surface is the native roll button.
          dicePanel = button("", () => {
            const next = resolveDice(config, state, randomFace(choice.dice.sides));
            const resolved = getDecisionBreakdown(config, next);
            commit(next, "You rolled " + resolved.entry.roll.face + ". " + resolved.outcome.label +
              ". Final changes: " + describeChanges(resolved.before, resolved.rollAfter), "dice");
          }, "section-card adventure-card adventure-panel adventure-dice-panel adventure-dice-choice");
          dicePanel.setAttribute("aria-label", rollLabel);
          const prompt = el("span", "adventure-card-description", "Your decision is recorded. Roll the " + choice.dice.sides + "-sided die once to find out what happens next.");
          prompt.id = "adventure-roll-prompt";
          dicePanel.setAttribute("aria-describedby", prompt.id);
          dicePanel.append(el("span", "adventure-card-title", "A chance event"), prompt,
            el("span", "adventure-dice-action", rollLabel));
        } else {
          dicePanel = el("section", "section-card adventure-panel adventure-dice-panel");
          dicePanel.append(el("h3", "", outcome.label === "Chance event" ? "Your roll" : "A chance event"));
          dicePanel.append(el("p", "adventure-selected-choice", choiceNode.querySelector(".choice-label").textContent.trim()));
          const resultNode = rollSource(choiceNode, outcome.id);
          dicePanel.append(el("p", "adventure-die", "Rolled " + entry.roll.face + " of " + choice.dice.sides));
          dicePanel.append(el("h4", "", outcome.label));
          dicePanel.append(cloneContent(resultNode, ".roll-narrative"));
          addSceneNarration(dicePanel, vignette, "rolls/" + choice.id + "-" + outcome.id, "Listen to the chance event");
          dicePanel.append(decisionResultTable(details, choiceNode));
          dicePanel.append(el("p", "adventure-roll-record", "This result is recorded for this run."));
        }
        stage.append(dicePanel);
        finalPanel = dicePanel;
      } else finalPanel.append(decisionResultTable(details, choiceNode));
      if (state.phase === "feedback") {
        const reflection = node.querySelector(".virtue-reflection");
        if (reflection) finalPanel.append(cloneContent(reflection));
        const last = state.index === config.vignettes.length - 1;
        finalPanel.append(button(last ? "See your conclusion" : "Continue", () => {
          commit(continueAdventure(config, state), last ? "Your adventure is complete." : "Your next vignette is ready.",
            last ? null : "selection");
        }));
      }
      return title;
    }
    function epilogueSource(id) {
      return Array.from(source.querySelectorAll(".epilogue-source")).find(node => node.dataset.epilogue === id);
    }
    function epilogueTitle(id) {
      return epilogueSource(id).querySelector(".epilogue-title").textContent.trim();
    }
    function previewControls() {
      const panel = el("section", "section-card adventure-preview-panel");
      panel.append(el("h2", "", epiloguePreview.listen ? "Local listening preview" : "Local epilogue preview"),
        el("p", "", "Sample scores only. This preview does not read or change your saved journey."));
      const sampleLabel = el("label", "", "Sample scores");
      const samples = el("select"); samples.id = "epilogue-preview-sample";
      sampleLabel.htmlFor = samples.id;
      epilogueRules.samples.forEach(sample => {
        const option = el("option", "", sample.label); option.value = sample.id;
        option.selected = sample.id === epiloguePreview.sampleId; samples.append(option);
      });
      const baselineLabel = el("label", "", "Starting baseline (display only)");
      const baselines = el("select"); baselines.id = "epilogue-preview-baseline";
      baselineLabel.htmlFor = baselines.id;
      config.characters.forEach(character => {
        const option = el("option", "", character.label); option.value = character.id;
        option.selected = character.id === epiloguePreview.characterId; baselines.append(option);
      });
      function refreshPreview() {
        const url = new global.URL(global.location.href);
        url.searchParams.set("sample", epiloguePreview.sampleId);
        url.searchParams.set("baseline", epiloguePreview.characterId);
        global.history.replaceState(null, "", url);
        render(true);
      }
      samples.addEventListener("change", () => {
        const selected = epilogueRules.samples.find(sample => sample.id === samples.value);
        epiloguePreview.sampleId = selected.id;
        epiloguePreview.characterId = selected.baselineCharacter;
        refreshPreview();
      });
      baselines.addEventListener("change", () => { epiloguePreview.characterId = baselines.value; refreshPreview(); });
      const fields = el("div", "adventure-preview-fields");
      fields.append(sampleLabel, samples, baselineLabel, baselines);
      const mode = el("a", "adventure-preview-mode", epiloguePreview.listen ? "Visual preview" : "Listening preview");
      const url = new global.URL(global.location.href);
      if (epiloguePreview.listen) url.searchParams.delete("listen");
      else url.searchParams.set("listen", "1");
      mode.href = url.href;
      panel.append(fields, mode);
      const exit = el("a", "adventure-button adventure-button-secondary", "Return to game");
      exit.href = global.location.pathname; panel.append(exit); stage.append(panel);
      return panel;
    }
    function renderConclusion() {
      const sample = epiloguePreview && epilogueRules.samples.find(item => item.id === epiloguePreview.sampleId);
      const characterId = epiloguePreview ? epiloguePreview.characterId : state.character;
      const character = config.characters.find(item => item.id === characterId);
      const scores = sample ? sample.finalScores : state.stats;
      // Only the six final scores enter selection. Baseline and history are display information.
      const ranking = global.AdventureEpilogues.rankEndings(scores, epilogueRules);
      const selected = ranking[0];
      root.dataset.epilogue = selected.id;
      const controls = sample && previewControls();
      const title = heading("Epilogue");
      stage.append(el("p", "adventure-progress", sample ? "Sample scores · Baseline: " + character.label :
        character.label + " · " + state.history.length + " decisions completed"));
      const panel = el("section", "adventure-epilogue adventure-epilogue-panel");
      panel.dataset.epilogue = selected.id;
      const name = el("h3", "adventure-epilogue-title", epilogueTitle(selected.id));
      name.id = "adventure-epilogue-title";
      panel.setAttribute("aria-labelledby", name.id);
      panel.append(name);
      // One mix contains the selected passage, the shared closing and both effects.
      const track = narrationUrls.epilogues?.[selected.id];
      if (!sample || epiloguePreview.listen) {
        addNarration(panel, "epilogues/" + selected.id, track, "Listen to the epilogue and fireside closing");
        if (sample && !track) controls.append(el("p", "adventure-preview-diagnostic",
          "This recording is awaiting verification. You can read the full ending below."));
      }
      panel.append(cloneContent(epilogueSource(selected.id), ".epilogue-passage"));
      stage.append(panel);
      const conclusion = source.querySelector("#conclusion-source");
      for (const [selector, className] of [
        [".conclusion-fireside", "adventure-fireside-closing"],
        [".conclusion-reflection", "conclusion-reflection"]
      ]) {
        const section = el("section", className);
        section.append(...cloneContent(conclusion, selector).childNodes);
        const label = section.querySelector("h3");
        label.id = className + "-title";
        section.setAttribute("aria-labelledby", label.id);
        stage.append(section);
      }
      if (sample) {
        const ties = ranking.filter(item => item.mismatch === selected.mismatch);
        const diagnostic = el("p", "adventure-preview-diagnostic"); diagnostic.setAttribute("role", "status");
        diagnostic.textContent = "Selected: " + epilogueTitle(selected.id) + ". " +
          (sample.expectedEndingId === selected.id ? "Matches the sample expectation. " : "The edited rules differ from this sample's expected result. ") +
          (ties.length > 1 ? "Equal match: " + ties.map(item => epilogueTitle(item.id)).join(" / ") + ". Fixed tie order selects the passage below." : "One closest profile.");
        controls.append(diagnostic);
      }
      const results = el("details", "adventure-final-scores");
      results.append(el("summary", "", "Review your final scores and changes"),
        cloneContent(conclusion, ".conclusion-intro"));
      const grid = el("div", "adventure-ending-meters");
      grid.setAttribute("aria-label", "Final relationships and change from baseline");
      config.meters.forEach(meter => grid.append(relationshipMeter(meter, scores, character.starts)));
      results.append(grid);
      stage.append(results);
      if (!sample) {
        const history = el("details", "adventure-history");
        history.append(el("summary", "", "Review your recorded decisions"));
        const list = el("ol");
        state.history.forEach((entry, index) => {
          const breakdown = getDecisionBreakdown(config, state, index);
          const item = el("li");
          item.value = breakdown.vignette.sceneNumber ?? index + 1;
          const authored = choiceSource(entry.vignetteId, entry.choiceId);
          item.append(el("p", "", breakdown.vignette.title + ": " + authored.querySelector(".choice-label").textContent.trim()));
          if (entry.roll) item.append(el("p", "", "Rolled " + entry.roll.face + ": " + breakdown.outcome.label + "."));
          const explanation = el("details");
          explanation.append(el("summary", "", "Score changes and reasons"));
          explanation.append(decisionResultTable(breakdown, authored));
          item.append(explanation); list.append(item);
        });
        history.append(list); stage.append(history);
      } else stage.append(el("p", "adventure-preview-history", "Decision history is available after a played journey; sample scores do not create decisions."));
      const returnLink = el("a", "adventure-button", "Return to book");
      returnLink.href = config.bookHref;
      stage.append(returnLink);
      return title;
    }
    function render(shouldFocus, cue) {
      const previousNarrationKey = narrationPlayer?.key;
      stopSounds();
      stopNarration();
      narrationPlayer = null;
      disposeHelpPopovers();
      renderHeader();
      renderMeters();
      stage.replaceChildren();
      let title;
      if (epiloguePreview) title = renderConclusion();
      else if (state.phase === "welcome") title = renderWelcome();
      else if (state.phase === "starting") title = renderStarting();
      else if (state.phase === "choice") title = renderChoice();
      else if (state.phase === "roll" || state.phase === "feedback") title = renderFeedback();
      else title = renderConclusion();
      root.dataset.phase = epiloguePreview ? "conclusion" : state.phase;
      initializeHelpPopovers();
      if (shouldFocus) {
        title.focus({preventScroll: true});
        const scrollTarget = state.phase === "starting" && pageHeader ? pageHeader : title;
        scrollTarget.scrollIntoView({block: "start", behavior: "instant"});
      }
      // Commit and display immediately. Only playback waits for the cue.
      const newPassage = narrationPlayer?.key !== previousNarrationKey;
      playSound(cue, newPassage ? narrationPlayer?.play : null);
    }

    function initializePlayback(enabled) {
      if (soundControl) {
        soundControl.checked = enabled;
        soundControl.addEventListener("change", () => {
          stage.querySelectorAll(".adventure-narration").forEach(player => {
            player.hidden = !soundControl.checked;
          });
          if (!soundControl.checked) { stopSounds(); stopNarration(); }
          // Both fireside mixes have their own effects. Start directly in the user gesture.
          else if (narrationPlayer?.key === "welcome" || root.dataset.phase === "conclusion") narrationPlayer?.play();
          else playSound("selection", narrationPlayer?.play);
          if (!epiloguePreview) rememberControlPreferences();
        });
      }
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) { stopSounds(); stopNarration(); }
      });
      global.addEventListener("pagehide", () => { stopSounds(); stopNarration(); });
    }

    try {
      if (!source || !stage || !meterRegion || !live || !saveControl || !storageStatus) fail("The game interface is incomplete.");
      config = JSON.parse(document.getElementById("adventure-config").textContent);
      epilogueRules = JSON.parse(document.getElementById("adventure-epilogue-config").textContent);
      validateConfig(config);
      if (!global.AdventureEpilogues) fail("The epilogue matcher could not load.");
      global.AdventureEpilogues.validateRules(epilogueRules);
      if (epilogueRules.scoreMin !== config.minScore || epilogueRules.scoreMax !== config.maxScore) fail("The epilogue score bounds disagree with the game.");
      assertContent();
      initializeHeader();
      try {
        const narrationConfig = document.getElementById("adventure-narration-config");
        narrationUrls = narrationConfig ? JSON.parse(narrationConfig.textContent) : {};
      } catch (_) { narrationUrls = {}; }
      const query = new global.URLSearchParams(global.location.search);
      if (["localhost", "127.0.0.1", "[::1]"].includes(global.location.hostname) && query.get("preview") === "epilogues") {
        if (!Array.isArray(epilogueRules.samples) || !epilogueRules.samples.length) fail("No epilogue preview samples are configured.");
        epilogueRules.samples.forEach(sample => {
          global.AdventureEpilogues.selectEnding(sample.finalScores, epilogueRules);
          if (!config.characters.some(character => character.id === sample.baselineCharacter)) fail("A preview baseline character is invalid.");
        });
        const sample = epilogueRules.samples.find(item => item.id === query.get("sample")) || epilogueRules.samples[0];
        const characterId = config.characters.some(item => item.id === query.get("baseline")) ? query.get("baseline") : sample.baselineCharacter;
        epiloguePreview = {sampleId: sample.id, characterId, listen: query.get("listen") === "1"};
        state = createInitialState(config);
        // Preview bypasses all browser-storage reads, writes, restores, and preference changes.
        storageStatus.textContent = "Local epilogue preview. Saved progress is not read or changed.";
        document.getElementById("sound-effects-summary").hidden = !epiloguePreview.listen;
        saveControl.checked = false; saveControl.disabled = true;
        saveControl.closest(".adventure-save-controls").hidden = true;
        if (epiloguePreview.listen) initializePlayback(true);
        else if (soundControl) {
          soundControl.checked = false; soundControl.disabled = true;
          soundControl.closest(".adventure-sound-controls").hidden = true;
        }
        render(false); source.hidden = true; root.classList.add("adventure-ready");
        return;
      }
      const preferences = readControlPreferences();
      persistence = preferences.save;
      state = createInitialState(config);
      const restoreResult = persistence ? restore() : "disabled";
      if (persistence && restoreResult !== "restored") {
        persist();
        if (restoreResult === "invalid" && persistence) {
          storageWarning = true;
          storageMessage = "Your previous saved journey could not be restored. A new journey is ready and is saved in this browser.";
        }
      }
      updateStorageControls();
      saveControl.addEventListener("change", () => {
        if (saveControl.checked) { persistence = true; persist(); }
        else removeSave();
        rememberControlPreferences();
      });
      initializePlayback(preferences.sound);
      render(false);
      source.hidden = true;
      root.classList.add("adventure-ready");
      if (restoreResult === "restored") announce("Your saved run has been restored.");
    } catch (error) {
      console.error("Adventure initialization failed:", error);
      if (stage) stage.append(el("p", "adventure-error", "The interactive game could not start. The story text is available below. Please let your instructor know."));
      if (source) source.hidden = false;
      if (meterRegion) meterRegion.hidden = true;
      if (saveControl) saveControl.disabled = true;
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, {once: true});
    else initialize();
  }
})(typeof window !== "undefined" ? window : globalThis);
