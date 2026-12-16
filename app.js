import { cgpaToPercentage, percentageToCGPA, MAX_EQUIVALENCE_PCT } from "./brackets.js";
import { drawEquivalenceGraph } from "./graph.js";

let currentMode = "cgpa";
let lastPoint = { cgpa: 3.20, pct: 76.33 };

const tabCgpa = document.getElementById("tab-cgpa");
const tabTarget = document.getElementById("tab-target");
const modeCgpa = document.getElementById("mode-cgpa");
const modeTarget = document.getElementById("mode-target");
const cgpaInput = document.getElementById("cgpa-input");
const pctInput = document.getElementById("pct-input");
const graphCanvas = document.getElementById("equivalence-graph");

function switchMode(mode) {
  currentMode = mode;
  tabCgpa.classList.toggle("active", mode === "cgpa");
  tabTarget.classList.toggle("active", mode === "target");
  modeCgpa.classList.toggle("hidden", mode !== "cgpa");
  modeTarget.classList.toggle("hidden", mode !== "target");

  if (mode === "cgpa") {
    handleCgpaInput();
  } else {
    handlePctInput();
  }
}

function handleCgpaInput() {
  const val = parseFloat(cgpaInput.value);
  const output = document.getElementById("pct-output");
  const badge = document.getElementById("cgpa-bracket-badge");
  const note = document.getElementById("pct-formula-note");

  if (isNaN(val) || val < 0 || val > 4) {
    output.textContent = "--.--%";
    badge.classList.add("hidden");
    note.textContent = "Enter a valid CGPA between 0.00 and 4.00";
    lastPoint = null;
    drawEquivalenceGraph(graphCanvas, null);
    return;
  }

  const res = cgpaToPercentage(val);
  output.textContent = `${res.percentage.toFixed(2)}%`;
  badge.textContent = res.bracketLabel;
  badge.classList.remove("hidden");
  note.textContent = `Formula: y = (${res.slope.toFixed(2)} × ${val.toFixed(2)}) + ${res.intercept.toFixed(2)}`;

  lastPoint = { cgpa: val, pct: res.percentage };
  drawEquivalenceGraph(graphCanvas, lastPoint);
}

function handlePctInput() {
  const val = parseFloat(pctInput.value);
  const output = document.getElementById("cgpa-output");
  const badge = document.getElementById("pct-bracket-badge");
  const note = document.getElementById("exact-cgpa-note");

  if (isNaN(val) || val < 0 || val > 100) {
    output.textContent = "-.--";
    badge.classList.add("hidden");
    note.textContent = `Enter a target percentage between 0.00 and ${MAX_EQUIVALENCE_PCT.toFixed(2)}`;
    lastPoint = null;
    drawEquivalenceGraph(graphCanvas, null);
    return;
  }

  if (val > MAX_EQUIVALENCE_PCT) {
    output.textContent = "> 4.00";
    badge.textContent = `Above 4.00 Cap (${MAX_EQUIVALENCE_PCT.toFixed(2)}%)`;
    badge.classList.remove("hidden");
    note.textContent = `4.00 CGPA maps to ${MAX_EQUIVALENCE_PCT.toFixed(2)}% on this scale`;
    lastPoint = null;
    drawEquivalenceGraph(graphCanvas, null);
    return;
  }

  const res = percentageToCGPA(val);
  output.textContent = res.exactCgpa.toFixed(2);
  badge.textContent = res.bracketLabel;
  badge.classList.remove("hidden");
  note.textContent = `Exact: ${res.exactCgpa.toFixed(4)} CGPA (aim for ${res.safeRounded.toFixed(2)} to clear target)`;

  lastPoint = { cgpa: res.exactCgpa, pct: val };
  drawEquivalenceGraph(graphCanvas, lastPoint);
}

// Event Listeners
tabCgpa.addEventListener("click", () => switchMode("cgpa"));
tabTarget.addEventListener("click", () => switchMode("target"));
cgpaInput.addEventListener("input", handleCgpaInput);
pctInput.addEventListener("input", handlePctInput);
window.addEventListener("resize", () => drawEquivalenceGraph(graphCanvas, lastPoint));

// Initial default plot (shows 3.20 = 76.33% on load so users immediately see how it works)
cgpaInput.value = "3.20";
handleCgpaInput();

