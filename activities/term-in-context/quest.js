document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const root = document.getElementById("rq");
  const get = name => document.getElementById("rq-" + name);
  const questions = JSON.parse(get("bank").textContent);
  const total = questions.length;
  const topics = questions.map(q => q.topic || q.choices[q.correct].term);
  const sections = ["describe", "examine", "articulate"].map(get);
  const threshold = Math.ceil(total * 0.8);
  const answers = new Map();
  const earned = new Set();
  let current = 0;

  // Paired tildes mark inline code so literal backticks can appear in examples. Scenario text is never interpreted as HTML.
  function showText(el, text) {
    el.replaceChildren();
    text.split(/(~[^~]+~)/g).forEach((s, i) => {
      if (i % 2) {
        const code = document.createElement("code");
        code.textContent = s.slice(1, -1);
        el.append(code);
      } else el.append(s);
    });
  }
  function element(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }
  function button(text, action) {
    const b = element("button", text);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  }
  function focusOn(el) {
    el.focus({preventScroll: true});
    el.scrollIntoView({block: "nearest"});
  }
  function screen(name) {
    root.dataset.view = name;
    get("intro").hidden = get("overview").hidden = true;
    get("progress").hidden = false;
    get("play").hidden = name !== "play";
    get("final").hidden = get("reflection").hidden = name !== "final";
    get("confirm").hidden = true;
    get("heading").textContent = name === "play" ?
      "Question " + (current + 1) + " of " + total : "Your quiz readiness";
    get("total").textContent = earned.size + " / " + total + " Strong";
    get("meter").max = total;
    get("meter").value = earned.size;
    const route = get("trail");
    const part = earned.size / total;
    // Keep the whole path in view in the smaller progress banner.
    route.ownerSVGElement.setAttribute("preserveAspectRatio", "xMaxYMax meet");
    get("traveled").setAttribute("stroke-dasharray", (part * 100) + " 100");
    const pos = route.getPointAtLength(route.getTotalLength() * part);
    get("marker").setAttribute("transform", "translate(" + pos.x + " " + pos.y + ")");
  }
  function focusHeading() {
    get("heading").focus({preventScroll:true});
    get("progress").scrollIntoView({block:"start"});
  }
  function go(i) {
    if (i < 0 || i >= total) return;
    current = i;
    screen("play");
    drawQuestion();
    focusHeading();
  }
  function mapButtons(summary) {
    const box = get(summary ? "topics" : "map");
    box.replaceChildren();
    questions.forEach((q, i) => {
      const strong = earned.has(q.id);
      const tried = answers.has(q.id);
      const state = strong ? "strong" : tried ? "review" : "new";
      const label = strong ? "Strong" : tried ? "Needs review" : "Unanswered";
      const b = button("", () => go(i));
      b.className = "rq-" + state;
      b.setAttribute("aria-label", "Question " + (i + 1) + ", " +
        (summary ? topics[i] + ", " : "") + label);
      if (summary) {
        b.append(element("small", "Q" + (i + 1) + " · " + label), element("span", topics[i]));
      } else {
        if (i === current) b.setAttribute("aria-current", "step");
        b.append(String(i + 1), element("small", strong ? "✓" : tried ? "↻" : "○"));
      }
      box.append(b);
    });
    if (!summary) {
      const badges = get("badges");
      badges.replaceChildren();
      questions.forEach((q, i) => {
        if (earned.has(q.id)) badges.append(element("span", "★ " + topics[i]));
      });
      if (!earned.size) badges.textContent = "Your first correct answer earns a badge.";
    }
  }
  function choose(key) {
    const q = questions[current];
    if (answers.has(q.id)) return;
    answers.set(q.id, key);
    if (key === q.correct) earned.add(q.id);
    screen("play");
    drawQuestion();
    focusOn(get("feedback"));
  }
  function drawQuestion() {
    const q = questions[current];
    const picked = answers.get(q.id);
    showText(get("story"), q.scenario);
    get("sample").hidden = !q.code;
    get("sample").firstElementChild.textContent = q.code || "";
    showText(get("prompt"), q.prompt);
    const grid = get("options");
    grid.replaceChildren();
    for (const [key, choice] of Object.entries(q.choices)) {
      const b = button("", () => choose(key));
      const term = element("span", "");
      showText(term, choice.term);
      b.append(element("b", key), term);
      if (picked) {
        b.disabled = true;
        if (key === q.correct || key === picked) {
          const good = key === q.correct;
          b.className = good ? "rq-strong" : "rq-review";
          b.append(element("strong", good ? "✓" : "×"));
          b.setAttribute("aria-label", key + ". " + choice.term +
            (key === picked ? ", your choice" : "") + (good ? ", correct" : ", incorrect"));
        }
      }
      grid.append(b);
    }
    get("feedback").hidden = get("retry").hidden = !picked;
    if (picked) {
      const good = picked === q.correct;
      get("feedback").className = good ? "rq-strong" : "rq-review";
      get("result").textContent = good ? "✓ Strong · " + topics[current] :
        "Review · " + topics[current];
      showText(get("explanation"), q.choices[picked].feedback);
      if (!good && earned.has(q.id)) get("explanation").append(" You keep the badge you earned earlier.");
    }
    get("back").disabled = current === 0;
    get("forward").textContent = current === total - 1 ? "Summary →" : picked ? "Continue →" : "Next →";
    mapButtons(false);
  }
  function summary() {
    screen("final");
    const left = total - earned.size;
    const status = element("strong", earned.size >= threshold ? "Strong. " : "Needs review. ");
    get("status").replaceChildren(status, left === 0 ? "You’ve earned every topic badge." :
      left + (left === 1 ? " topic still needs" : " topics still need") + " review.");
    get("status").append(" The overall practice signal changes to Strong at " +
      threshold + " of " + total + " badges. It doesn’t affect your grade.");
    mapButtons(true);
    focusHeading();
  }
  function clearCopy() {
    get("manual").hidden = true;
    get("combined").value = "";
    get("message").textContent = "";
    sections.forEach(el => el.removeAttribute("aria-invalid"));
  }
  async function copy() {
    clearCopy();
    const missing = sections.find(el => !el.value.trim());
    if (missing) {
      get("message").textContent = "Complete all three parts of your independent reflection before copying.";
      missing.setAttribute("aria-invalid","true");
      focusOn(missing);
      return;
    }
    const response = sections.map(el => el.labels[0].textContent + ":\n" + el.value.trim()).join("\n\n");
    try {
      await navigator.clipboard.writeText(response);
      get("message").textContent = "Reflection copied. Paste it into a document to save it.";
    } catch {
      get("manual").hidden = false;
      get("combined").value = response;
      get("message").textContent = "Automatic copying is unavailable. Copy the selected text below using your device’s Copy command.";
      focusOn(get("combined"));
      get("combined").select();
    }
  }
  function toggleMap(open) {
    get("navigation").hidden = !open;
    get("open-map").setAttribute("aria-expanded", String(open));
  }
  get("size").textContent = total + (total === 1 ? " question" : " questions");
  get("start").onclick = () => go(0);
  get("back").onclick = () => go(current - 1);
  get("forward").onclick = () => current + 1 < total ? go(current + 1) : summary();
  get("retry").onclick = () => {
    answers.delete(questions[current].id);
    drawQuestion();
    focusOn(get("options").firstElementChild);
  };
  get("open-map").onclick = () => toggleMap(get("navigation").hidden);
  get("summary").onclick = summary;
  get("return").onclick = () => go(current);
  get("write").onclick = () => {
    get("deal").focus({preventScroll:true});
    get("deal").scrollIntoView({block:"start"});
  };
  sections.forEach(el => el.addEventListener("input", clearCopy));
  get("copy").onclick = copy;
  get("restart").onclick = () => {
    get("confirm").hidden = false;
    focusOn(get("cancel"));
  };
  get("cancel").onclick = () => {
    get("confirm").hidden = true;
    focusOn(get("restart"));
  };
  get("reset").onclick = () => {
    answers.clear();
    earned.clear();
    toggleMap(false);
    clearCopy();
    go(0);
  };
  get("start").disabled = false;
}, {once:true});
