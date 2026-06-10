const APP_DATA_VERSION = 3;
const STORAGE_APP_KEY = "kb-training-app-data-v3";
const STORAGE_HISTORY_KEY = "kb-training-history-v1"; // legacy mirror for V2 safety
const STORAGE_TEMPLATES_KEY = "kb-training-templates-v2"; // legacy mirror for V2 safety
const BACKUP_INTERVAL_DAYS = 30;

const evenKbWeights = Array.from({ length: 13 }, (_, i) => (i + 1) * 2);
const weightOptions = [
  "",
  "Bodyweight",
  "Band",
  ...evenKbWeights.map(kg => `${kg} kg`),
  ...evenKbWeights.map(kg => `${kg} kg + ${kg} kg`),
  "Custom"
];

const exerciseLibrary = [
  { id: "double_kb_front_squat", name: "Double KB Front Squat", category: "Squat", equipment: "Double KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "12 kg + 12 kg", defaultTarget: "2 sets AMRAP" },
  { id: "kb_bench_press", name: "KB Bench Press", category: "Press", equipment: "Single/Double KB", muscles: ["Chest", "Triceps", "Shoulders"], defaultWeight: "", defaultTarget: "2 sets AMRAP" },
  { id: "double_kb_strict_press", name: "Double KB Strict Press", category: "Press", equipment: "Double KB", muscles: ["Shoulders", "Triceps", "Core"], defaultWeight: "10 kg + 10 kg", defaultTarget: "2 sets AMRAP" },
  { id: "lean_away_lateral_raise", name: "Lean-Away Lateral Raise", category: "Shoulders", equipment: "KB/DB", muscles: ["Side Delts"], defaultWeight: "", defaultTarget: "2 sets AMRAP" },
  { id: "single_leg_calf_raise", name: "Single-Leg Calf Raise", category: "Calves", equipment: "Bodyweight/KB", muscles: ["Calves"], defaultWeight: "Bodyweight", defaultTarget: "4 x 15" },
  { id: "box_jump", name: "Box Jump", category: "Athletic", equipment: "Box", muscles: ["Quads", "Glutes", "Calves"], defaultWeight: "Bodyweight", defaultTarget: "4 x 5" },
  { id: "jump_rope_finisher", name: "Jump Rope Finisher", category: "Conditioning", equipment: "Jump Rope", muscles: ["Calves", "Conditioning"], defaultWeight: "", defaultTarget: "8 rounds: 30 sec on / 30 sec off" },
  { id: "dead_bug", name: "Dead Bug", category: "Core", equipment: "Bodyweight", muscles: ["Core"], defaultWeight: "Bodyweight", defaultTarget: "2 x 10 per side" },
  { id: "suitcase_carry", name: "Suitcase Carry", category: "Carry", equipment: "Single KB", muscles: ["Core", "Obliques", "Grip"], defaultWeight: "", defaultTarget: "2 carries per side, 30-50 steps" },
  { id: "reverse_crunch", name: "Reverse Crunch", category: "Core", equipment: "Bodyweight", muscles: ["Abs"], defaultWeight: "Bodyweight", defaultTarget: "2 sets AMRAP" },
  { id: "heavy_kb_swing", name: "Heavy KB Swing", category: "Hinge", equipment: "Single KB", muscles: ["Glutes", "Hamstrings", "Back", "Grip"], defaultWeight: "16 kg", defaultTarget: "4 x 15" },
  { id: "nordic_curl", name: "Nordic Curl", category: "Hamstrings", equipment: "Nordic Bench", muscles: ["Hamstrings"], defaultWeight: "Bodyweight", defaultTarget: "2 sets AMRAP" },
  { id: "rear_delt_row", name: "Rear Delt Row", category: "Back", equipment: "KB", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "", defaultTarget: "2 sets AMRAP" },
  { id: "band_face_pull", name: "Band Face Pull", category: "Back", equipment: "Band", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Band", defaultTarget: "2-3 sets AMRAP" },
  { id: "trx_reverse_fly", name: "TRX Reverse Fly", category: "Back", equipment: "TRX", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Bodyweight", defaultTarget: "2-3 sets AMRAP" },
  { id: "band_pull_apart", name: "Band Pull-Apart", category: "Back", equipment: "Band", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Band", defaultTarget: "2-3 sets AMRAP" },
  { id: "farmer_carry", name: "Farmer Carry", category: "Carry", equipment: "Double KB", muscles: ["Traps", "Grip", "Core"], defaultWeight: "12 kg + 12 kg", defaultTarget: "4 x 40 steps" },
  { id: "bottom_up_carry", name: "Bottom-Up Carry", category: "Carry", equipment: "Single KB", muscles: ["Grip", "Shoulder Stability", "Core"], defaultWeight: "10 kg", defaultTarget: "3 x 20-30 steps per side" },
  { id: "rack_carry", name: "Rack Carry", category: "Carry", equipment: "Single/Double KB", muscles: ["Core", "Upper Back", "Grip"], defaultWeight: "", defaultTarget: "2-4 carries" },
  { id: "kb_shrug_hold", name: "KB Shrug Hold", category: "Traps", equipment: "KB", muscles: ["Traps", "Grip"], defaultWeight: "", defaultTarget: "4 x 15" },
  { id: "roman_chair_extension", name: "Roman Chair Extension", category: "Posterior Chain", equipment: "Roman Chair", muscles: ["Low Back", "Glutes", "Hamstrings"], defaultWeight: "Bodyweight", defaultTarget: "3 x 12" },
  { id: "rice_bucket", name: "Rice Bucket", category: "Forearms", equipment: "Rice Bucket", muscles: ["Forearms", "Grip", "Wrist"], defaultWeight: "", defaultTarget: "3 rounds" },
  { id: "double_kb_squat_pulse", name: "Double KB Squat Pulse", category: "Squat", equipment: "Double KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "", defaultTarget: "4 x 12" },
  { id: "bulgarian_split_squat", name: "Bulgarian Split Squat", category: "Squat", equipment: "KB/Bench", muscles: ["Quads", "Glutes"], defaultWeight: "", defaultTarget: "4 x 10" },
  { id: "kb_squeeze_press", name: "KB Squeeze Press", category: "Press", equipment: "KB", muscles: ["Chest", "Triceps"], defaultWeight: "", defaultTarget: "4 x 12" },
  { id: "kb_pullover", name: "KB Pullover", category: "Chest/Back", equipment: "KB/Bench", muscles: ["Lats", "Chest", "Core"], defaultWeight: "", defaultTarget: "3 x 12" },
  { id: "lateral_raise", name: "Lateral Raise", category: "Shoulders", equipment: "KB/DB", muscles: ["Side Delts"], defaultWeight: "", defaultTarget: "4 x 12" },
  { id: "calf_pause", name: "Calf Pause", category: "Calves", equipment: "Bodyweight/KB", muscles: ["Calves"], defaultWeight: "Bodyweight", defaultTarget: "5 x 15" },
  { id: "conditioning_circuit", name: "Conditioning Circuit", category: "Conditioning", equipment: "KB/Box/Rope", muscles: ["Full Body", "Conditioning"], defaultWeight: "", defaultTarget: "8-10 min: 12 swings / 10 step-ups / 30 sec rope" },
  { id: "single_arm_row", name: "Single-Arm Row", category: "Back", equipment: "Single KB", muscles: ["Lats", "Upper Back", "Grip"], defaultWeight: "", defaultTarget: "2-4 sets" },
  { id: "double_clean", name: "Double KB Clean", category: "Clean", equipment: "Double KB", muscles: ["Glutes", "Hamstrings", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "3-4 sets" },
  { id: "double_long_cycle", name: "Double KB Long Cycle", category: "Clean + Jerk", equipment: "Double KB", muscles: ["Full Body", "Shoulders", "Legs", "Conditioning"], defaultWeight: "", defaultTarget: "5 min practice" },
  { id: "goblet_squat", name: "Goblet Squat", category: "Squat", equipment: "Single KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "", defaultTarget: "3-4 sets" },
  { id: "kb_clean", name: "KB Clean", category: "Clean", equipment: "Single KB", muscles: ["Glutes", "Hamstrings", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "3-4 sets" },
  { id: "kb_snatch", name: "KB Snatch", category: "Ballistic", equipment: "Single KB", muscles: ["Full Body", "Shoulders", "Grip"], defaultWeight: "", defaultTarget: "3-4 sets" },
  { id: "kb_high_pull", name: "KB High Pull", category: "Ballistic", equipment: "Single KB", muscles: ["Upper Back", "Shoulders", "Grip"], defaultWeight: "", defaultTarget: "3-4 sets" },
  { id: "halo", name: "KB Halo", category: "Mobility", equipment: "Single KB", muscles: ["Shoulders", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "2-3 rounds" }
];

const defaultTemplates = {
  "Strength Day": [
    item("double_kb_front_squat"), item("kb_bench_press"), item("double_kb_strict_press"), item("lean_away_lateral_raise"),
    item("single_leg_calf_raise"), item("box_jump"), item("jump_rope_finisher"), item("dead_bug"), item("suitcase_carry"), item("reverse_crunch")
  ],
  "Athletic Day": [
    item("heavy_kb_swing"), item("nordic_curl"), item("rear_delt_row"), item("farmer_carry"), item("bottom_up_carry"),
    item("kb_shrug_hold"), item("roman_chair_extension"), item("rice_bucket")
  ],
  "Growth Day": [
    item("double_kb_squat_pulse"), item("bulgarian_split_squat"), item("kb_squeeze_press"), item("kb_pullover"), item("lateral_raise"),
    item("rear_delt_row"), item("calf_pause"), item("conditioning_circuit")
  ]
};

let pendingReplace = null;

function item(id) {
  const ex = exerciseLibrary.find(e => e.id === id);
  return { id, name: ex?.name || id, weight: ex?.defaultWeight || "", target: ex?.defaultTarget || "" };
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function cloneDefaultTemplates() {
  return structuredClone(defaultTemplates);
}

function normalizeAppData(data) {
  const safe = data && typeof data === "object" ? data : {};
  return {
    appDataVersion: APP_DATA_VERSION,
    createdAt: safe.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    migratedFrom: safe.migratedFrom || null,
    settings: {
      lastBackupDate: safe.settings?.lastBackupDate || null
    },
    history: Array.isArray(safe.history) ? safe.history : [],
    templates: safe.templates && typeof safe.templates === "object" ? safe.templates : cloneDefaultTemplates()
  };
}

function migrateLegacyData() {
  const legacyHistory = readJson(STORAGE_HISTORY_KEY, []);
  const legacyTemplates = readJson(STORAGE_TEMPLATES_KEY, null);
  return normalizeAppData({
    appDataVersion: APP_DATA_VERSION,
    migratedFrom: "legacy-history-v1-templates-v2",
    settings: { lastBackupDate: null },
    history: Array.isArray(legacyHistory) ? legacyHistory : [],
    templates: legacyTemplates || cloneDefaultTemplates()
  });
}

function loadAppData() {
  const saved = readJson(STORAGE_APP_KEY, null);
  if (saved?.appDataVersion === APP_DATA_VERSION) return normalizeAppData(saved);
  // Future-proof migration hook. V3 currently migrates from the old split-key V2 storage.
  const migrated = migrateLegacyData();
  saveAppData(migrated);
  return migrated;
}

function saveAppData(data) {
  const normalized = normalizeAppData(data);
  localStorage.setItem(STORAGE_APP_KEY, JSON.stringify(normalized));
  // Safety mirror: keep old keys updated so V2/V3 testing never strands your history.
  localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(normalized.history));
  localStorage.setItem(STORAGE_TEMPLATES_KEY, JSON.stringify(normalized.templates));
}

function templates() { return loadAppData().templates; }
function saveTemplates(templatesData) { const data = loadAppData(); data.templates = templatesData; saveAppData(data); }
function history() { return loadAppData().history; }
function saveHistory(historyData) { const data = loadAppData(); data.history = historyData; saveAppData(data); }

function daysSince(dateString) {
  if (!dateString) return Infinity;
  const then = new Date(dateString).getTime();
  if (Number.isNaN(then)) return Infinity;
  return (Date.now() - then) / (1000 * 60 * 60 * 24);
}

function backupFilename() {
  const today = new Date().toISOString().slice(0, 10);
  return `kb-training-backup-${today}.json`;
}

function exportBackup(silent = false) {
  const data = loadAppData();
  data.updatedAt = new Date().toISOString();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = backupFilename();
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  data.settings.lastBackupDate = new Date().toISOString();
  saveAppData(data);
  if (!silent) alert("Backup downloaded. Keep this file somewhere safe.");
}

function promptBackupIfDue() {
  const data = loadAppData();
  if (daysSince(data.settings.lastBackupDate) < BACKUP_INTERVAL_DAYS) return;
  if (confirm("It has been 30+ days since your last backup. Download a backup now?")) exportBackup(true);
}

function importBackupFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      const normalized = normalizeAppData(imported);
      saveAppData(normalized);
      alert("Backup imported successfully.");
      renderDashboard(); renderWorkout(); renderHistory(); renderProgress();
    } catch {
      alert("Import failed. That file does not look like a valid KB Training backup.");
    }
  };
  reader.readAsText(file);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function nextAfter(workout) {
  if (workout === "Strength Day") return "Athletic Day";
  if (workout === "Athletic Day") return "Growth Day";
  return "Strength Day";
}

function navigate(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "historyScreen") renderHistory();
  if (id === "progressScreen") renderProgress();
  if (id === "homeScreen") renderDashboard();
  if (id === "libraryScreen") renderLibrary();
}

function renderDashboard() {
  const h = history();
  const last = h[h.length - 1];
  document.getElementById("lastWorkout").textContent = last ? `${last.workout} on ${new Date(last.date).toLocaleDateString()}` : "None yet";
  document.getElementById("nextWorkout").textContent = last ? nextAfter(last.workout) : "Strength Day";
}

function renderWorkoutSelect() {
  const select = document.getElementById("workoutSelect");
  const current = select.value || "Strength Day";
  select.innerHTML = Object.keys(templates()).map(name => `<option${name === current ? " selected" : ""}>${escapeHtml(name)}</option>`).join("");
}

function lastExerciseResult(exerciseName) {
  const h = history();
  for (let i = h.length - 1; i >= 0; i--) {
    const match = h[i].exercises.find(e => e.name === exerciseName && (e.set1 || e.set2));
    if (match) return match;
  }
  return null;
}

function weightSelectHtml(index, value) {
  const normalized = value || "";
  const known = weightOptions.includes(normalized);
  const selectedValue = known ? normalized : "Custom";
  const options = weightOptions.map(w => `<option value="${escapeHtml(w)}"${w === selectedValue ? " selected" : ""}>${w || "Select weight"}</option>`).join("");
  const customStyle = selectedValue === "Custom" ? "" : "display:none";
  return `
    <select data-index="${index}" data-field="weightSelect" onchange="toggleCustomWeight(${index})">${options}</select>
    <input style="${customStyle}" data-index="${index}" data-field="weightCustom" placeholder="Custom weight" value="${known ? "" : escapeHtml(normalized)}" />
  `;
}

function renderWorkout() {
  renderWorkoutSelect();
  const selected = document.getElementById("workoutSelect").value;
  const list = document.getElementById("exerciseList");
  const currentTemplates = templates();
  const workout = currentTemplates[selected] || [];

  list.innerHTML = workout.map((exercise, index) => {
    const previous = lastExerciseResult(exercise.name);
    const lastLine = previous
      ? `Last: ${previous.set1 || 0} + ${previous.set2 || 0} = ${previous.total} at ${escapeHtml(previous.weight || "-")}. Goal: ${previous.total + 1}+ total.`
      : "No previous result yet.";

    return `
      <div class="exercise-card">
        <div class="exercise-top">
          <div>
            <div class="exercise-title">${escapeHtml(exercise.name)}</div>
            <div class="target">Target: ${escapeHtml(exercise.target)}</div>
          </div>
          <div class="mini-buttons">
            <button type="button" onclick="moveExercise(${index}, -1)">↑</button>
            <button type="button" onclick="moveExercise(${index}, 1)">↓</button>
          </div>
        </div>
        <div class="previous">${lastLine}</div>

        <div class="button-row">
          <button type="button" onclick="editExercise(${index})">Edit</button>
          <button type="button" onclick="openReplace(${index})">Replace</button>
          <button type="button" class="danger mini-danger" onclick="removeExercise(${index})">Remove</button>
        </div>

        <label>Weight</label>
        ${weightSelectHtml(index, previous?.weight || exercise.weight)}

        <div class="row">
          <div><label>Set 1</label><input type="number" inputmode="numeric" data-index="${index}" data-field="set1" /></div>
          <div><label>Set 2</label><input type="number" inputmode="numeric" data-index="${index}" data-field="set2" /></div>
        </div>

        <label>Difficulty</label>
        <select data-index="${index}" data-field="difficulty"><option></option><option>Easy</option><option>Good</option><option>Hard</option><option>Form broke</option><option>Pain</option></select>
        <label>Notes</label><textarea data-index="${index}" data-field="notes"></textarea>
      </div>
    `;
  }).join("");
}

function selectedWorkoutItems() { return templates()[document.getElementById("workoutSelect").value] || []; }
function updateSelectedWorkout(items) { const t = templates(); t[document.getElementById("workoutSelect").value] = items; saveTemplates(t); renderWorkout(); }

function toggleCustomWeight(index) {
  const sel = document.querySelector(`[data-index="${index}"][data-field="weightSelect"]`);
  const custom = document.querySelector(`[data-index="${index}"][data-field="weightCustom"]`);
  if (custom) custom.style.display = sel?.value === "Custom" ? "" : "none";
}

function getField(index, field) { const el = document.querySelector(`[data-index="${index}"][data-field="${field}"]`); return el ? el.value.trim() : ""; }
function getWeight(index) { const selected = getField(index, "weightSelect"); return selected === "Custom" ? getField(index, "weightCustom") : selected; }

function editExercise(index) {
  const items = selectedWorkoutItems();
  const ex = items[index];
  const newName = prompt("Exercise name", ex.name);
  if (newName === null || !newName.trim()) return;
  const newTarget = prompt("Target / sets / reps", ex.target || "");
  if (newTarget === null) return;
  items[index] = { ...ex, name: newName.trim(), target: newTarget.trim() };
  updateSelectedWorkout(items);
}

function moveExercise(index, direction) {
  const items = selectedWorkoutItems();
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= items.length) return;
  [items[index], items[newIndex]] = [items[newIndex], items[index]];
  updateSelectedWorkout(items);
}

function removeExercise(index) {
  const items = selectedWorkoutItems();
  if (!confirm(`Remove ${items[index].name} from this workout?`)) return;
  items.splice(index, 1);
  updateSelectedWorkout(items);
}

function openReplace(index) { pendingReplace = index; document.getElementById("libraryTitle").textContent = "Replace Exercise"; navigate("libraryScreen"); }
function openAddExercise() { pendingReplace = "add"; document.getElementById("libraryTitle").textContent = "Add Exercise"; navigate("libraryScreen"); }

function chooseExercise(id) {
  const ex = exerciseLibrary.find(e => e.id === id);
  if (!ex) return;
  const items = selectedWorkoutItems();
  const next = { id: ex.id, name: ex.name, weight: ex.defaultWeight, target: ex.defaultTarget };
  if (pendingReplace === "add") items.push(next);
  else items[pendingReplace] = next;
  pendingReplace = null;
  updateSelectedWorkout(items);
  navigate("workoutScreen");
}

function renderLibrary() {
  const search = (document.getElementById("librarySearch")?.value || "").toLowerCase();
  const category = document.getElementById("categoryFilter")?.value || "";
  const categories = [...new Set(exerciseLibrary.map(e => e.category))].sort();
  document.getElementById("categoryFilter").innerHTML = `<option value="">All categories</option>` + categories.map(c => `<option${c === category ? " selected" : ""}>${escapeHtml(c)}</option>`).join("");
  const filtered = exerciseLibrary.filter(e => {
    const haystack = `${e.name} ${e.category} ${e.equipment} ${e.muscles.join(" ")}`.toLowerCase();
    return (!search || haystack.includes(search)) && (!category || e.category === category);
  });
  document.getElementById("libraryList").innerHTML = filtered.map(e => `
    <div class="library-card">
      <strong>${escapeHtml(e.name)}</strong><br>
      <span class="small">${escapeHtml(e.category)} • ${escapeHtml(e.equipment)}</span><br>
      <span class="small">Muscles: ${escapeHtml(e.muscles.join(", "))}</span>
      <button type="button" class="primary choose-btn" onclick="chooseExercise('${e.id}')">${pendingReplace === null ? "Use" : "Select"}</button>
    </div>
  `).join("") || "No exercises found.";
}

function saveWorkout() {
  const workout = document.getElementById("workoutSelect").value;
  const exercises = selectedWorkoutItems().map((exercise, index) => {
    const set1 = Number(getField(index, "set1") || 0);
    const set2 = Number(getField(index, "set2") || 0);
    return { name: exercise.name, target: exercise.target, weight: getWeight(index), set1, set2, total: set1 + set2, difficulty: getField(index, "difficulty"), notes: getField(index, "notes") };
  });
  const hasInput = exercises.some(e => e.set1 || e.set2 || e.difficulty || e.notes);
  if (!hasInput) { alert("Enter at least one rep, difficulty, or note before saving."); return; }
  const h = history();
  h.push({ date: new Date().toISOString(), workout, exercises });
  saveHistory(h);
  alert(`${workout} saved. Next suggested: ${nextAfter(workout)}.`);
  promptBackupIfDue();
  renderWorkout(); renderDashboard();
}

function clearWorkout() { if (confirm("Clear current inputs? Saved history will stay.")) renderWorkout(); }

function resetTemplates() {
  if (!confirm("Reset workouts back to the original default templates? History will stay.")) return;
  const data = loadAppData();
  data.templates = cloneDefaultTemplates();
  saveAppData(data);
  renderWorkout();
}

function renderHistory() {
  const h = history().slice().reverse();
  const container = document.getElementById("historyList");
  if (!h.length) { container.innerHTML = "No saved workouts yet."; return; }
  container.innerHTML = h.map(w => {
    const exercises = w.exercises.filter(e => e.set1 || e.set2 || e.difficulty || e.notes).map(e => `
      <div class="small"><strong>${escapeHtml(e.name)}</strong><br>Weight: ${escapeHtml(e.weight || "-")}<br>Set 1: ${e.set1 || 0} | Set 2: ${e.set2 || 0} | Total: ${e.total || 0}${e.difficulty ? `<br>Difficulty: ${escapeHtml(e.difficulty)}` : ""}${e.notes ? `<br>Notes: ${escapeHtml(e.notes)}` : ""}</div>
    `).join("<hr>");
    return `<div class="history-card"><strong>${escapeHtml(w.workout)}</strong><br><span class="small">${new Date(w.date).toLocaleString()}</span><hr>${exercises}</div>`;
  }).join("");
}

function renderProgress() {
  const h = history();
  const byExercise = {};
  h.forEach(workout => workout.exercises.forEach(e => { if (e.total) { if (!byExercise[e.name]) byExercise[e.name] = []; byExercise[e.name].push(e); } }));
  const container = document.getElementById("progressList");
  const names = Object.keys(byExercise);
  if (!names.length) { container.innerHTML = "No rep data saved yet."; return; }
  container.innerHTML = names.map(name => {
    const entries = byExercise[name];
    const latest = entries[entries.length - 1];
    const best = entries.reduce((a, b) => b.total > a.total ? b : a, entries[0]);
    return `<div class="progress-card"><strong>${escapeHtml(name)}</strong><br><span class="small">Latest: ${latest.total} total reps at ${escapeHtml(latest.weight || "-")}</span><br><span class="small">Best: ${best.total} total reps at ${escapeHtml(best.weight || "-")}</span><br><span class="small">Goal next time: ${best.total + 1}+ total reps</span></div>`;
  }).join("");
}

function deleteAllHistory() {
  if (!confirm("Delete all saved history? This cannot be undone unless you have a backup.")) return;
  saveHistory([]);
  renderDashboard(); renderHistory(); renderProgress();
}

window.toggleCustomWeight = toggleCustomWeight;
window.editExercise = editExercise;
window.moveExercise = moveExercise;
window.removeExercise = removeExercise;
window.openReplace = openReplace;
window.openAddExercise = openAddExercise;
window.chooseExercise = chooseExercise;
window.exportBackup = exportBackup;

// Fallback for older iOS Safari that may not support structuredClone.
if (typeof structuredClone === "undefined") window.structuredClone = obj => JSON.parse(JSON.stringify(obj));

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-nav]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.nav)));
  document.getElementById("workoutSelect").addEventListener("change", renderWorkout);
  document.getElementById("saveWorkout").addEventListener("click", saveWorkout);
  document.getElementById("clearWorkout").addEventListener("click", clearWorkout);
  document.getElementById("deleteHistory").addEventListener("click", deleteAllHistory);
  document.getElementById("resetTemplates").addEventListener("click", resetTemplates);
  document.getElementById("addExercise").addEventListener("click", openAddExercise);
  document.getElementById("exportBackup")?.addEventListener("click", () => exportBackup(false));
  document.getElementById("exportBackupHistory")?.addEventListener("click", () => exportBackup(false));
  document.getElementById("importBackup")?.addEventListener("click", () => document.getElementById("backupFile")?.click());
  document.getElementById("importBackupHistory")?.addEventListener("click", () => document.getElementById("backupFile")?.click());
  document.getElementById("backupFile")?.addEventListener("change", event => {
    importBackupFile(event.target.files?.[0]);
    event.target.value = "";
  });
  document.getElementById("librarySearch").addEventListener("input", renderLibrary);
  document.getElementById("categoryFilter").addEventListener("change", renderLibrary);
  renderDashboard();
  renderWorkout();
});
