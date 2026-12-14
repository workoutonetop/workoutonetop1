const DATA = {
  bodyweight: {
    title: "Lichaamsgewicht Workout",
    items: [
      { id: "bw1", anim: "warmup", name: "Warming-up (2 min)", sub: "Arm circles & squats", reps: "2 min totaal", sets: 1, db: false,
        muscles: "Schouders & Bovenbenen", active: ["shoulders", "upperArm", "thigh"],
        steps: ["Draai 30 sec grote cirkels vooruit en 30 sec achteruit met gestrekte armen.", "Doe 10 rustige squats zonder gewicht om je heupen warm te maken.", "Schud je armen en polsen goed los."] },
      { id: "bw2", anim: "pushups", name: "Push-ups", sub: "3 sets × 8–15 herhalingen", reps: "3 × 8–15 reps", sets: 3, db: false,
        muscles: "Borstspieren, Triceps & Schouders", active: ["chest", "upperArm", "shoulders"],
        steps: ["Zet je handen iets breder dan schouderbreedte en maak een rechte plank.", "Span je buik en billen aan zodat je onderrug niet doorzakt.", "Zak rustig met je ellebogen op 45 graden en duw krachtig terug omhoog."] },
      { id: "bw3", anim: "rows", name: "Tafel-rows (Inverted Rows)", sub: "3 sets × 8–12 herhalingen", reps: "3 × 8–12 reps", sets: 3, db: false,
        muscles: "Bovenrug & Biceps", active: ["back", "upperArm", "forearm"],
        steps: ["Ga onder een stevige tafel liggen en pak de rand vast met je handpalmen naar je toe.", "Houd je lichaam recht (gebogen knieën = iets lichter).", "Trek je borst omhoog naar de tafelrand en laat langzaam zakken."] },
      { id: "bw4", anim: "pike", name: "Pike Push-ups", sub: "3 sets × 6–10 herhalingen", reps: "3 × 6–10 reps", sets: 3, db: false,
        muscles: "Schouders & Bovenkant Borst", active: ["shoulders", "chest", "upperArm"],
        steps: ["Duw je heupen hoog de lucht in zodat je lichaam een omgekeerde V vormt.", "Buig je ellebogen en laat de bovenkant van je hoofd richting de grond zakken.", "Duw jezelf weer terug omhoog."] },
      { id: "bw5", anim: "curls", name: "Handdoek- / Deurpostcurls", sub: "3 sets × 10–15 herhalingen", reps: "3 × 10–15 reps", sets: 3, db: false,
        muscles: "Biceps (voorzijde bovenarm)", active: ["upperArm", "forearm"],
        steps: ["Sla een stevige handdoek om een paal of deurpost en leun met gestrekte armen achterover.", "Houd je lichaam helemaal recht.", "Trek jezelf naar voren door puur je ellebogen te buigen."] },
      { id: "bw6", anim: "plank", name: "Plank (Core)", sub: "2 sets × 30–45 seconden", reps: "2 × 30–45 sec", sets: 2, db: false,
        muscles: "Rechte Buikspieren & Core", active: ["abs", "back"],
        steps: ["Steun op je onderarmen en tenen met je ellebogen recht onder je schouders.", "Span buik en billen keihard aan en adem rustig door."] }
    ]
  },
  dumbbells: {
    title: "Dumbbells (2–10 kg)",
    items: [
      { id: "db1", anim: "db_rows", name: "Dumbbell Bent-Over Rows", sub: "3 sets × 10–12 reps (5–8 kg)", reps: "3 × 10–12 reps", sets: 3, db: true,
        muscles: "Bovenrug & Biceps", active: ["back", "upperArm", "forearm"],
        steps: ["Buig vanuit je heupen met een rechte rug voorover.", "Trek beide dumbbells langs je zij omhoog richting je heupen.", "Laat ze gecontroleerd weer zakken."] },
      { id: "db2", anim: "db_press", name: "Dumbbell Shoulder Press", sub: "3 sets × 8–12 reps (4–6 kg)", reps: "3 × 8–12 reps", sets: 3, db: true,
        muscles: "Schouders & Triceps", active: ["shoulders", "upperArm"],
        steps: ["Houd de dumbbells op schouderhoogte en span je buik strak aan.", "Duw de gewichten recht omhoog boven je hoofd.", "Laat ze rustig zakken tot schouderhoogte."] },
      { id: "db3", anim: "db_lat", name: "Dumbbell Lateral Raises", sub: "3 sets × 10–15 reps (2–4 kg)", reps: "3 × 10–15 reps", sets: 3, db: true,
        muscles: "Zijkant Schouders (Bredere look)", active: ["shoulders"],
        steps: ["Pak lichte dumbbells (2–4 kg) en hef je armen zijwaarts tot schouderhoogte.", "Houd je ellebogen licht gebogen en zwaai niet met je rug."] },
      { id: "db4", anim: "db_curls", name: "Dumbbell Bicep Curls", sub: "3 sets × 10–12 reps (4–6 kg)", reps: "3 × 10–12 reps", sets: 3, db: true,
        muscles: "Biceps (voorzijde bovenarm)", active: ["upperArm", "forearm"],
        steps: ["Houd je ellebogen stil in je zij en krul de dumbbells omhoog.", "Laat de gewichten langzaam helemaal zakken."] }
    ]
  },
  core: {
    title: "Core & Karate",
    items: [
      { id: "co1", anim: "plank", name: "Forearm Plank", sub: "3 sets × 30–45 seconden", reps: "3 × 30–45 sec", sets: 3, db: false,
        muscles: "Diepe Core & Buikspieren", active: ["abs", "back", "shoulders"],
        steps: ["Zet je ellebogen onder je schouders en span je hele lichaam strak aan.", "Houd je heupen stil en adem rustig door."] },
      { id: "co2", anim: "twists", name: "Karate Russian Twists", sub: "3 sets × 20 herhalingen", reps: "3 × 20 reps", sets: 3, db: false,
        muscles: "Schuine Buikspieren (Rotatie)", active: ["abs"],
        steps: ["Zit met gebogen knieën, leun licht achterover met rechte rug.", "Draai je bovenlichaam rustig van links naar rechts voor explosieve stoot- en trapkracht."] },
      { id: "co3", anim: "legraises", name: "Leg Raises", sub: "3 sets × 10–15 herhalingen", reps: "3 × 10–15 reps", sets: 3, db: false,
        muscles: "Onderste Buikspieren", active: ["abs", "thigh"],
        steps: ["Lig op je rug met je onderrug tegen de grond gedrukt.", "Til je gestrekte benen op tot 90 graden en laat ze langzaam zakken."] },
      { id: "co4", anim: "climbers", name: "Mountain Climbers", sub: "3 sets × 30 seconden", reps: "3 × 30 sec", sets: 3, db: false,
        muscles: "Core, Schouders & Conditie", active: ["abs", "shoulders", "thigh"],
        steps: ["Sta in een hoge push-up houding en trek om en om je knieën snel naar je borst."] }
    ]
  },
  legs: {
    title: "Benen & Trappen",
    items: [
      { id: "lg1", anim: "squats", name: "Bodyweight Squats", sub: "3 sets × 15 herhalingen", reps: "3 × 15 reps", sets: 3, db: false,
        muscles: "Bovenbenen & Billen", active: ["thigh"],
        steps: ["Zet je voeten op schouderbreedte en zak door je knieën met rechte rug.", "Duw vanuit je hakken krachtig omhoog."] },
      { id: "lg2", anim: "db_squats", name: "Goblet Squats (Dumbbell)", sub: "3 sets × 12 herhalingen (6–10 kg)", reps: "3 × 12 reps", sets: 3, db: true,
        muscles: "Bovenbenen, Billen & Core", active: ["thigh", "abs"],
        steps: ["Houd één dumbbell met twee handen voor je borst en zak diep door je knieën.", "Ideaal voor hogere en hardere karatetrappen."] }
    ]
  }
};

let curProg = "bodyweight";
let curIdx = 1;
const doneMap = {};
Object.keys(DATA).forEach(k => DATA[k].items.forEach(it => doneMap[it.id] = new Array(it.sets).fill(false)));

function renderUI() {
  const prog = DATA[curProg];
  document.getElementById("progHeading").textContent = prog.title;
  const listEl = document.getElementById("exList");
  listEl.innerHTML = "";
  let finished = 0;

  prog.items.forEach((item, i) => {
    const isDone = doneMap[item.id].every(Boolean);
    if (isDone) finished++;
    const btn = document.createElement("button");
    btn.className = "ex-item" + (i === curIdx ? " active" : "") + (isDone ? " done" : "");
    btn.innerHTML = `<div><div class="ex-name">${item.name}</div><div class="ex-meta">${item.sub}</div></div><div class="dot"></div>`;
    btn.onclick = () => { curIdx = i; renderUI(); };
    listEl.appendChild(btn);
  });
  document.getElementById("progCounter").textContent = `${finished}/${prog.items.length}`;

  const cur = prog.items[curIdx];
  document.getElementById("exTitle").textContent = cur.name;
  document.getElementById("exMuscles").textContent = "🔴 Rood gloeiend: " + cur.muscles;
  document.getElementById("activeMuscleBadge").textContent = "🔴 Actief: " + cur.muscles;
  document.getElementById("exReps").textContent = cur.reps;
  document.getElementById("exSteps").innerHTML = cur.steps.map(s => `<li>${s}</li>`).join("");

  const setRow = document.getElementById("setRow");
  setRow.innerHTML = "";
  doneMap[cur.id].forEach((val, sIdx) => {
    const sb = document.createElement("button");
    sb.className = "set-btn" + (val ? " checked" : "");
    sb.textContent = val ? `✓ Set ${sIdx + 1}` : `Set ${sIdx + 1}`;
    sb.onclick = () => { doneMap[cur.id][sIdx] = !doneMap[cur.id][sIdx]; renderUI(); };
    setRow.appendChild(sb);
  });
}

document.querySelectorAll("#programTabs .tab").forEach(t => {
  t.onclick = () => {
    document.querySelectorAll("#programTabs .tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    curProg = t.dataset.prog;
    curIdx = 0;
    renderUI();
  };
});

let tInt = null, tLeft = 45;
function drawClock() {
  const m = String(Math.floor(tLeft / 60)).padStart(2, "0");
  const s = String(tLeft % 60).padStart(2, "0");
  document.getElementById("clockText").textContent = `${m}:${s}`;
}
document.querySelectorAll(".t-btn[data-sec]").forEach(b => {
  b.onclick = () => {
    clearInterval(tInt);
    tLeft = parseInt(b.dataset.sec, 10);
    document.getElementById("timerStatus").textContent = b.dataset.lbl;
    drawClock();
    tInt = setInterval(() => {
      tLeft--;
      drawClock();
      if (tLeft <= 0) {
        clearInterval(tInt);
        document.getElementById("timerStatus").textContent = "✅ KLAAR! VOLGENDE SET";
      }
    }, 1000);
  };
});
document.getElementById("btnStopTimer").onclick = () => {
  clearInterval(tInt);
  document.getElementById("timerStatus").textContent = "GEPAUZEERD";
};

const canvas = document.getElementById("view3d");
const ctx = canvas.getContext("2d");
let rotY = 0.65, rotX = 0.25, zoom = 240, dragging = false, lastX = 0, lastY = 0;
let playing = true, speed = 1.0, animT = 0;

function resize() {
  canvas.width = canvas.clientWidth * window.devicePixelRatio;
  canvas.height = canvas.clientHeight * window.devicePixelRatio;
}
window.addEventListener("resize", resize);
resize();

canvas.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
