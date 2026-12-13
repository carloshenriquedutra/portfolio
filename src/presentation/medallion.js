import { calculateMedallion, readMedallionScene, scenes } from "../domain/medallion.js";

const goldIndex = scenes.indexOf("gold");
const correctionIndex = scenes.indexOf("correction");
const initialBalance = calculateMedallion(false).balance;

function signedMinutes(minutes) {
  return `${minutes < 0 ? "−" : "+"}${Math.abs(minutes)} min`;
}

function appendCell(row, value) {
  const cell = row.insertCell();
  cell.textContent = value;
  return cell;
}

export function createMedallionDemo() {
  const get = (id) => document.getElementById(id);
  const stages = [...document.querySelectorAll("[data-stage]")];
  const run = get("run-demo");
  const previous = get("previous-scene");
  const next = get("next-scene");
  const correct = get("simulate-correction");
  const total = get("team-total");
  const recordPanel = get("record-panel");
  const rows = get("record-rows");
  const shareStatus = get("share-status");
  const shareInput = get("scene-link");
  const state = readMedallionScene(window.location.search);
  let selected = "L-104";
  let showContributions = false;
  let timer = null;
  let copy;
  let locale;

  function showTrace(data) {
    const chosen = data.silver.find(({ id }) => id === selected);
    const copies = data.bronze.filter(({ id, version }) => id === selected && version === chosen.version).length;
    const note = state.index < 2
      ? `${copies} ${copy.repeats}`
      : `${copy.chosen} v${chosen.version} · ${copy.signed} ${signedMinutes(chosen.minutes)}`;
    get("record-note").textContent = `${copy.trace} ${selected} · ${note}`;
    for (const button of rows.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.entry === selected));
    }
  }

  function renderRows(data) {
    const entries = state.index < 2 ? data.bronze : data.silver;
    rows.replaceChildren();
    for (const entry of entries) {
      const row = rows.insertRow();
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = entry.id;
      button.dataset.entry = entry.id;
      button.addEventListener("click", () => {
        stop();
        run.textContent = copy.controls.run;
        selected = entry.id;
        showTrace(data);
      });
      row.insertCell().append(button);
      appendCell(row, `v${entry.version}`);
      appendCell(row, entry.minutes === undefined
        ? `"${entry.duration}" · ${copy.codes[entry.code]}`
        : signedMinutes(entry.minutes));
    }
    get("row-count").textContent = `${copy.rows}: ${entries.length}`;
    showTrace(data);
  }

  function render() {
    const scene = scenes[state.index];
    const activeLayer = state.index === correctionIndex ? "gold" : scene;
    const data = calculateMedallion(state.corrected);
    for (const stage of stages) {
      if (stage.dataset.stage === activeLayer) stage.setAttribute("aria-current", "step");
      else stage.removeAttribute("aria-current");
    }

    const title = copy.layers[scene];
    const balanceVisible = state.index >= goldIndex;
    get("scene-title").textContent = title;
    get("scene-description").textContent = copy.explanations[scene];
    get("format-details").hidden = scene !== "bronze";
    total.hidden = !balanceVisible;
    total.setAttribute("aria-expanded", String(showContributions));
    recordPanel.hidden = balanceVisible && !showContributions;
    get("format-count").textContent = `${copy.rows}: NDJSON ${data.bronze.length} → Parquet ${data.bronze.length}`;
    get("balance-value").textContent = signedMinutes(data.balance);
    get("correction-note").hidden = !(balanceVisible && state.corrected);
    get("correction-note").textContent = `${signedMinutes(initialBalance)} → ${signedMinutes(data.balance)} (${signedMinutes(data.balance - initialBalance)})`;
    get("scene-status").textContent = balanceVisible
      ? `${title}. ${copy.balance}: ${signedMinutes(data.balance)}.`
      : `${title}. ${copy.explanations[scene]}`;
    run.textContent = timer === null ? copy.controls.run : copy.controls.pause;
    previous.setAttribute("aria-disabled", String(state.index === 0));
    next.setAttribute("aria-disabled", String(state.index >= goldIndex));
    correct.setAttribute("aria-disabled", String(state.index < goldIndex || state.corrected));
    renderRows(data);
    shareStatus.textContent = "";
    shareInput.hidden = true;
  }

  function stop() {
    window.clearInterval(timer);
    timer = null;
  }

  function move(index, animate = false) {
    const oldLayer = Math.min(state.index, goldIndex);
    if (index !== state.index) showContributions = false;
    state.index = index;
    if (index === correctionIndex) state.corrected = true;
    render();
    for (const stage of stages) stage.parentElement.classList.remove("medallion-transfer");
    if (animate && oldLayer + 1 === Math.min(index, goldIndex)) {
      const connector = stages[oldLayer].parentElement;
      void connector.offsetWidth;
      connector.classList.add("medallion-transfer");
    }
  }

  run.addEventListener("click", () => {
    if (timer !== null) {
      stop();
      run.textContent = copy.controls.run;
      return;
    }
    timer = window.setInterval(() => {
      const target = state.index + 1;
      if (target === goldIndex) stop();
      move(target, true);
    }, 1700);
    move(state.index >= goldIndex ? 0 : state.index);
  });

  for (const stage of stages) {
    stage.addEventListener("click", () => {
      stop();
      move(scenes.indexOf(stage.dataset.stage));
    });
    stage.parentElement.addEventListener("animationend", () => {
      stage.parentElement.classList.remove("medallion-transfer");
    });
  }

  previous.addEventListener("click", () => {
    if (state.index === 0) return;
    stop();
    move(state.index - 1);
  });
  next.addEventListener("click", () => {
    if (state.index >= goldIndex) return;
    stop();
    move(state.index + 1, true);
  });
  correct.addEventListener("click", () => {
    if (state.index < goldIndex || state.corrected) return;
    stop();
    move(correctionIndex);
  });
  get("reset-demo").addEventListener("click", () => {
    stop();
    state.corrected = false;
    selected = "L-104";
    move(0);
  });
  total.addEventListener("click", () => {
    showContributions = !showContributions;
    recordPanel.hidden = !showContributions;
    total.setAttribute("aria-expanded", String(showContributions));
  });
  get("share-scene").addEventListener("click", async () => {
    stop();
    run.textContent = copy.controls.run;
    const url = new URL(window.location.href);
    url.searchParams.set("step", scenes[state.index]);
    if (state.corrected && state.index !== correctionIndex) url.searchParams.set("corrected", "1");
    else url.searchParams.delete("corrected");
    if (locale === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", locale);
    url.hash = "";

    try {
      await navigator.clipboard.writeText(url.href);
      shareStatus.textContent = copy.copied;
    } catch {
      shareInput.value = url.href;
      shareInput.hidden = false;
      shareInput.select();
      shareStatus.textContent = copy.copyManually;
    }
  });

  return {
    setLanguage(strings, language) {
      copy = strings;
      locale = language;
      render();
    },
  };
}
