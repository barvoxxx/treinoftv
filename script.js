// Preencha os valores abaixo com as credenciais do seu app Firebase Web.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAr1pxKHETKSm5Zak4cgINFJZoc6Ay0o6M",
  authDomain: "treinoftv.firebaseapp.com",
  projectId: "treinoftv",
  storageBucket: "treinoftv.firebasestorage.app",
  messagingSenderId: "1030204059622",
  appId: "1:1030204059622:web:de22c6a68c300d0c5c3027"
};
const FIREBASE_ADMIN_UID = "COLOQUE_UID_DO_ADMIN";
const DAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const DAY_SHORT = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const CATEGORY = {
  gym: { label: "Academia", title: "Musculação na academia", color: "gym" },
  sand: { label: "Treino de areia", title: "Treino de futevôlei na areia", color: "sand" },
  game: { label: "Jogo na areia", title: "Jogo de futevôlei na areia", color: "game" }
};
const DEFAULT_WEEK = { 0: ["gym"], 1: ["sand"], 2: ["gym", "sand"], 3: ["gym"], 4: [], 5: ["game"], 6: [] };
const CYCLE_START = "2027-01-04";
const CYCLE_VERSION = 2;
const EXERCISE_PHOTO_COLUMNS = 9;
const EXERCISE_PHOTO_TILE = { width: 72, height: 84 };

function makeCycleWorkout(block, letter, weekday, sections) {
  const id = `cycle-${block}${letter}`;
  let exerciseNumber = 0;
  return {
    id,
    name: `Treino ${block}${letter}`,
    category: "gym",
    description: `Treino de Força Futevôlei · Treino ${block} · semanas ${((block - 1) * 4) + 1} a ${block * 4}.`,
    duration: "",
    weekdays: [weekday],
    notes: "",
    cyclePlan: { block, letter },
    exercises: sections.flatMap(([section, exercises]) => exercises.map(([name, sets, reps, interval, tempo, rating, load, notes]) => ({
      id: `${id}-ex${++exerciseNumber}`,
      section,
      name,
      sets: sets || "",
      reps: reps || "",
      interval: interval || "",
      tempo: tempo || "",
      rating: rating || "",
      load: load || "",
      notes: notes || ""
    })))
  };
}

function createCycleWorkouts() {
  const workouts = [
    makeCycleWorkout(1, "A", 0, [
      ["Aquecimento/Preventivo", [
        ["Flexão de Quadril c/ Elástico", "2 em cada perna", "10", "0", "1 con/1exc"],
        ["Abdução de Quadril c/ Elástico", "2 em cada perna", "10", "0", "1 con/1exc"]
      ]],
      ["Core", [
        ["Abdo Braços/Pernas Alternados", "3", "15 de cada lado", "30 segundos", "1 con/1 exc"],
        ["Abdominal Completo", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Afundo", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"],
        ["Leg Press 45°", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Agachamento bate o pé no chão", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Supino Reto com Halteres", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Apoio", "3", "8", "120 segundos", "1 con/2 exc", "8"]
      ]],
      ["Pliometria", [
        ["Broad Jump", "4", "5", "120 segundos"],
        ["Box Jump", "3", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(1, "B", 2, [
      ["Aquecimento/Preventivo", [
        ["Elevação Pélvica", "3", "15", "30 segundos", "1 con/1 exec"],
        ["Salto com Corda", "3", "50", "30 segundos", "1 con/1 exc"]
      ]],
      ["Core", [
        ["Prancha c/ Extensão Alternado", "3", "10 de cada lado", "30 segundos", "1 con/1 exc"],
        ["Extensão de Tronco no solo", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Stiff Unilateral", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"],
        ["Banco Flexor", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Panturrilha no Leg Press", "3", "15", "120 segundos", "1 con/2 exc", "8"],
        ["Remada Máquina", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"],
        ["Pulley Anterior Aberto Pronado", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"]
      ]],
      ["Pliometria", [
        ["Squat Jump", "3", "5", "120 segundos"],
        ["Drop Jump", "3", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(1, "C", 3, [
      ["Aquecimento/Preventivo", [
        ["Flexão de Quadril c/ Elástico", "2 em cada perna", "10", "0", "1 con/1 exc"],
        ["Elevação Pélvica", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Core", [
        ["Abdo Braços/Pernas Alternados", "3", "15 de cada lado", "30 segundos", "1 con/1 exc"],
        ["Extensão de Tronco no solo", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Afundo", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"],
        ["Supino Reto com Halteres", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Banco Flexor", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Remada Máquina", "3", "8 cada lado", "120 segundos", "1 con/2 exc", "8"],
        ["Panturrilha no Leg Press", "3", "15", "120 segundos", "1 con/2 exc", "8"]
      ]],
      ["Pliometria", [
        ["Box Jump", "3", "5", "120 segundos"],
        ["Drop Jump", "3", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(2, "A", 0, [
      ["Aquecimento/Preventivo", [
        ["Flexão com Coordenação", "2 em cada perna", "10", "", "Maior Aceleração"],
        ["Passo frente e costas Elástico", "2 em cada perna", "10", "30 segundos", "", "", "", "10 frente 10 costas"]
      ]],
      ["Core", [
        ["Prancha c/ abdo de Quadril", "2 em cada perna", "10", "0"],
        ["Extensão de Tronco Alternado", "3", "10", "30 segundos", "", "", "", "cada lado"]
      ]],
      ["Força", [
        ["Agachamento Livre", "3", "5", "120 segundos", "max/2 exc"],
        ["Afundo Joelho Step e Contato", "3", "5", "120 segundos", "max/2 exc"],
        ["Step Up", "3", "8", "120 segundos", "moderado"],
        ["Supino Reto", "3", "5", "120 segundos", "max/2 exc"],
        ["Supino Cross Over", "3", "8", "120 segundos", "max/2 exc"]
      ]],
      ["Pliometria", [
        ["Salto saindo da caixa", "4", "5", "120 segundos"],
        ["Salto Barreiras", "4", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(2, "B", 2, [
      ["Aquecimento/Preventivo", [
        ["Salto em Cruz", "2", "5", "60 segundos", "acelerado", "", "", "cada ciclo 1 repetição"],
        ["Elevação Pélvica Unilateral", "2", "12", "30 segundos", "1 con/1 exc", "8"]
      ]],
      ["Core", [
        ["Flexão Lateral Deitado", "3", "10 cada lado", "30 segundos", "1 con/1 exc"],
        ["Abdominal Remador", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Terra", "3", "5", "120 segundos", "max/2 exc"],
        ["Stiff", "3", "5", "120 segundos", "max/2 exc"],
        ["Mesa Flexora", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Panturrilha Barra Guiada", "3", "15", "60 segundos"],
        ["Remada Unilateral", "3", "8", "120 segundos", "1 con/2 exc", "8"],
        ["Barra Fixa", "3", "5", "120 segundos", "max/2 exc"]
      ]],
      ["Pliometria", [
        ["Salto Lateral", "4", "5", "120 segundos"],
        ["Box Jump", "4", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(2, "C", 3, [
      ["Aquecimento/Preventivo", [
        ["Flexão com Coordenação", "2 em cada perna", "10", "", "Maior Aceleração"],
        ["Elevação Pélvica Unilateral", "2", "12", "30 segundos", "1 con/1 exc", "8"]
      ]],
      ["Core", [
        ["Extensão de Tronco Alternado", "2", "10", "30 segundos", "", "", "", "cada lado"],
        ["Abdominal Remador", "3", "15", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Agachamento Livre", "3", "5", "120 segundos", "max/2 exc"],
        ["Supino Reto", "3", "5", "120 segundos", "max/2 exc"],
        ["Terra", "3", "5", "120 segundos", "max/2 exc"],
        ["Barra Fixa", "3", "5", "120 segundos", "max/2 exc"]
      ]],
      ["Pliometria", [
        ["Salto saindo da caixa", "4", "5", "120 segundos"],
        ["Box Jump", "4", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(3, "A", 0, [
      ["Aquecimento/Preventivo", [
        ["Flexão de Quadril Sentado", "2 em cada perna", "10", "30 segundos"],
        ["Elevação Pélvica Alternada", "2 em cada perna", "10", "30 segundos"]
      ]],
      ["Core", [
        ["Extensão de Tronco Aparelho", "3", "15", "30 segundos", "1 con/1 exc"],
        ["Prancha com Flexão de Quadril", "3", "10", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Agachamento Búlgaro", "3", "5 4 3", "120 segundos", "max/2 exc"],
        ["Agachamento Livre", "3", "5 4 3", "120 segundos", "max/2 exc", "", "", "aumentar carga a cada série"],
        ["Agachamento com Salto", "3", "5", "120 segundos", "max/ exc livre", "5"],
        ["Supino Reto", "3", "5 4 3", "120 segundos", "max/2 exc", "", "", "aumentar carga a cada série"],
        ["Apoio Potente", "3", "5", "120 segundos", "max/ exc livre", "5"]
      ]],
      ["Pliometria", [
        ["Salto saindo da caixa + Box Jump", "3", "5", "120 segundos"],
        ["Salto lateral em passadas", "3", "5", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(3, "B", 2, [
      ["Aquecimento/Preventivo", [
        ["Salto Unilateral em Cruz", "3 cada perna", "5", "60 segundos", "acelerado"],
        ["Deslocamento Lateral com elástico", "3", "10 cada perna", "60 segundos"]
      ]],
      ["Core", [
        ["Abdominal Twist", "3", "12 cada lado", "30 segundos", "1 segundo cada rotação"],
        ["Abdominal Vela", "3", "20", "30 segundos", "1 con/1 exc"]
      ]],
      ["Força", [
        ["Terra", "3", "5", "120 segundos", "max/2 exc"],
        ["Elevação Pélvica com Barra", "3", "5", "120 segundos", "max/2 exc"],
        ["Panturrilha Unilateral", "3", "12 em cada perna", "120 segundos", "1 con/1 exc", "7"],
        ["Remada Invertida", "3", "5", "120 segundos", "max/2 exc", "8"],
        ["Barra Fixa Potente", "3", "5", "120 segundos", "max/ exc livre", "5"]
      ]],
      ["Pliometria", [
        ["Salto Barreira com Mudança de Direção", "3", "5 ciclos", "120 segundos"],
        ["Afundo bate pé c/ mudança de direção", "3", "5 cada perna", "120 segundos"]
      ]]
    ]),
    makeCycleWorkout(3, "C", 3, [
      ["Aquecimento/Preventivo", [
        ["Flexão de Quadril Sentado", "2 em cada perna", "10", "30 segundos"],
        ["Deslocamento Lateral com Elástico", "3", "10 cada perna", "60 segundos"]
      ]],
      ["Core", [
        ["Prancha com Flexão de Quadril", "3", "10", "30 segundos", "1 con/1 exc"],
        ["Abdominal Twist", "3", "12 cada lado", "30 segundos", "1 segundo cada rotação"]
      ]],
      ["Força", [
        ["Agachamento Búlgaro", "3", "5", "120 segundos", "max/2 exc"],
        ["Agachamento com Salto", "3", "5", "120 segundos", "max/ exc livre", "5"],
        ["Apoio Potente", "3", "5", "120 segundos", "max/ exc livre", "5"],
        ["Elevação Pélvica com Barra", "3", "5", "120 segundos", "max/2 exc"],
        ["Barra Fixa Potente", "3", "5", "120 segundos", "max/ exc livre", "5"]
      ]],
      ["Pliometria", [
        ["Salto saindo da caixa + Box Jump", "3", "5", "120 segundos"],
        ["Salto Barreira com Mudança de Direção", "3", "5 ciclos", "120 segundos"]
      ]]
    ])
  ];
  let photoIndex = 0;
  workouts.forEach(workout => workout.exercises.forEach(exercise => { exercise.referencePhoto = photoIndex++; }));
  return workouts;
}

const state = {
  settings: { waterGoalMl: null, theme: "dark", cycleSeedVersion: CYCLE_VERSION },
  weeklySchedule: structuredClone(DEFAULT_WEEK),
  workouts: createCycleWorkouts(),
  daily: {},
  hydration: []
};
let firestore = null;
let authUser = null;
let adminMode = false;
let firestoreEnabled = false;
let currentMonth = 0;
let workoutFilter = "all";
let activePage = "dashboard";
let persistQueue = Promise.resolve();

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clone = value => JSON.parse(JSON.stringify(value));
const iso = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const parseDate = value => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
};
const todayISO = () => iso(new Date());
const weekdayIndex = date => (date.getDay() + 6) % 7;
const dateLabel = (date, options = { day: "numeric", month: "long" }) => new Intl.DateTimeFormat("pt-BR", options).format(date);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

function toast(message, error = false) {
  const item = document.createElement("div");
  item.className = `toast${error ? " error" : ""}`;
  item.textContent = message;
  $("#toast-region").append(item);
  window.setTimeout(() => item.remove(), 3900);
}

function showFirebaseWarning(message) {
  const warning = $("#firebase-warning");
  warning.textContent = message;
  warning.classList.remove("hidden");
}

function isFirebaseConfigured() {
  return Object.values(FIREBASE_CONFIG).every(value => value && !value.startsWith("COLOQUE_") && !value.startsWith("SEU_"));
}

async function connectFirestore() {
  if (!isFirebaseConfigured()) {
    const message = "Firebase ainda não configurado. Preencha FIREBASE_CONFIG em script.js e habilite o Firestore público para leitura.";
    showFirebaseWarning(message);
    $("#sync-label").textContent = "Firestore não configurado";
    $("#firestore-settings-status").textContent = "Credenciais pendentes — os dados não serão persistidos.";
    return;
  }
  $("#main-content").inert = true;
  try {
    const [appSdk, dbSdk, authSdk] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js")
    ]);
    const app = appSdk.initializeApp(FIREBASE_CONFIG);
    const db = dbSdk.getFirestore(app);
    const auth = authSdk.getAuth(app);
    firestore = {
      db,
      auth,
      doc: dbSdk.doc,
      getDoc: dbSdk.getDoc,
      setDoc: dbSdk.setDoc,
      onSnapshot: dbSdk.onSnapshot,
      onAuthStateChanged: authSdk.onAuthStateChanged,
      signIn: authSdk.signInWithEmailAndPassword,
      signOut: authSdk.signOut
    };
    firestore.onAuthStateChanged(auth, handleAdminAuth);
    $("#sync-label").textContent = "Carregando dados compartilhados...";
    $("#firestore-settings-status").textContent = "Conectando ao documento público compartilhado...";
    await loadSharedData();
  } catch (error) {
    console.error("Falha ao conectar ao Firestore:", error);
    $("#main-content").inert = false;
    const message = "Não foi possível conectar ao Firestore. Verifique a configuração Firebase, conexão e regras de acesso público.";
    showFirebaseWarning(message);
    $("#sync-label").textContent = "Falha na conexão";
    $("#firestore-settings-status").textContent = "Falha de conexão — confira as credenciais e as regras do Firestore.";
    toast(message, true);
  }
}

async function loadSharedData() {
  try {
    const data = await fetchData();
    if (data) mergeLoadedState(data);
    $("#main-content").inert = false;
    $("#sync-label").textContent = data ? "Conteúdo compartilhado carregado" : "Exibindo plano inicial";
    firestoreEnabled = true;
    $("#firestore-settings-status").textContent = data
      ? "Dados públicos carregados. Só a conta administradora pode editar."
      : "Documento /shared/appState não existe; exibindo o plano inicial do app.";
    $("#firebase-warning").classList.add("hidden");
    renderAll();
    firestore.onSnapshot(sharedDocument(), snapshot => {
      if (!snapshot.exists()) return;
      mergeLoadedState(snapshot.data());
      $("#sync-label").textContent = "Conteúdo compartilhado atualizado";
      renderAll();
    }, error => {
      console.error("Falha ao acompanhar os dados compartilhados:", error);
      $("#sync-label").textContent = "Falha na atualização";
      $("#firestore-settings-status").textContent = "Não foi possível acompanhar as atualizações. Confira as regras de leitura.";
      showFirebaseWarning("A conexão com o documento compartilhado foi interrompida.");
      toast("Falha ao atualizar os dados compartilhados.", true);
    });
  } catch (error) {
    console.error("Falha ao carregar os dados compartilhados:", error);
    $("#main-content").inert = false;
    $("#sync-label").textContent = "Falha ao carregar dados";
    $("#firestore-settings-status").textContent = "Não foi possível ler o documento compartilhado. Confira as regras de acesso.";
    showFirebaseWarning("Os dados compartilhados não carregaram. Verifique a conexão e as regras públicas do Firestore.");
    toast("Falha ao carregar dados do Firestore.", true);
  }
}

function sharedDocument() {
  if (!firestore) throw new Error("Firestore ainda não foi inicializado.");
  return firestore.doc(firestore.db, "shared", "appState");
}

function handleAdminAuth(user) {
  authUser = user;
  adminMode = Boolean(user && !FIREBASE_ADMIN_UID.startsWith("COLOQUE_") && user.uid === FIREBASE_ADMIN_UID);
  renderAll();
}

function updateAdminInterface() {
  $$("[data-admin-only]").forEach(element => {
    setHidden(element, !adminMode);
  });
  $$("[data-viewer-only]").forEach(element => {
    setHidden(element, adminMode);
  });
  setHidden($("#admin-login-open"), Boolean(authUser));
  setHidden($("#admin-logout"), !authUser);
  setHidden($("#admin-uid-row"), !authUser);
  $("#admin-uid").textContent = authUser ? authUser.uid : "";

  if (adminMode) {
    $("#admin-access-status").textContent = "Modo de edição ativo. As alterações são compartilhadas com todos.";
  } else if (authUser && FIREBASE_ADMIN_UID.startsWith("COLOQUE_")) {
    $("#admin-access-status").textContent = "Conta conectada. Copie o UID acima para FIREBASE_ADMIN_UID em script.js e para as regras do Firestore.";
  } else if (authUser) {
    $("#admin-access-status").textContent = "Esta conta não está autorizada a editar o conteúdo compartilhado.";
  } else {
    $("#admin-access-status").textContent = "Visitantes podem consultar. Entre com a conta administradora para editar.";
  }
}

function setHidden(element, hidden) {
  element.hidden = hidden;
  element.style.display = hidden ? "none" : "";
  element.classList.toggle("hidden", hidden);
}

async function fetchData() {
  const snapshot = await firestore.getDoc(sharedDocument());
  return snapshot.exists() ? snapshot.data() : null;
}

function mergeLoadedState(data) {
  const savedSettings = data.settings || {};
  const needsCycleSeed = Number(savedSettings.cycleSeedVersion || 0) < CYCLE_VERSION;
  state.settings = { waterGoalMl: null, theme: "dark", ...savedSettings, cycleSeedVersion: CYCLE_VERSION };
  state.weeklySchedule = { ...clone(DEFAULT_WEEK), ...(data.weeklySchedule || {}) };
  state.workouts = Array.isArray(data.workouts) ? data.workouts : [];
  if (needsCycleSeed) {
    const templates = createCycleWorkouts();
    const savedWorkouts = new Map(state.workouts.map(workout => [workout.id, workout]));
    templates.forEach(template => {
      const saved = savedWorkouts.get(template.id);
      if (!saved) {
        state.workouts.push(template);
        return;
      }
      const photoIndexes = new Map(template.exercises.map(exercise => [exercise.id, exercise.referencePhoto]));
      saved.exercises = (saved.exercises || []).map(exercise => ({
        ...exercise,
        ...(photoIndexes.has(exercise.id) ? { referencePhoto: photoIndexes.get(exercise.id) } : {})
      }));
    });
  }
  state.daily = data.daily && typeof data.daily === "object" ? data.daily : {};
  state.hydration = Array.isArray(data.hydration) ? data.hydration : [];
  applyTheme();
}

function saveData() {
  if (!adminMode) {
    return Promise.resolve(false);
  }
  if (!firestoreEnabled || !firestore) {
    toast("Firestore indisponível. A alteração não foi salva.", true);
    return Promise.resolve(false);
  }
  const updatedState = clone(state);
  persistQueue = persistQueue.then(async () => {
    await firestore.setDoc(sharedDocument(), updatedState);
  }).then(() => {
    $("#sync-label").textContent = "Alterações salvas";
    return true;
  }).catch(error => {
    console.error("Falha ao salvar no Firestore:", error);
    $("#sync-label").textContent = "Erro ao salvar";
    toast("Não foi possível salvar. Verifique a conexão e as regras de acesso.", true);
    return false;
  });
  $("#sync-label").textContent = "Salvando alterações...";
  renderAll();
  return persistQueue;
}

function updateData(change) {
  if (!adminMode) return Promise.resolve(false);
  change(state);
  return saveData();
}

function addHydration(ml) {
  if (!Number.isFinite(ml) || ml <= 0) {
    toast("Informe uma quantidade maior que zero.", true);
    return Promise.resolve(false);
  }
  return updateData(current => current.hydration.push({
    id: uid(),
    date: todayISO(),
    timestamp: new Date().toISOString(),
    ml: Math.round(ml)
  })).then(ok => { if (ok) toast("Consumo de água registrado."); });
}

function dayData(date) {
  return state.daily[date] || { notes: "", overrideCategories: null, extras: [], logs: {} };
}

function cyclePosition(date) {
  const current = parseDate(date);
  const start = parseDate(CYCLE_START);
  const daysSinceStart = Math.floor((Date.UTC(current.getFullYear(), current.getMonth(), current.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000);
  if (daysSinceStart < 0) return null;
  const weekInCycle = Math.floor(daysSinceStart / 7) % 12 + 1;
  const block = Math.floor((weekInCycle - 1) / 4) + 1;
  const letter = { 0: "A", 2: "B", 3: "C" }[weekdayIndex(current)] || null;
  return { weekInCycle, block, letter };
}

function plannedItems(date) {
  const info = dayData(date);
  const day = parseDate(date);
  const categories = info.overrideCategories ?? state.weeklySchedule[weekdayIndex(day)] ?? [];
  const items = categories.map((category, index) => {
    const cycle = category === "gym" ? cyclePosition(date) : null;
    const cycleWorkout = cycle?.letter
      ? state.workouts.find(workout => workout.cyclePlan?.block === cycle.block && workout.cyclePlan?.letter === cycle.letter)
      : null;
    const assigned = cycleWorkout || state.workouts.find(workout => !workout.cyclePlan && workout.category === category && (workout.weekdays || []).includes(weekdayIndex(day)));
    const fallbackName = cycle?.letter ? `Treino ${cycle.block}${cycle.letter}` : CATEGORY[category]?.title || category;
    return { id: `routine-${category}-${index}`, category, name: assigned?.name || fallbackName, workout: assigned || null, cycle: cycle?.letter ? cycle : null };
  });
  return [...items, ...(info.extras || []).map(extra => ({ ...extra, extra: true }))];
}

function logFor(date, itemId) {
  return dayData(date).logs?.[itemId] || { status: "pending", exercises: {} };
}

function getWeekDates(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  start.setDate(start.getDate() - weekdayIndex(start));
  return Array.from({ length: 7 }, (_, index) => {
    const current = new Date(start);
    current.setDate(start.getDate() + index);
    return current;
  });
}

function weekCompletedCount() {
  return getWeekDates().reduce((total, date) => total + plannedItems(iso(date)).filter(item => logFor(iso(date), item.id).status === "completed").length, 0);
}

function getAll2027Stats() {
  let planned = 0;
  let completed = 0;
  let rest = 0;
  const byCategory = { gym: 0, sand: 0, game: 0 };
  const monthly = Array(12).fill(0);
  for (let month = 0; month < 12; month += 1) {
    const count = new Date(2027, month + 1, 0).getDate();
    for (let day = 1; day <= count; day += 1) {
      const date = `2027-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const items = plannedItems(date);
      if (!items.length) rest += 1;
      planned += items.length;
      items.forEach(item => {
        if (logFor(date, item.id).status === "completed") {
          completed += 1;
          if (byCategory[item.category] !== undefined) byCategory[item.category] += 1;
          monthly[month] += 1;
        }
      });
    }
  }
  return { planned, completed, rest, byCategory, monthly, percent: planned ? Math.round(completed / planned * 100) : 0 };
}

function dateWater(date) {
  return state.hydration.filter(record => record.date === date).reduce((sum, record) => sum + Number(record.ml || 0), 0);
}

function renderDashboard() {
  const now = new Date();
  const date = todayISO();
  const hour = now.getHours();
  $("#greeting").innerHTML = `${hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite"}, atleta<span>.</span>`;
  $("#today-long").textContent = dateLabel(now, { weekday: "long", day: "numeric", month: "long" }).toLocaleUpperCase("pt-BR");
  $("#today-short").textContent = dateLabel(now, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const todaysItems = plannedItems(date);
  $("#today-workouts").innerHTML = todaysItems.length ? todaysItems.map(item => renderScheduleItem(item, date)).join("") : '<p class="empty-inline">Dia de descanso. Aproveite para recuperar.</p>';
  const water = dateWater(date);
  const goal = Number(state.settings.waterGoalMl) || 0;
  $("#dash-water").textContent = (water / 1000).toFixed(1);
  $("#dash-goal").textContent = goal ? (goal / 1000).toFixed(1) : "—";
  $("#dash-water-progress").style.width = `${goal ? Math.min(100, water / goal * 100) : 0}%`;
  $("#dash-water-remaining").textContent = goal
    ? water >= goal ? "Meta diária alcançada!" : `Faltam ${((goal - water) / 1000).toFixed(1)} L para sua meta`
    : adminMode ? "Defina sua meta nas configurações" : "Meta diária ainda não definida";
  $("#week-completed").textContent = weekCompletedCount();
  const dates = getWeekDates();
  $("#week-mini").innerHTML = dates.map(day => {
    const items = plannedItems(iso(day));
    const done = items.filter(item => logFor(iso(day), item.id).status === "completed").length;
    const partial = items.some(item => logFor(iso(day), item.id).status === "partial");
    const height = items.length ? Math.max(7, done / items.length * 33) : 5;
    return `<i class="${done ? "done" : partial ? "partial" : ""}" style="height:${height}px" title="${DAY_SHORT[weekdayIndex(day)]}: ${done}/${items.length} concluídos"></i>`;
  }).join("");
  const restDay = nextRestDate(now);
  $("#next-rest-day").textContent = dateLabel(restDay, { weekday: "long" });
  $("#next-rest-date").textContent = dateLabel(restDay, { day: "numeric", month: "long" });
  const upcoming = [];
  for (let offset = 1; offset <= 14 && upcoming.length < 3; offset += 1) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 12);
    const items = plannedItems(iso(day));
    if (items.length) upcoming.push({ date: day, item: items[0] });
  }
  $("#upcoming-list").innerHTML = upcoming.map(({ date: day, item }) => `<div class="upcoming-item"><div class="upcoming-date"><strong>${day.getDate()}</strong><small>${DAY_SHORT[weekdayIndex(day)]}</small></div><div class="upcoming-info"><strong>${esc(item.name)}</strong><small>${dateLabel(day, { month: "short" })}</small></div><i class="schedule-color ${CATEGORY[item.category]?.color || "sand"}"></i></div>`).join("") || '<p class="empty-inline">Nenhum treino programado nos próximos dias.</p>';
}

function nextRestDate(start) {
  for (let offset = 0; offset < 8; offset += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset, 12);
    if (!plannedItems(iso(date)).length) return date;
  }
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7, 12);
}

function renderScheduleItem(item, date) {
  const status = logFor(date, item.id).status;
  const statusText = { completed: "Concluído", partial: "Parcial", missed: "Não realizado", pending: "Pendente" }[status] || "Pendente";
  const subtitle = item.cycle ? `Força futevôlei · semana ${item.cycle.weekInCycle} do ciclo` : CATEGORY[item.category]?.label || "Treino";
  return `<div class="schedule-item"><i class="schedule-color ${CATEGORY[item.category]?.color || "sand"}"></i><div class="schedule-item-info"><strong>${esc(item.name)}</strong><small>${subtitle}</small></div><span class="status-badge ${status}">${statusText}</span></div>`;
}

function renderCalendar() {
  const monthDate = new Date(2027, currentMonth, 1, 12);
  $("#month-title").textContent = `${MONTHS[currentMonth][0].toLocaleUpperCase("pt-BR")}${MONTHS[currentMonth].slice(1)} 2027`;
  $("#month-prev").disabled = currentMonth === 0;
  $("#month-next").disabled = currentMonth === 11;
  const offset = weekdayIndex(monthDate);
  const days = new Date(2027, currentMonth + 1, 0).getDate();
  const today = todayISO();
  let html = "";
  for (let cell = 0; cell < 42; cell += 1) {
    const number = cell - offset + 1;
    if (number < 1 || number > days) {
      html += '<div class="calendar-day outside" aria-hidden="true"></div>';
      continue;
    }
    const date = `2027-${String(currentMonth + 1).padStart(2, "0")}-${String(number).padStart(2, "0")}`;
    const items = plannedItems(date);
    const hasDone = items.some(item => logFor(date, item.id).status === "completed");
    const markers = items.length ? items.map(item => `<i class="${CATEGORY[item.category]?.color || "sand"} ${logFor(date, item.id).status === "completed" ? "done" : ""}" title="${esc(item.name)}"></i>`).join("") : '<i class="rest"></i>';
    html += `<button class="calendar-day${date === today ? " today" : ""}" data-date="${date}" aria-label="${dateLabel(parseDate(date), { weekday: "long", day: "numeric", month: "long" })}">${date === today ? '<i class="calendar-status-dot"></i>' : ""}<span class="day-number">${number}</span><div class="calendar-markers">${markers}</div>${hasDone ? '<span class="sr-only">Treino concluído</span>' : ""}</button>`;
  }
  $("#calendar-grid").innerHTML = html;
}

function renderWorkouts() {
  const workouts = state.workouts.filter(workout => workoutFilter === "all" || workout.category === workoutFilter);
  $("#workout-list").innerHTML = workouts.map(workout => {
    const category = CATEGORY[workout.category] || CATEGORY.gym;
    const exerciseMarkup = renderExerciseMarkup(workout.exercises || []);
    const weekdays = (workout.weekdays || []).map(day => DAY_SHORT[day]).join(", ");
    const cycle = workout.cyclePlan;
    const scheduleText = weekdays ? `<p class="workout-description">Dia: ${esc(weekdays)}</p>` : "";
    return `<article class="workout-card"><div class="workout-card-head"><div><div class="workout-name">${esc(workout.name)}</div><span class="workout-category ${category.color}">${category.label}</span></div></div>${cycle ? `<span class="cycle-range">Treino ${cycle.block} · semanas ${(cycle.block - 1) * 4 + 1}–${cycle.block * 4}</span>` : ""}${workout.description ? `<p class="workout-description">${esc(workout.description)}</p>` : ""}${workout.duration ? `<p class="workout-description">Duração: ${esc(workout.duration)}</p>` : ""}${scheduleText}${exerciseMarkup ? `<div class="workout-exercises">${exerciseMarkup}</div>` : '<p class="workout-description">Nenhum exercício cadastrado.</p>'}${workout.notes ? `<p class="workout-description">Obs.: ${esc(workout.notes)}</p>` : ""}</article>`;
  }).join("");
  const currentCycle = cyclePosition(todayISO());
  $("#cycle-current").textContent = currentCycle ? `Agora: Treino ${currentCycle.block} · semana ${currentCycle.weekInCycle}/12` : "O ciclo começa em 04/01/2027";
  $("#empty-workouts").classList.toggle("show", state.workouts.length === 0);
  $("#workout-list").style.display = state.workouts.length ? "grid" : "none";
}

function exerciseDetails(exercise) {
  return [
    exercise.sets && `Séries: ${exercise.sets}`,
    exercise.reps && `Repetições: ${exercise.reps}`,
    (exercise.interval || exercise.rest) && `Intervalo: ${exercise.interval || exercise.rest}`,
    exercise.tempo && `Ritmo: ${exercise.tempo}`,
    exercise.load && `Carga: ${exercise.load}`,
    exercise.rating && `Rating: ${exercise.rating}`,
    exercise.notes && `Obs.: ${exercise.notes}`
  ].filter(Boolean).join(" · ");
}

function renderExerciseMarkup(exercises) {
  let section = "";
  return exercises.map(exercise => {
    const heading = exercise.section && exercise.section !== section
      ? `<h4 class="exercise-section-title">${esc(exercise.section)}</h4>`
      : "";
    section = exercise.section || section;
    const details = exerciseDetails(exercise);
    return `${heading}<div class="exercise-line">${exercisePhotoButton(exercise)}<div class="exercise-line-copy"><span>${esc(exercise.name)}</span><small>${esc(details || "Detalhes não informados")}</small></div></div>`;
  }).join("");
}

function exercisePhotoStyle(index) {
  const x = (index % EXERCISE_PHOTO_COLUMNS) * EXERCISE_PHOTO_TILE.width;
  const y = Math.floor(index / EXERCISE_PHOTO_COLUMNS) * EXERCISE_PHOTO_TILE.height;
  return `--exercise-photo-position:-${x}px -${y}px;--exercise-photo-zoom-position:-${x * 3}px -${y * 3}px`;
}

function exercisePhotoButton(exercise) {
  if (!Number.isInteger(exercise.referencePhoto)) return "";
  return `<button type="button" class="exercise-photo-button" data-reference-photo="${exercise.referencePhoto}" data-reference-caption="${esc(exercise.name)}" style="${exercisePhotoStyle(exercise.referencePhoto)}" aria-label="Ver foto de referência: ${esc(exercise.name)}"><span class="sr-only">Ver foto de referência</span></button>`;
}

function renderHydration() {
  const date = todayISO();
  const total = dateWater(date);
  const goal = Number(state.settings.waterGoalMl) || 0;
  const percent = goal ? Math.round(total / goal * 100) : 0;
  $("#hydration-date").textContent = dateLabel(new Date(), { weekday: "long", day: "numeric", month: "long" });
  $("#hydration-total").textContent = total.toLocaleString("pt-BR");
  $("#hydration-progress").style.width = `${Math.min(100, percent)}%`;
  $("#hydration-goal-label").textContent = goal ? `Meta: ${(goal / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} L` : "Meta não definida";
  $("#hydration-percent").textContent = goal ? `${percent}%` : "—";
  $("#hydration-remaining").textContent = goal
    ? total >= goal ? "Meta diária alcançada. Parabéns!" : `Faltam ${(goal - total).toLocaleString("pt-BR")} ml para a sua meta.`
    : adminMode ? "Defina a meta diária nas configurações." : "Meta diária ainda não definida.";
  if (!$("#history-date").value) $("#history-date").value = date;
  renderWaterRecords($("#history-date").value);
  renderWaterChart($("#hydration-chart"), 7, false);
  renderWaterChart($("#stats-water-chart"), 14, false);
  renderMonthlyHydration();
}

function renderWaterRecords(date) {
  const records = state.hydration.filter(record => record.date === date).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  $("#water-record-count").textContent = `${records.length} ${records.length === 1 ? "registro" : "registros"}`;
  $("#water-records").innerHTML = records.length ? records.map(record => `<div class="water-record"><span class="record-icon">◉</span><div class="record-meta"><strong>${new Date(record.timestamp).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</strong><small>${dateLabel(parseDate(record.date), { day: "numeric", month: "short" })}</small></div><strong>${Number(record.ml).toLocaleString("pt-BR")} ml</strong></div>`).join("") : '<p class="empty-inline">Nenhum registro para esta data.</p>';
}

function renderWaterChart(element, days, showYear = false) {
  const today = new Date();
  const values = Array.from({ length: days }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - index - 1), 12);
    return { date, value: dateWater(iso(date)) / 1000 };
  });
  const max = Math.max(Number(state.settings.waterGoalMl || 0) / 1000, ...values.map(item => item.value), 1);
  element.innerHTML = values.map(item => {
    const label = showYear ? `${item.date.getDate()} ${MONTHS[item.date.getMonth()].slice(0, 3)}` : DAY_SHORT[weekdayIndex(item.date)];
    return `<div class="bar-column"><span class="bar-value">${item.value ? item.value.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) : ""}</span><div class="bar-rail"><i class="bar-fill" style="height:${item.value ? Math.max(3, item.value / max * 100) : 0}%"></i></div><span class="bar-label">${label}</span></div>`;
  }).join("");
}

function renderMonthlyHydration() {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1, 12);
  const dayCount = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const values = Array.from({ length: dayCount }, (_, index) => {
    const date = new Date(firstDay.getFullYear(), firstDay.getMonth(), index + 1, 12);
    return { date, value: dateWater(iso(date)) / 1000 };
  });
  const total = values.reduce((sum, item) => sum + item.value, 0);
  $("#hydration-month-total").textContent = `${total.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} L no mês`;
  const max = Math.max(Number(state.settings.waterGoalMl || 0) / 1000, ...values.map(item => item.value), 1);
  $("#hydration-month-chart").innerHTML = values.map(item => `<div class="bar-column"><span class="bar-value">${item.value ? item.value.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) : ""}</span><div class="bar-rail"><i class="bar-fill" style="height:${item.value ? Math.max(3, item.value / max * 100) : 0}%"></i></div><span class="bar-label">${item.date.getDate()}</span></div>`).join("");
}

function renderStatistics() {
  const stats = getAll2027Stats();
  $("#stat-completed").textContent = stats.completed;
  $("#stat-planned").textContent = stats.planned;
  $("#stat-percent").textContent = `${stats.percent}%`;
  $("#stat-rest").textContent = stats.rest;
  const labels = { gym: "Academia", sand: "Treino de areia", game: "Jogos na areia" };
  const max = Math.max(1, ...Object.values(stats.byCategory));
  $("#category-stats").innerHTML = Object.entries(stats.byCategory).map(([category, count]) => `<div class="category-stat-row"><span>${labels[category]}</span><div class="category-stat-track"><i style="width:${count / max * 100}%"></i></div><strong>${count}</strong></div>`).join("");
  const maxMonth = Math.max(1, ...stats.monthly);
  $("#monthly-chart").innerHTML = stats.monthly.map((value, month) => `<div class="bar-column"><span class="bar-value">${value || ""}</span><div class="bar-rail"><i class="bar-fill green-bar" style="height:${value ? Math.max(3, value / maxMonth * 100) : 0}%"></i></div><span class="bar-label">${MONTHS[month].slice(0, 3).toUpperCase()}</span></div>`).join("");
}

function renderWeeklyEditor() {
  $("#weekly-editor").innerHTML = DAYS.map((day, weekday) => {
    const categories = (state.weeklySchedule[weekday] || []).map(category => CATEGORY[category]?.label || category);
    return `<div class="weekday-row"><strong class="weekday-name">${DAY_SHORT[weekday]}</strong><span>${categories.length ? categories.map(esc).join(", ") : "Descanso"}</span></div>`;
  }).join("");
}

function renderAll() {
  updateAdminInterface();
  renderDashboard();
  renderCalendar();
  renderWorkouts();
  renderHydration();
  renderStatistics();
  renderWeeklyEditor();
  $("#water-goal-display").textContent = state.settings.waterGoalMl
    ? `${(state.settings.waterGoalMl / 1000).toLocaleString("pt-BR")} L`
    : "não definida";
  $("#water-goal").value = state.settings.waterGoalMl ? (state.settings.waterGoalMl / 1000).toString() : "";
  $("#theme-display").textContent = state.settings.theme === "light" ? "Claro" : "Escuro";
}

function applyTheme() {
  document.body.classList.toggle("light", state.settings.theme === "light");
}

function navigate(page) {
  activePage = page;
  $$(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
  $$("[data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDayDialog(date) {
  const dateObject = parseDate(date);
  const items = plannedItems(date);
  const itemsMarkup = items.map(item => {
    const log = logFor(date, item.id);
    const exercises = item.workout?.exercises || [];
    let exerciseSection = "";
    const checks = exercises.length ? `<div class="exercise-checklist">${exercises.map((exercise, index) => {
      const heading = exercise.section && exercise.section !== exerciseSection ? `<strong class="checklist-section">${esc(exercise.section)}</strong>` : "";
      exerciseSection = exercise.section || exerciseSection;
      const details = exerciseDetails(exercise);
      const exerciseId = exercise.id || String(index);
      return `${heading}<div class="exercise-check-row"><span>${log.exercises?.[exerciseId] ? "✓" : "○"}</span><span>${esc(exercise.name)}${details ? `<small>${esc(details)}</small>` : ""}</span>${exercisePhotoButton(exercise)}</div>`;
    }).join("")}</div>` : "";
    const statusText = { completed: "Concluído", partial: "Parcial", missed: "Não fiz o treino", pending: "Pendente" }[log.status] || "Pendente";
    const statusMarkup = adminMode
      ? `<div class="dialog-status"><button data-day-status="completed" data-item-id="${esc(item.id)}" class="${log.status === "completed" ? "selected" : ""}">Treino concluído</button><button data-day-status="missed" data-item-id="${esc(item.id)}" class="${log.status === "missed" ? "selected" : ""}">Não fiz o treino</button></div>`
      : `<p class="status-badge ${log.status}">${statusText}</p>`;
    return `<div class="dialog-workout"><div class="dialog-workout-top"><i class="schedule-color ${CATEGORY[item.category]?.color || "sand"}"></i><strong>${esc(item.name)}</strong></div>${statusMarkup}${checks}</div>`;
  }).join("") || '<p class="empty-inline">Dia de descanso.</p>';
  const notes = dayData(date).notes;
  $("#day-dialog-content").innerHTML = `<div class="modal-header"><p class="eyebrow">${DAYS[weekdayIndex(dateObject)].toUpperCase()}</p><h2>${dateLabel(dateObject, { day: "numeric", month: "long", year: "numeric" })}</h2><p>Detalhes do plano e do acompanhamento.</p></div><div id="day-items">${itemsMarkup}</div>${notes ? `<p class="muted">Observações: ${esc(notes)}</p>` : ""}`;
  const dialog = $("#day-dialog");
  if (!dialog.open) dialog.showModal();
  bindDayDialog(date);
}

function bindDayDialog(date) {
  const content = $("#day-dialog-content");
  content.onclick = event => {
    if (!adminMode) return;
    const button = event.target.closest("[data-day-status]");
    if (!button) return;
    const data = ensureDay(date);
    const itemId = button.dataset.itemId;
    data.logs[itemId] = { ...logFor(date, itemId), status: button.dataset.dayStatus };
    saveData().then(ok => {
      if (!ok) return;
      toast(button.dataset.dayStatus === "completed" ? "Treino marcado como concluído." : "Treino marcado como não realizado.");
      openDayDialog(date);
    });
  };
}

function ensureDay(date) {
  if (!state.daily[date]) state.daily[date] = { notes: "", overrideCategories: null, extras: [], logs: {} };
  if (!state.daily[date].logs) state.daily[date].logs = {};
  return state.daily[date];
}

function bindEvents() {
  document.addEventListener("click", event => {
    const photo = event.target.closest("[data-reference-photo]");
    if (!photo) return;
    const index = Number(photo.dataset.referencePhoto);
    const image = $("#exercise-photo-large");
    image.style.cssText = exercisePhotoStyle(index);
    $("#exercise-photo-caption").textContent = photo.dataset.referenceCaption;
    if (!$("#exercise-photo-dialog").open) $("#exercise-photo-dialog").showModal();
  });
  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { event.preventDefault(); navigate(pageButton.dataset.page); }
  });
  $("#settings-shortcut").addEventListener("click", () => navigate("settings"));
  $("#month-prev").addEventListener("click", () => { if (currentMonth > 0) { currentMonth -= 1; renderCalendar(); } });
  $("#month-next").addEventListener("click", () => { if (currentMonth < 11) { currentMonth += 1; renderCalendar(); } });
  $("#calendar-today").addEventListener("click", () => { currentMonth = 0; renderCalendar(); const now = new Date(); if (now.getFullYear() === 2027) { currentMonth = now.getMonth(); renderCalendar(); } });
  $("#calendar-grid").addEventListener("click", event => {
    const day = event.target.closest("[data-date]");
    if (day) openDayDialog(day.dataset.date);
  });
  $("#workout-tabs").addEventListener("click", event => {
    const tab = event.target.closest("[data-category]");
    if (!tab) return;
    workoutFilter = tab.dataset.category;
    $$(".category-tab").forEach(item => item.classList.toggle("selected", item === tab));
    renderWorkouts();
  });
  $("#history-date").addEventListener("change", event => renderWaterRecords(event.currentTarget.value));
  $("#admin-login-open").addEventListener("click", () => $("#admin-auth-dialog").showModal());
  $("#admin-auth-form").addEventListener("submit", async event => {
    event.preventDefault();
    $("#admin-auth-dialog-error").textContent = "";
    if (!firestore) {
      $("#admin-auth-dialog-error").textContent = "Firebase ainda não está conectado.";
      return;
    }
    try {
      await firestore.signIn(firestore.auth, $("#admin-email").value.trim(), $("#admin-password").value);
      $("#admin-auth-dialog").close();
      $("#admin-auth-form").reset();
    } catch (error) {
      console.error("Falha ao entrar no modo de edição:", error);
      $("#admin-auth-dialog-error").textContent = error.code === "auth/invalid-credential"
        ? "E-mail ou senha incorretos."
        : "Não foi possível entrar. Verifique a conta administradora e se E-mail/senha está ativado no Firebase.";
    }
  });
  $("#admin-logout").addEventListener("click", async () => {
    try {
      await firestore.signOut(firestore.auth);
    } catch (error) {
      console.error("Falha ao sair do modo de edição:", error);
      toast("Não foi possível sair do modo de edição.", true);
    }
  });
  $("#goal-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!adminMode) return;
    const liters = Number($("#water-goal").value);
    if (!Number.isFinite(liters) || liters <= 0 || liters > 20) {
      toast("Informe uma meta maior que zero e de até 20 litros.", true);
      return;
    }
    updateData(current => { current.settings.waterGoalMl = Math.round(liters * 1000); })
      .then(ok => { if (ok) toast("Meta diária atualizada."); });
  });
  $("#custom-water-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!adminMode) return;
    const input = $("#custom-water");
    addHydration(Number(input.value)).then(ok => { if (ok) input.value = ""; });
  });
  $$(".water-quick-actions [data-water]").forEach(button => button.addEventListener("click", () => {
    if (adminMode) addHydration(Number(button.dataset.water));
  }));
}

async function init() {
  bindEvents();
  renderAll();
  await connectFirestore();
}

init();
