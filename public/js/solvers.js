// Motores matemáticos completos basados en los 9 módulos del PDF

export const PRESETS = {
  pert: {
    dave_carhart: {
      titulo: "Ejemplo 1: Consultora Dave Carhart (CPM)",
      modo: "cpm",
      actividades: [
        { id: "A", precedentes: "", t: 3, o: 3, m: 3, p: 3 },
        { id: "B", precedentes: "A", t: 4, o: 4, m: 4, p: 4 },
        { id: "C", precedentes: "A", t: 6, o: 6, m: 6, p: 6 },
        { id: "D", precedentes: "B", t: 6, o: 6, m: 6, p: 6 },
        { id: "E", precedentes: "B", t: 4, o: 4, m: 4, p: 4 },
        { id: "F", precedentes: "C", t: 4, o: 4, m: 4, p: 4 },
        { id: "G", precedentes: "D", t: 6, o: 6, m: 6, p: 6 },
        { id: "H", precedentes: "E,F", t: 8, o: 8, m: 8, p: 8 },
      ],
    },
    shirley_hopkins: {
      titulo: "Ejemplo 2: Shirley Hopkins (CPM)",
      modo: "cpm",
      actividades: [
        { id: "A", precedentes: "", t: 2, o: 2, m: 2, p: 2 },
        { id: "B", precedentes: "", t: 5, o: 5, m: 5, p: 5 },
        { id: "C", precedentes: "", t: 1, o: 1, m: 1, p: 1 },
        { id: "D", precedentes: "B", t: 10, o: 10, m: 10, p: 10 },
        { id: "E", precedentes: "A,D", t: 3, o: 3, m: 3, p: 3 },
        { id: "F", precedentes: "C", t: 6, o: 6, m: 6, p: 6 },
        { id: "G", precedentes: "E,F", t: 8, o: 8, m: 8, p: 8 },
      ],
    },
    fennema_3_17: {
      titulo: "Ejercicio 3.17: Bill Fennema (PERT)",
      modo: "pert",
      actividades: [
        { id: "A", precedentes: "", t: 7.67, o: 4, m: 8, p: 10 },
        { id: "B", precedentes: "A", t: 9.67, o: 2, m: 8, p: 24 },
        { id: "C", precedentes: "A", t: 12, o: 8, m: 12, p: 16 },
        { id: "D", precedentes: "A", t: 6.33, o: 4, m: 6, p: 10 },
        { id: "E", precedentes: "B", t: 2, o: 1, m: 2, p: 3 },
        { id: "F", precedentes: "E,C", t: 9.67, o: 6, m: 8, p: 20 },
        { id: "G", precedentes: "E,C", t: 3, o: 2, m: 3, p: 4 },
        { id: "H", precedentes: "F", t: 2, o: 2, m: 2, p: 2 },
        { id: "I", precedentes: "F", t: 6, o: 6, m: 6, p: 6 },
        { id: "J", precedentes: "D,G,H", t: 6.67, o: 4, m: 6, p: 12 },
        { id: "K", precedentes: "I,J", t: 2.17, o: 2, m: 2, p: 3 },
      ],
    },
    bennett_tanque: {
      titulo: "Tarea Bennett: Diseño de Tanque (8 tareas)",
      modo: "cpm",
      actividades: [
        { id: "1", precedentes: "", t: 10, o: 10, m: 10, p: 10 },
        { id: "2", precedentes: "1", t: 25, o: 25, m: 25, p: 25 },
        { id: "3", precedentes: "1", t: 8, o: 8, m: 8, p: 8 },
        { id: "4", precedentes: "3", t: 10, o: 10, m: 10, p: 10 },
        { id: "5", precedentes: "4", t: 4, o: 4, m: 4, p: 4 },
        { id: "6", precedentes: "3", t: 3, o: 3, m: 3, p: 3 },
        { id: "7", precedentes: "2,5,6", t: 15, o: 15, m: 15, p: 15 },
        { id: "8", precedentes: "7", t: 4, o: 4, m: 4, p: 4 },
      ],
    },
  },
  grafico: {
    pantalones_chaquetas: {
      titulo: "Pantalones y Chaquetas (Pág. 200)",
      tipo: "max",
      c1: 50,
      c2: 40,
      entero: false,
      restricciones: [
        { a1: 2, a2: 3, op: "<=", b: 1500 },
        { a1: 2, a2: 1, op: "<=", b: 1000 },
      ],
    },
    pasteleria: {
      titulo: "Pastelería Tartas A y B (Pág. 202)",
      tipo: "max",
      c1: 24,
      c2: 30,
      entero: false,
      restricciones: [
        { a1: 1, a2: 1.5, op: "<=", b: 300 },
        { a1: 1.5, a2: 1, op: "<=", b: 300 },
      ],
    },
    puente_aereo: {
      titulo: "Puente Aéreo Minimización (Pág. 203)",
      tipo: "min",
      c1: 4000,
      c2: 1000,
      entero: false,
      restricciones: [
        { a1: 200, a2: 100, op: ">=", b: 1600 },
        { a1: 6, a2: 15, op: ">=", b: 96 },
        { a1: 1, a2: 0, op: "<=", b: 11 },
        { a1: 0, a2: 1, op: "<=", b: 8 },
      ],
    },
    boxcar: {
      titulo: "Boxcar Restaurants (PL Entera, Pág. 162)",
      tipo: "max",
      c1: 1200,
      c2: 2000,
      entero: true,
      restricciones: [
        { a1: 2, a2: 6, op: "<=", b: 27 },
        { a1: 3, a2: 1, op: "<=", b: 19 },
        { a1: 0, a2: 1, op: ">=", b: 2 },
      ],
    },
  },
  simplex: {
    simplex_max_3x1_2x2: {
      titulo: "Simplex Max: 3X₁ + 2X₂ (Pág. 114)",
      tipo: "max",
      c: [3, 2],
      restricciones: [
        { a: [2, 5], op: "<=", b: 35 },
        { a: [3, -2], op: "<=", b: 18 },
        { a: [2, 4], op: "<=", b: 26 },
      ],
    },
    gutchi_company: {
      titulo: "Gutchi Company 3 Vars (Pág. 134)",
      tipo: "max",
      c: [24, 22, 45],
      restricciones: [
        { a: [2, 1, 3], op: "<=", b: 42 },
        { a: [2, 1, 2], op: "<=", b: 40 },
        { a: [1, 0.5, 1], op: "<=", b: 45 },
      ],
    },
    gran_m_dieta_pablo: {
      titulo: "Gran M: Dieta de Pablo (Pág. 107)",
      tipo: "min",
      c: [4, 2],
      restricciones: [
        { a: [5, 15], op: ">=", b: 50 },
        { a: [20, 5], op: ">=", b: 40 },
        { a: [15, 2], op: "<=", b: 60 },
      ],
    },
    dos_fases_1: {
      titulo: "Min 160X₁ + 120X₂ + 280X₃ (Pág. 143)",
      tipo: "min",
      c: [160, 120, 280],
      restricciones: [
        { a: [2, 1, 4], op: ">=", b: 1 },
        { a: [2, 2, 2], op: ">=", b: 1.5 },
      ],
    },
    no_acotada: {
      titulo: "Solución No Acotada (Pág. 132)",
      tipo: "max",
      c: [2, 3],
      restricciones: [
        { a: [-1, 1], op: "<=", b: 2 },
        { a: [0, 1], op: "<=", b: 5 },
      ],
    },
  },
  transporte: {
    fabricas_3x5: {
      titulo: "3 Fábricas × 5 Distribuidores (Pág. 51)",
      ofertas: [40, 60, 70],
      demandas: [30, 40, 50, 40, 60],
      costos: [
        [20, 19, 14, 21, 16],
        [15, 20, 13, 19, 16],
        [18, 15, 18, 20, 9999],
      ],
    },
    energetica_col: {
      titulo: "Empresa Energética Colombiana (Pág. 165)",
      ofertas: [80, 30, 60, 45],
      demandas: [70, 40, 70, 35],
      costos: [
        [5, 2, 7, 3],
        [3, 6, 6, 1],
        [6, 1, 2, 4],
        [4, 3, 6, 6],
      ],
    },
  },
  hungaro: {
    maquinas_4x4: {
      titulo: "4 Tareas × 4 Máquinas (Pág. 187)",
      isMax: false,
      matriz: [
        [49, 86, 54, 70],
        [45, 79, 66, 81],
        [46, 58, 78, 88],
        [44, 38, 66, 69],
      ],
    },
    mecanicos_3x3: {
      titulo: "3 Mecánicos × 3 Tareas (Pág. 192)",
      isMax: false,
      matriz: [
        [15, 10, 9],
        [9, 15, 10],
        [10, 12, 8],
      ],
    },
    joshop_4x4: {
      titulo: "JoShop 4 Trabajadores (Pág. 193)",
      isMax: false,
      matriz: [
        [50, 50, 999, 20],
        [70, 40, 20, 30],
        [90, 30, 50, 999],
        [70, 20, 60, 70],
      ],
    },
  },
  redes: {
    rentcar: {
      titulo: "RentCar — Ruta Más Corta (Págs. 217–218)",
      algoritmo: "ruta_corta",
      origen: "1",
      destino: "5",
      nodos: [
        { id: "1", x: 70, y: 150, label: "Año 1" },
        { id: "2", x: 200, y: 150, label: "Año 2" },
        { id: "3", x: 330, y: 150, label: "Año 3" },
        { id: "4", x: 460, y: 150, label: "Año 4" },
        { id: "5", x: 590, y: 150, label: "Año 5" },
      ],
      arcos: [
        { u: "1", v: "2", w: 4000 },
        { u: "1", v: "3", w: 5400 },
        { u: "1", v: "4", w: 9800 },
        { u: "2", v: "3", w: 4300 },
        { u: "2", v: "4", w: 6200 },
        { u: "2", v: "5", w: 8700 },
        { u: "3", v: "4", w: 4800 },
        { u: "3", v: "5", w: 7100 },
        { u: "4", v: "5", w: 4900 },
      ],
    },
    roxie_lamothe: {
      titulo: "Roxie LaMothe — Árbol Expansión Mínima (Pág. 216)",
      algoritmo: "arbol_minimo",
      origen: "1",
      destino: "8",
      nodos: [
        { id: "1", x: 60, y: 150, label: "Establo 1" },
        { id: "2", x: 180, y: 65, label: "Establo 2" },
        { id: "3", x: 180, y: 150, label: "Establo 3" },
        { id: "4", x: 180, y: 245, label: "Establo 4" },
        { id: "5", x: 340, y: 55, label: "Granero 5" },
        { id: "6", x: 340, y: 150, label: "Granero 6" },
        { id: "7", x: 340, y: 245, label: "Granero 7" },
        { id: "8", x: 510, y: 150, label: "Bomba 8" },
      ],
      arcos: [
        { u: "1", v: "2", w: 10 },
        { u: "1", v: "3", w: 8 },
        { u: "1", v: "4", w: 12 },
        { u: "2", v: "5", w: 12 },
        { u: "2", v: "6", w: 18 },
        { u: "3", v: "6", w: 15 },
        { u: "4", v: "6", w: 12 },
        { u: "4", v: "7", w: 8 },
        { u: "5", v: "6", w: 10 },
        { u: "5", v: "8", w: 13 },
        { u: "6", v: "7", w: 10 },
        { u: "6", v: "8", w: 9 },
        { u: "7", v: "8", w: 14 },
      ],
    },
    petrochem: {
      titulo: "PetroChem — Flujo Máximo (Pág. 216–217)",
      algoritmo: "flujo_maximo",
      origen: "1",
      destino: "7",
      nodos: [
        { id: "1", x: 60, y: 150, label: "Entrada 1" },
        { id: "2", x: 190, y: 70, label: "Unidad 2" },
        { id: "3", x: 190, y: 230, label: "Unidad 3" },
        { id: "4", x: 340, y: 50, label: "Torre 4" },
        { id: "5", x: 340, y: 150, label: "Mezcla 5" },
        { id: "6", x: 340, y: 250, label: "Tanque 6" },
        { id: "7", x: 520, y: 150, label: "Salida 7" },
      ],
      arcos: [
        { u: "1", v: "2", w: 4 },
        { u: "1", v: "5", w: 5 },
        { u: "1", v: "3", w: 8 },
        { u: "2", v: "4", w: 3 },
        { u: "2", v: "5", w: 1 },
        { u: "3", v: "5", w: 2 },
        { u: "3", v: "6", w: 1 },
        { u: "4", v: "7", w: 2 },
        { u: "5", v: "4", w: 4 },
        { u: "5", v: "7", w: 5 },
        { u: "5", v: "6", w: 4 },
        { u: "6", v: "7", w: 6 },
      ],
    },
  },
  inventario: {
    veinteluces: {
      titulo: "Veinteluces EOQ Clásico (Pág. 23)",
      modo: "eoq",
      D: 1200,
      S: 20,
      H: 0.3,
      C: 10,
      diasAnio: 240,
      L: 5,
      p: 20,
      sigma: 0,
      nivelServicio: 0.93,
      iPct: 10,
      tramos: [
        { min: 1, max: 199, precio: 4000 },
        { min: 200, max: 299, precio: 3500 },
        { min: 300, max: 99999, precio: 3200 },
      ],
    },
    descuentos_6000: {
      titulo: "EOQ con Descuentos por Cantidad (Pág. 21–22)",
      modo: "descuentos",
      D: 6000,
      S: 750,
      H: 400,
      C: 4000,
      diasAnio: 240,
      L: 5,
      p: 20,
      sigma: 0,
      nivelServicio: 0.93,
      iPct: 10,
      tramos: [
        { min: 1, max: 199, precio: 4000 },
        { min: 200, max: 299, precio: 3500 },
        { min: 300, max: 99999, precio: 3200 },
      ],
    },
    fitness_yep_poq: {
      titulo: "FitnessYEP Pesa 20kg POQ (Pág. 26)",
      modo: "poq",
      D: 2000,
      S: 20,
      H: 4.2,
      C: 35,
      diasAnio: 240,
      L: 3,
      p: 12,
      sigma: 0,
      nivelServicio: 0.9,
      iPct: 12,
      tramos: [{ min: 1, max: 99999, precio: 35 }],
    },
    probabilistico_93: {
      titulo: "Demanda Normal Nivel 93% (Pág. 158)",
      modo: "prob",
      D: 875,
      S: 120,
      H: 45,
      C: 250,
      diasAnio: 365,
      L: 13,
      p: 20,
      sigma: 65,
      nivelServicio: 0.93,
      iPct: 18,
      tramos: [{ min: 1, max: 99999, precio: 250 }],
    },
  },
  decisiones: {
    voceador_periodicos: {
      titulo: "Voceador de Periódicos (Pág. 225)",
      alternativas: ["Comprar 6", "Comprar 7", "Comprar 8", "Comprar 9", "Comprar 10"],
      estados: ["D=6", "D=7", "D=8", "D=9", "D=10"],
      probs: [0.2, 0.2, 0.2, 0.2, 0.2],
      pagos: [
        [30, 30, 30, 30, 30],
        [10, 35, 35, 35, 35],
        [-10, 15, 40, 40, 40],
        [-30, -5, 20, 45, 45],
        [-50, -25, 0, 25, 50],
      ],
      alpha: 0.8,
    },
    gasolinera: {
      titulo: "Estación de Servicio (Pág. 228)",
      alternativas: ["Pequeña", "Mediana", "Grande", "Muy grande"],
      estados: ["Mercado Bueno", "Mercado Regular", "Mercado Malo"],
      probs: [0.333, 0.333, 0.334],
      pagos: [
        [50, 20, -10],
        [30, 30, -20],
        [100, 30, -40],
        [300, 25, -160],
      ],
      alpha: 0.8,
    },
    pares_proveedores: {
      titulo: "Matriz Tipo-L: Contratación Proveedores (Pág. 230–231)",
      opciones: [
        { id: "A", nombre: "Rendimiento proveedor" },
        { id: "B", nombre: "Capacidad técnica" },
        { id: "C", nombre: "Estado financiero" },
        { id: "D", nombre: "Sistema de calidad" },
        { id: "E", nombre: "Localización geográfica" },
        { id: "F", nombre: "Reputación" },
        { id: "G", nombre: "Precio y coste" },
      ],
      pares: {
        "0-1": "A/2", "0-2": "A/1", "0-3": "A/3", "0-4": "A/2", "0-5": "A/2", "0-6": "A/2",
        "1-2": "C/2", "1-3": "B/1", "1-4": "E/1", "1-5": "F/2", "1-6": "B/1",
        "2-3": "C/3", "2-4": "C/1", "2-5": "0",   "2-6": "C/1",
        "3-4": "E/2", "3-5": "F/3", "3-6": "G/2",
        "4-5": "E/1", "4-6": "G/1",
        "5-6": "F/1",
      },
    },
  },
};

// ==========================================
// 1. PERT / CPM SOLVER (con pasos detallados)
// ==========================================
export function solvePertCpm(activities, mode = "cpm") {
  const nodes = new Map();
  for (const act of activities) {
    const id = String(act.id).trim();
    if (!id) continue;
    const dur =
      mode === "pert"
        ? Number(((Number(act.o) + 4 * Number(act.m) + Number(act.p)) / 6).toFixed(2))
        : Number(act.t);
    const preds = String(act.precedentes || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    nodes.set(id, {
      id,
      preds,
      succs: [],
      t: dur,
      o: Number(act.o),
      m: Number(act.m),
      p: Number(act.p),
      ip: 0,
      tp: 0,
      il: 0,
      tl: 0,
      h: 0,
      critica: false,
    });
  }

  for (const n of nodes.values()) {
    for (const p of n.preds) {
      if (nodes.has(p)) nodes.get(p).succs.push(n.id);
    }
  }

  const inDeg = new Map();
  for (const [id, n] of nodes) inDeg.set(id, n.preds.filter((p) => nodes.has(p)).length);
  const queue = [];
  for (const [id, d] of inDeg) if (d === 0) queue.push(id);

  const order = [];
  while (queue.length) {
    const cur = queue.shift();
    order.push(cur);
    for (const s of nodes.get(cur).succs) {
      inDeg.set(s, inDeg.get(s) - 1);
      if (inDeg.get(s) === 0) queue.push(s);
    }
  }

  if (order.length !== nodes.size) {
    throw new Error("Existe un ciclo o dependencia inválida en las actividades.");
  }

  const pasosExplicados = [];
  for (const id of order) {
    const n = nodes.get(id);
    const validPreds = n.preds.filter((p) => nodes.has(p));
    n.ip = validPreds.length ? Math.max(...validPreds.map((p) => nodes.get(p).tp)) : 0;
    n.tp = Number((n.ip + n.t).toFixed(2));
    pasosExplicados.push({
      fase: "Recorrido hacia adelante",
      actividad: id,
      detalle: validPreds.length
        ? `IP_${id} = max(${validPreds.map((p) => `TP_${p}=${nodes.get(p).tp}`).join(", ")}) = ${n.ip}; TP_${id} = ${n.ip} + ${n.t} = ${n.tp}`
        : `Sin precedentes ⇒ IP_${id} = 0; TP_${id} = 0 + ${n.t} = ${n.tp}`,
    });
  }

  const duracionTotal = Math.max(0, ...[...nodes.values()].map((n) => n.tp));

  for (let i = order.length - 1; i >= 0; i--) {
    const n = nodes.get(order[i]);
    n.tl = n.succs.length ? Math.min(...n.succs.map((s) => nodes.get(s).il)) : duracionTotal;
    n.il = Number((n.tl - n.t).toFixed(2));
    n.h = Number((n.il - n.ip).toFixed(2));
    n.critica = Math.abs(n.h) < 0.02;
    pasosExplicados.push({
      fase: "Recorrido hacia atrás",
      actividad: n.id,
      detalle: n.succs.length
        ? `TL_${n.id} = min(${n.succs.map((s) => `IL_${s}=${nodes.get(s).il}`).join(", ")}) = ${n.tl}; IL_${n.id} = ${n.tl} − ${n.t} = ${n.il}; Holgura H = ${n.il} − ${n.ip} = ${n.h}`
        : `Nodo final ⇒ TL_${n.id} = ${n.tl}; IL_${n.id} = ${n.tl} − ${n.t} = ${n.il}; Holgura H = ${n.h}`,
    });
  }

  const tabla = order.map((id) => nodes.get(id));
  const rutaCritica = tabla.filter((n) => n.critica).map((n) => n.id);
  return { tabla, duracionTotal, rutaCritica, pasosExplicados };
}

// ==========================================
// 2. MÉTODO GRÁFICO 2D + ENTERA + SIMPLEX
// ==========================================
export function solveGraphicalLP(tipo, c1, c2, restricciones, integerMode = false) {
  const lines = [
    { a1: 1, a2: 0, b: 0 },
    { a1: 0, a2: 1, b: 0 },
    ...restricciones.map((r) => ({ a1: Number(r.a1), a2: Number(r.a2), b: Number(r.b) })),
  ];

  const isFeasible = (x, y) => {
    if (x < -1e-6 || y < -1e-6) return false;
    for (const r of restricciones) {
      const val = r.a1 * x + r.a2 * y;
      if (r.op === "<=" && val > r.b + 1e-6) return false;
      if (r.op === ">=" && val < r.b - 1e-6) return false;
      if (r.op === "=" && Math.abs(val - r.b) > 1e-6) return false;
    }
    return true;
  };

  const candidates = [];
  for (let i = 0; i < lines.length; i++) {
    for (let j = i + 1; j < lines.length; j++) {
      const L1 = lines[i], L2 = lines[j];
      const det = L1.a1 * L2.a2 - L2.a1 * L1.a2;
      if (Math.abs(det) < 1e-9) continue;
      const x = (L1.b * L2.a2 - L2.b * L1.a2) / det;
      const y = (L1.a1 * L2.b - L2.a1 * L1.b) / det;
      if (isFeasible(x, y)) {
        const cx = Math.abs(x) < 1e-6 ? 0 : Number(x.toFixed(4));
        const cy = Math.abs(y) < 1e-6 ? 0 : Number(y.toFixed(4));
        if (!candidates.some((p) => Math.hypot(p.x - cx, p.y - cy) < 1e-4)) {
          candidates.push({ x: cx, y: cy, z: Number((c1 * cx + c2 * cy).toFixed(4)) });
        }
      }
    }
  }

  if (!candidates.length) {
    return { factible: false, vertices: [], optimo: null, puntosEnteros: [], optimoEntero: null };
  }

  const mx = candidates.reduce((s, p) => s + p.x, 0) / candidates.length;
  const my = candidates.reduce((s, p) => s + p.y, 0) / candidates.length;
  candidates.sort((a, b) => Math.atan2(a.y - my, a.x - mx) - Math.atan2(b.y - my, b.x - mx));

  let optimo = candidates[0];
  for (const v of candidates) {
    if (tipo === "max" ? v.z > optimo.z : v.z < optimo.z) optimo = v;
  }

  const puntosEnteros = [];
  let optimoEntero = null;
  if (integerMode) {
    const maxIntX = Math.min(40, Math.ceil(Math.max(...candidates.map((v) => v.x))));
    const maxIntY = Math.min(40, Math.ceil(Math.max(...candidates.map((v) => v.y))));
    for (let xi = 0; xi <= maxIntX; xi++) {
      for (let yi = 0; yi <= maxIntY; yi++) {
        if (isFeasible(xi, yi)) {
          const z = Number((c1 * xi + c2 * yi).toFixed(4));
          const pt = { x: xi, y: yi, z };
          puntosEnteros.push(pt);
          if (!optimoEntero || (tipo === "max" ? z > optimoEntero.z : z < optimoEntero.z)) {
            optimoEntero = pt;
          }
        }
      }
    }
  }

  return {
    factible: true,
    tipo,
    c1,
    c2,
    vertices: candidates,
    optimo,
    restricciones,
    integerMode,
    puntosEnteros,
    optimoEntero,
  };
}

export function solveSimplex(tipo, cOrig, restricciones) {
  const nVars = cOrig.length;
  const BIG_M = 1e5;
  const colNames = [];
  for (let i = 0; i < nVars; i++) colNames.push(`X${i + 1}`);

  const normRes = restricciones.map((r) => {
    let a = [...r.a];
    let op = r.op;
    let b = Number(r.b);
    if (b < 0) {
      a = a.map((v) => -v);
      b = -b;
      if (op === "<=") op = ">=";
      else if (op === ">=") op = "<=";
    }
    return { a, op, b };
  });

  const slackCols = [];
  const artCols = [];
  normRes.forEach((r, idx) => {
    if (r.op === "<=") slackCols.push({ row: idx, sign: 1, name: `S${slackCols.length + 1}` });
    else if (r.op === ">=") {
      slackCols.push({ row: idx, sign: -1, name: `S${slackCols.length + 1}` });
      artCols.push({ row: idx, name: `R${artCols.length + 1}` });
    } else artCols.push({ row: idx, name: `R${artCols.length + 1}` });
  });

  slackCols.forEach((s) => colNames.push(s.name));
  artCols.forEach((a) => colNames.push(a.name));
  const totalCols = colNames.length;

  const signObj = tipo === "max" ? 1 : -1;
  const Cj = new Array(totalCols).fill(0);
  for (let i = 0; i < nVars; i++) Cj[i] = signObj * cOrig[i];
  for (let k = nVars + slackCols.length; k < totalCols; k++) Cj[k] = -BIG_M;

  const rows = [];
  const basis = [];
  const Cb = [];

  normRes.forEach((r, rIdx) => {
    const row = new Array(totalCols + 1).fill(0);
    for (let j = 0; j < nVars; j++) row[j] = r.a[j];
    const sIdx = slackCols.findIndex((s) => s.row === rIdx);
    if (sIdx >= 0) row[nVars + sIdx] = slackCols[sIdx].sign;
    const aIdx = artCols.findIndex((a) => a.row === rIdx);
    if (aIdx >= 0) {
      const colIdx = nVars + slackCols.length + aIdx;
      row[colIdx] = 1;
      basis.push(colIdx);
      Cb.push(Cj[colIdx]);
    } else if (sIdx >= 0 && slackCols[sIdx].sign === 1) {
      const colIdx = nVars + sIdx;
      basis.push(colIdx);
      Cb.push(0);
    }
    row[totalCols] = r.b;
    rows.push(row);
  });

  const computeZRow = () => {
    const zRow = new Array(totalCols + 1).fill(0);
    for (let j = 0; j <= totalCols; j++) {
      let sum = 0;
      for (let i = 0; i < rows.length; i++) sum += Cb[i] * rows[i][j];
      zRow[j] = j < totalCols ? sum - Cj[j] : sum;
    }
    return zRow;
  };

  const iteraciones = [];
  let status = "optimo";

  for (let iter = 0; iter < 18; iter++) {
    const zRow = computeZRow();
    const tablaSnap = {
      numero: iter + 1,
      colNames,
      basisNames: basis.map((b) => colNames[b]),
      rows: rows.map((r) => [...r]),
      zRow: [...zRow],
      zActual: Number((signObj * zRow[totalCols]).toFixed(4)),
      enterCol: -1,
      leaveRow: -1,
      razones: rows.map(() => "—"),
    };
    iteraciones.push(tablaSnap);

    let enterCol = -1;
    let minVal = -1e-7;
    for (let j = 0; j < totalCols; j++) {
      if (zRow[j] < minVal) {
        minVal = zRow[j];
        enterCol = j;
      }
    }
    if (enterCol === -1) break;

    let leaveRow = -1;
    let minRatio = Infinity;
    for (let i = 0; i < rows.length; i++) {
      const a = rows[i][enterCol];
      if (a > 1e-8) {
        const ratio = rows[i][totalCols] / a;
        tablaSnap.razones[i] = Number(ratio.toFixed(3));
        if (ratio < minRatio - 1e-9) {
          minRatio = ratio;
          leaveRow = i;
        }
      } else {
        tablaSnap.razones[i] = "N/A (≤0)";
      }
    }

    tablaSnap.enterCol = enterCol;
    tablaSnap.entra = colNames[enterCol];

    if (leaveRow === -1) {
      status = "no_acotada";
      break;
    }

    tablaSnap.leaveRow = leaveRow;
    tablaSnap.sale = colNames[basis[leaveRow]];
    tablaSnap.pivote = Number(rows[leaveRow][enterCol].toFixed(3));

    const pivot = rows[leaveRow][enterCol];
    for (let j = 0; j <= totalCols; j++) rows[leaveRow][j] /= pivot;
    for (let i = 0; i < rows.length; i++) {
      if (i === leaveRow) continue;
      const factor = rows[i][enterCol];
      if (Math.abs(factor) < 1e-12) continue;
      for (let j = 0; j <= totalCols; j++) rows[i][j] -= factor * rows[leaveRow][j];
    }
    basis[leaveRow] = enterCol;
    Cb[leaveRow] = Cj[enterCol];
  }

  const sol = {};
  colNames.forEach((name) => (sol[name] = 0));
  basis.forEach((bIdx, rIdx) => {
    sol[colNames[bIdx]] = Number(rows[rIdx][totalCols].toFixed(4));
  });
  for (const a of artCols) {
    if (sol[a.name] > 1e-4) status = "infactible";
  }

  const lastZ = iteraciones[iteraciones.length - 1]?.zActual ?? 0;
  return { status, zOptimo: lastZ, solucion: sol, iteraciones };
}

// ==========================================
// 3. TRANSPORTE (NW / LCM / VOGEL + MODI) & HÚNGARO
// ==========================================
export function solveTransport(ofertasIn, demandasIn, costosIn, metodoInicial = "vogel") {
  let ofertas = [...ofertasIn.map(Number)];
  let demandas = [...demandasIn.map(Number)];
  let costos = costosIn.map((r) => [...r.map(Number)]);

  const sumO = ofertas.reduce((a, b) => a + b, 0);
  const sumD = demandas.reduce((a, b) => a + b, 0);
  let ficticio = null;

  if (sumO < sumD) {
    ofertas.push(sumD - sumO);
    costos.push(new Array(demandas.length).fill(0));
    ficticio = `Origen Ficticio (+${sumD - sumO})`;
  } else if (sumD < sumO) {
    demandas.push(sumO - sumD);
    costos.forEach((r) => r.push(0));
    ficticio = `Destino Ficticio (+${sumO - sumD})`;
  }

  const m = ofertas.length;
  const n = demandas.length;
  const alloc = Array.from({ length: m }, () => new Array(n).fill(null));
  const remO = [...ofertas];
  const remD = [...demandas];
  const rowDone = new Array(m).fill(false);
  const colDone = new Array(n).fill(false);

  const assignCell = (i, j) => {
    const qty = Math.min(remO[i], remD[j]);
    alloc[i][j] = qty;
    remO[i] -= qty;
    remD[j] -= qty;
    const activeRows = rowDone.filter((x) => !x).length;
    const activeCols = colDone.filter((x) => !x).length;

    if (remO[i] === 0 && remD[j] === 0) {
      if (activeRows > 1 || activeCols > 1) {
        if (activeRows > 1) rowDone[i] = true;
        else colDone[j] = true;
      } else {
        rowDone[i] = true;
        colDone[j] = true;
      }
    } else if (remO[i] === 0) rowDone[i] = true;
    else colDone[j] = true;
  };

  if (metodoInicial === "noroeste") {
    let i = 0, j = 0;
    while (i < m && j < n) {
      assignCell(i, j);
      if (rowDone[i]) i++;
      if (colDone[j]) j++;
    }
  } else if (metodoInicial === "costo_minimo") {
    while (rowDone.some((d) => !d) && colDone.some((d) => !d)) {
      let bestI = -1, bestJ = -1, bestC = Infinity;
      for (let i = 0; i < m; i++) {
        if (rowDone[i]) continue;
        for (let j = 0; j < n; j++) {
          if (!colDone[j] && costos[i][j] < bestC) {
            bestC = costos[i][j]; bestI = i; bestJ = j;
          }
        }
      }
      if (bestI === -1) break;
      assignCell(bestI, bestJ);
    }
  } else {
    while (rowDone.some((d) => !d) && colDone.some((d) => !d)) {
      let bestType = null, bestIdx = -1, maxPen = -1;
      for (let i = 0; i < m; i++) {
        if (rowDone[i]) continue;
        const vals = [];
        for (let j = 0; j < n; j++) if (!colDone[j]) vals.push(costos[i][j]);
        vals.sort((a, b) => a - b);
        const pen = vals.length >= 2 ? vals[1] - vals[0] : (vals[0] ?? 0);
        if (pen > maxPen) { maxPen = pen; bestType = "row"; bestIdx = i; }
      }
      for (let j = 0; j < n; j++) {
        if (colDone[j]) continue;
        const vals = [];
        for (let i = 0; i < m; i++) if (!rowDone[i]) vals.push(costos[i][j]);
        vals.sort((a, b) => a - b);
        const pen = vals.length >= 2 ? vals[1] - vals[0] : (vals[0] ?? 0);
        if (pen > maxPen) { maxPen = pen; bestType = "col"; bestIdx = j; }
      }
      let ti = -1, tj = -1, minC = Infinity;
      if (bestType === "row") {
        ti = bestIdx;
        for (let j = 0; j < n; j++) if (!colDone[j] && costos[ti][j] < minC) { minC = costos[ti][j]; tj = j; }
      } else {
        tj = bestIdx;
        for (let i = 0; i < m; i++) if (!rowDone[i] && costos[i][tj] < minC) { minC = costos[i][tj]; ti = i; }
      }
      if (ti === -1 || tj === -1) break;
      assignCell(ti, tj);
    }
  }

  let basicsCount = 0;
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (alloc[i][j] !== null) basicsCount++;
  const needed = m + n - 1;
  while (basicsCount < needed) {
    let placed = false;
    for (let i = 0; i < m && !placed; i++) {
      for (let j = 0; j < n && !placed; j++) {
        if (alloc[i][j] === null) {
          alloc[i][j] = 0;
          if (!findCycle(alloc, i, j)) { basicsCount++; placed = true; }
          else alloc[i][j] = null;
        }
      }
    }
    if (!placed) break;
  }

  const calcZ = (mat) => {
    let z = 0;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (mat[i][j] !== null) z += mat[i][j] * costos[i][j];
    return z;
  };

  const zInicial = calcZ(alloc);
  const pasosModi = [];

  for (let step = 0; step < 15; step++) {
    const u = new Array(m).fill(null);
    const v = new Array(n).fill(null);
    u[0] = 0;
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
          if (alloc[i][j] === null) continue;
          if (u[i] !== null && v[j] === null) { v[j] = costos[i][j] - u[i]; changed = true; }
          else if (v[j] !== null && u[i] === null) { u[i] = costos[i][j] - v[j]; changed = true; }
        }
      }
    }
    for (let i = 0; i < m; i++) if (u[i] === null) u[i] = 0;
    for (let j = 0; j < n; j++) if (v[j] === null) v[j] = 0;

    let enterI = -1, enterJ = -1, minDelta = -1e-6;
    const deltas = Array.from({ length: m }, () => new Array(n).fill(null));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        if (alloc[i][j] === null) {
          const d = costos[i][j] - u[i] - v[j];
          deltas[i][j] = d;
          if (d < minDelta) { minDelta = d; enterI = i; enterJ = j; }
        }
      }
    }

    const cycle = enterI >= 0 ? findCycle(alloc, enterI, enterJ) : null;
    pasosModi.push({
      iteracion: step + 1,
      u: [...u],
      v: [...v],
      deltas,
      z: calcZ(alloc),
      alloc: alloc.map((r) => [...r]),
      entra: enterI >= 0 ? `X${enterI + 1}${enterJ + 1}` : null,
      minDelta: enterI >= 0 ? minDelta : 0,
      circuito: cycle,
    });

    if (enterI === -1 || !cycle) break;

    let theta = Infinity, leaveIdx = -1;
    for (let k = 1; k < cycle.length; k += 2) {
      const [ci, cj] = cycle[k];
      if (alloc[ci][cj] < theta) { theta = alloc[ci][cj]; leaveIdx = k; }
    }
    alloc[enterI][enterJ] = 0;
    for (let k = 0; k < cycle.length; k++) {
      const [ci, cj] = cycle[k];
      alloc[ci][cj] += k % 2 === 0 ? theta : -theta;
    }
    const [li, lj] = cycle[leaveIdx];
    alloc[li][lj] = null;
  }

  return { ficticio, ofertas, demandas, costos, zInicial, zOptimo: calcZ(alloc), allocOptima: alloc, pasosModi };
}

function findCycle(alloc, startI, startJ) {
  const m = alloc.length, n = alloc[0].length;
  const path = [[startI, startJ]];
  const dfs = (ci, cj, horiz) => {
    if (horiz) {
      for (let j = 0; j < n; j++) {
        if (j === cj) continue;
        if (j === startJ && ci === startI && path.length >= 4) return true;
        if (alloc[ci][j] !== null) {
          if (path.some(([pi, pj]) => pi === ci && pj === j)) continue;
          path.push([ci, j]);
          if (ci !== startI && j === startJ && path.length >= 4) return true;
          if (dfs(ci, j, false)) return true;
          path.pop();
        }
      }
    } else {
      for (let i = 0; i < m; i++) {
        if (i === ci) continue;
        if (i === startI && cj === startJ && path.length >= 4) return true;
        if (alloc[i][cj] !== null) {
          if (path.some(([pi, pj]) => pi === i && pj === cj)) continue;
          path.push([i, cj]);
          if (dfs(i, cj, true)) return true;
          path.pop();
        }
      }
    }
    return false;
  };
  return dfs(startI, startJ, true) ? path : null;
}

export function solveHungarian(matrixIn, isMax = false) {
  const n = matrixIn.length;
  const orig = matrixIn.map((r) => [...r.map(Number)]);
  let work = orig.map((r) => [...r]);
  if (isMax) {
    const maxVal = Math.max(...work.flat());
    work = work.map((r) => r.map((v) => maxVal - v));
  }
  for (let i = 0; i < n; i++) {
    const minR = Math.min(...work[i]);
    work[i] = work[i].map((v) => v - minR);
  }
  const trasRestaFila = work.map((r) => [...r]);

  for (let j = 0; j < n; j++) {
    const minC = Math.min(...work.map((r) => r[j]));
    for (let i = 0; i < n; i++) work[i][j] -= minC;
  }
  const trasRestaCol = work.map((r) => [...r]);

  const historialAjustes = [];
  let assignment = null;
  let ajustes = 0;
  while (ajustes < 20) {
    assignment = findMaxBipartiteZeroMatch(work);
    if (assignment.length === n) break;
    const { rowCov, colCov } = minZeroCover(work, assignment);
    let minUncov = Infinity;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (!rowCov[i] && !colCov[j] && work[i][j] < minUncov) minUncov = work[i][j];

    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        if (!rowCov[i] && !colCov[j]) work[i][j] -= minUncov;
        else if (rowCov[i] && colCov[j]) work[i][j] += minUncov;
      }
    ajustes++;
    historialAjustes.push({ paso: ajustes, minNoTachado: minUncov, matriz: work.map((r) => [...r]) });
  }

  const total = assignment.reduce((s, [i, j]) => s + orig[i][j], 0);
  return {
    orig,
    trasRestaFila,
    trasRestaCol,
    historialAjustes,
    matrizFinal: work,
    ajustes,
    asignaciones: assignment.map(([i, j]) => ({ fila: i + 1, col: j + 1, costo: orig[i][j] })),
    total,
  };
}

function findMaxBipartiteZeroMatch(mat) {
  const n = mat.length;
  const matchR = new Array(n).fill(-1);
  const bpm = (u, seen) => {
    for (let v = 0; v < n; v++) {
      if (mat[u][v] === 0 && !seen[v]) {
        seen[v] = true;
        if (matchR[v] < 0 || bpm(matchR[v], seen)) { matchR[v] = u; return true; }
      }
    }
    return false;
  };
  for (let u = 0; u < n; u++) bpm(u, new Array(n).fill(false));
  const res = [];
  for (let v = 0; v < n; v++) if (matchR[v] !== -1) res.push([matchR[v], v]);
  return res.sort((a, b) => a[0] - b[0]);
}

function minZeroCover(mat, assignment) {
  const n = mat.length;
  const assignedRow = new Set(assignment.map(([r]) => r));
  const matchRowOfCol = new Map(assignment.map(([r, c]) => [c, r]));
  const markRow = new Array(n).fill(false);
  const markCol = new Array(n).fill(false);
  for (let i = 0; i < n; i++) if (!assignedRow.has(i)) markRow[i] = true;
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < n; i++) {
      if (!markRow[i]) continue;
      for (let j = 0; j < n; j++) {
        if (mat[i][j] === 0 && !markCol[j]) {
          markCol[j] = true;
          changed = true;
          const r = matchRowOfCol.get(j);
          if (r !== undefined && !markRow[r]) markRow[r] = true;
        }
      }
    }
  }
  return { rowCov: markRow.map((m) => !m), colCov: markCol };
}

// ==========================================
// 4. MODELOS DE REDES (Módulo 7)
// ==========================================
export function solveNetworkProblem(data) {
  const { algoritmo, nodos, arcos, origen, destino } = data;

  if (algoritmo === "arbol_minimo") {
    const visited = new Set([origen || nodos[0].id]);
    const treeEdges = [];
    const pasos = [];
    while (visited.size < nodos.length) {
      let best = null;
      for (const e of arcos) {
        const uIn = visited.has(e.u), vIn = visited.has(e.v);
        if (uIn !== vIn) {
          if (!best || e.w < best.w) best = e;
        }
      }
      if (!best) break;
      const nuevo = visited.has(best.u) ? best.v : best.u;
      visited.add(nuevo);
      treeEdges.push(best);
      pasos.push(`Conectar arco (${best.u} — ${best.v}) con distancia ${best.w} → Nodos conectados: {${[...visited].join(", ")}}`);
    }
    const total = treeEdges.reduce((s, e) => s + e.w, 0);
    return { algoritmo, total, arcosActivos: treeEdges, rutaNodos: [...visited], pasos };
  }

  if (algoritmo === "ruta_corta") {
    const dist = new Map();
    const prev = new Map();
    const unvisited = new Set(nodos.map((n) => n.id));
    nodos.forEach((n) => dist.set(n.id, Infinity));
    dist.set(origen, 0);
    const pasos = [];

    while (unvisited.size) {
      let u = null;
      for (const id of unvisited) if (u === null || dist.get(id) < dist.get(u)) u = id;
      if (u === null || dist.get(u) === Infinity) break;
      unvisited.delete(u);
      for (const e of arcos) {
        if (e.u === u && unvisited.has(e.v)) {
          const alt = dist.get(u) + e.w;
          if (alt < dist.get(e.v)) {
            dist.set(e.v, alt);
            prev.set(e.v, u);
            pasos.push(`Desde nodo ${u} hacia ${e.v}: distancia acumulada actualizada a ${alt}`);
          }
        }
      }
    }

    const rutaNodos = [];
    let cur = destino;
    while (cur) {
      rutaNodos.unshift(cur);
      cur = prev.get(cur);
    }
    const arcosActivos = [];
    for (let i = 0; i < rutaNodos.length - 1; i++) {
      const e = arcos.find((a) => a.u === rutaNodos[i] && a.v === rutaNodos[i + 1]);
      if (e) arcosActivos.push(e);
    }
    return { algoritmo, total: dist.get(destino), rutaNodos, arcosActivos, pasos };
  }

  // Flujo máximo (Edmonds-Karp / Ford-Fulkerson)
  const cap = new Map();
  const key = (u, v) => `${u}->${v}`;
  nodos.forEach((a) => nodos.forEach((b) => cap.set(key(a.id, b.id), 0)));
  arcos.forEach((e) => cap.set(key(e.u, e.v), e.w));

  let maxFlow = 0;
  const pasos = [];
  while (true) {
    const parent = new Map();
    const q = [origen];
    parent.set(origen, null);
    while (q.length && !parent.has(destino)) {
      const u = q.shift();
      for (const n of nodos) {
        const v = n.id;
        if (!parent.has(v) && (cap.get(key(u, v)) || 0) > 0) {
          parent.set(v, u);
          q.push(v);
        }
      }
    }
    if (!parent.has(destino)) break;
    let bottleneck = Infinity;
    const path = [];
    for (let v = destino; v !== origen; v = parent.get(v)) {
      const u = parent.get(v);
      path.unshift(v);
      bottleneck = Math.min(bottleneck, cap.get(key(u, v)));
    }
    path.unshift(origen);
    for (let v = destino; v !== origen; v = parent.get(v)) {
      const u = parent.get(v);
      cap.set(key(u, v), cap.get(key(u, v)) - bottleneck);
      cap.set(key(v, u), cap.get(key(v, u)) + bottleneck);
    }
    maxFlow += bottleneck;
    pasos.push(`Trayectoria ${path.join(" → ")} con capacidad residual C = ${bottleneck} (Flujo acumulado = ${maxFlow})`);
  }

  const arcosActivos = arcos.map((e) => ({
    ...e,
    flujo: Math.max(0, e.w - (cap.get(key(e.u, e.v)) || 0)),
  }));
  return { algoritmo, total: maxFlow, arcosActivos, pasos };
}

// ==========================================
// 5. INVENTARIOS (EOQ, DESCUENTOS, POQ, PROBABILÍSTICO)
// ==========================================
export function solveInventory(params) {
  const D = Number(params.D);
  const S = Number(params.S);
  const H = Number(params.H);
  const C = Number(params.C);
  const diasAnio = Number(params.diasAnio || 240);
  const L = Number(params.L || 0);
  const p = Number(params.p || 20);
  const sigma = Number(params.sigma || 0);
  const nivel = Number(params.nivelServicio || 0.93);
  const d = D / diasAnio;

  const zTable = { "0.9": 1.2816, "0.93": 1.4758, "0.95": 1.6449, "0.99": 2.3263 };
  const z = zTable[String(nivel)] ?? 1.4758;

  if (params.modo === "descuentos") {
    const iRate = Number(params.iPct || 10) / 100;
    const tramosEval = (params.tramos || []).map((t, idx) => {
      const Hi = iRate * t.precio;
      const qCalc = Math.sqrt((2 * D * S) / Hi);
      let qAjustado = qCalc;
      let nota = "Dentro del rango";
      if (qCalc < t.min) { qAjustado = t.min; nota = `Ajustado al mínimo (${t.min})`; }
      else if (qCalc > t.max) { nota = `Supera máximo (${t.max})`; }
      const ct = t.precio * D + (D / qAjustado) * S + (qAjustado / 2) * Hi;
      return {
        tramo: idx + 1,
        rango: `[${t.min}, ${t.max >= 99999 ? "∞" : t.max}]`,
        precio: t.precio,
        H: Number(Hi.toFixed(2)),
        qCalc: Number(qCalc.toFixed(1)),
        qFinal: Number(qAjustado.toFixed(1)),
        nota,
        ct: Number(ct.toFixed(2)),
      };
    });
    const mejor = tramosEval.reduce((a, b) => (b.ct < a.ct ? b : a), tramosEval[0]);
    const Q = mejor.qFinal;
    return {
      Q,
      Imax: Q,
      N: Number((D / Q).toFixed(2)),
      T: Number((diasAnio / (D / Q)).toFixed(2)),
      tProd: 0,
      tSoloConsumo: Number((diasAnio / (D / Q)).toFixed(2)),
      R: Number((d * L).toFixed(2)),
      SS: 0,
      costoOrdenar: Number(((D / Q) * S).toFixed(2)),
      costoMantener: Number(((Q / 2) * mejor.H).toFixed(2)),
      costoInventarioTotal: Number((((D / Q) * S) + ((Q / 2) * mejor.H)).toFixed(2)),
      costoTotalConCompra: mejor.ct,
      d: Number(d.toFixed(2)),
      tramosEval,
      mejorTramo: mejor,
    };
  }

  if (params.modo === "poq") {
    const factor = Math.max(0.01, 1 - d / p);
    const Q = Math.sqrt((2 * D * S) / (H * factor));
    const Imax = Q * factor;
    const N = D / Q;
    const T = Q / d;
    const tProd = Q / p;
    const R = d * L;
    const costoOrdenar = (D / Q) * S;
    const costoMantener = (Imax / 2) * H;
    return {
      Q: Number(Q.toFixed(2)),
      Imax: Number(Imax.toFixed(2)),
      N: Number(N.toFixed(2)),
      T: Number(T.toFixed(2)),
      tProd: Number(tProd.toFixed(2)),
      tSoloConsumo: Number((T - tProd).toFixed(2)),
      R: Number(R.toFixed(2)),
      SS: 0,
      costoOrdenar: Number(costoOrdenar.toFixed(2)),
      costoMantener: Number(costoMantener.toFixed(2)),
      costoInventarioTotal: Number((costoOrdenar + costoMantener).toFixed(2)),
      costoTotalConCompra: Number((C * D + costoOrdenar + costoMantener).toFixed(2)),
      d: Number(d.toFixed(2)),
    };
  }

  const Q = Math.sqrt((2 * D * S) / H);
  const N = D / Q;
  const T = diasAnio / N;
  const sigmaL = sigma > 0 ? sigma * Math.sqrt(L / diasAnio) : 0;
  const SS = params.modo === "prob" ? z * sigmaL : 0;
  const R = d * L + SS;
  const costoOrdenar = (D / Q) * S;
  const costoMantener = (Q / 2 + SS) * H;

  return {
    Q: Number(Q.toFixed(2)),
    Imax: Number((Q + SS).toFixed(2)),
    N: Number(N.toFixed(2)),
    T: Number(T.toFixed(2)),
    tProd: 0,
    tSoloConsumo: Number(T.toFixed(2)),
    R: Number(R.toFixed(2)),
    SS: Number(SS.toFixed(2)),
    z,
    muL: Number((d * L).toFixed(2)),
    sigmaL: Number(sigmaL.toFixed(2)),
    costoOrdenar: Number(costoOrdenar.toFixed(2)),
    costoMantener: Number(costoMantener.toFixed(2)),
    costoInventarioTotal: Number((costoOrdenar + costoMantener).toFixed(2)),
    costoTotalConCompra: Number((C * D + costoOrdenar + costoMantener).toFixed(2)),
    d: Number(d.toFixed(2)),
  };
}

// ==========================================
// 6. TEORÍA DE DECISIONES & COMPARACIÓN POR PARES
// ==========================================
export function solveDecisionMatrix(alternativas, estados, pagos, probs, alpha = 0.8) {
  const nEst = estados.length;
  const colMax = Array.from({ length: nEst }, (_, j) => Math.max(...pagos.map((r) => r[j])));
  const arrepentimiento = pagos.map((r) => r.map((val, j) => Number((colMax[j] - val).toFixed(2))));

  const filas = alternativas.map((nombre, i) => {
    const row = pagos[i];
    const min = Math.min(...row);
    const max = Math.max(...row);
    const maxRegret = Math.max(...arrepentimiento[i]);
    const hurwicz = Number((alpha * max + (1 - alpha) * min).toFixed(2));
    const laplace = Number((row.reduce((a, b) => a + b, 0) / nEst).toFixed(2));
    const ve = Number(row.reduce((s, val, j) => s + val * (probs[j] ?? 0), 0).toFixed(2));
    return { nombre, min, max, maxRegret, hurwicz, laplace, ve };
  });

  const maximin = filas.reduce((a, b) => (b.min > a.min ? b : a));
  const maximax = filas.reduce((a, b) => (b.max > a.max ? b : a));
  const minimaxRegret = filas.reduce((a, b) => (b.maxRegret < a.maxRegret ? b : a));
  const hurwiczBest = filas.reduce((a, b) => (b.hurwicz > a.hurwicz ? b : a));
  const laplaceBest = filas.reduce((a, b) => (b.laplace > a.laplace ? b : a));
  const veBest = filas.reduce((a, b) => (b.ve > a.ve ? b : a));
  const veiper = Number(colMax.reduce((s, m, j) => s + m * (probs[j] ?? 0), 0).toFixed(2));

  return {
    filas,
    arrepentimiento,
    criterios: {
      maximin,
      maximax,
      minimaxRegret,
      hurwiczBest,
      laplaceBest,
      veBest,
      veiper,
      veip: Number((veiper - veBest.ve).toFixed(2)),
    },
  };
}

export function solvePairwise(opciones, pares) {
  const puntos = {};
  opciones.forEach((o) => (puntos[o.id] = 0));
  Object.values(pares).forEach((val) => {
    const str = String(val || "").trim().toUpperCase();
    if (!str || str === "0") return;
    const [letra, ptsStr] = str.split("/");
    const pts = Number(ptsStr || 0);
    if (puntos[letra] !== undefined && !Number.isNaN(pts)) puntos[letra] += pts;
  });
  const totalPuntos = Object.values(puntos).reduce((a, b) => a + b, 0);
  const ranking = opciones
    .map((o) => ({
      id: o.id,
      nombre: o.nombre,
      puntos: puntos[o.id],
      porcentaje: totalPuntos ? Number(((puntos[o.id] / totalPuntos) * 100).toFixed(2)) : 0,
    }))
    .sort((a, b) => b.puntos - a.puntos);
  return { ranking, totalPuntos };
}
