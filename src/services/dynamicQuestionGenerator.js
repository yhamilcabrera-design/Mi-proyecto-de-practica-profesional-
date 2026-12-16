// Generador dinámico de ejercicios numéricos basados en las fórmulas del PDF

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueOptions(correct, candidates) {
  const set = new Set([String(correct)]);
  for (const c of candidates) {
    if (set.size >= 4) break;
    set.add(String(c));
  }
  while (set.size < 4) {
    const num = parseFloat(correct);
    if (!Number.isNaN(num)) {
      const offset = randInt(2, 15) * (Math.random() > 0.5 ? 1 : -1);
      set.add(String(Math.max(1, Number((num + offset).toFixed(2)))));
    } else {
      set.add(`Opción ${set.size + 1}`);
    }
  }
  return shuffle([...set]);
}

export function generarPreguntasDinamicas(cantidad = 4, moduloSlug = null) {
  const generators = {
    "pert-y-cpm": [
      () => {
        const o = randInt(2, 8);
        const m = o + randInt(2, 8);
        const p = m + randInt(2, 12);
        const e = Number(((o + 4 * m + p) / 6).toFixed(2));
        const wrong1 = Number(((o + m + p) / 3).toFixed(2));
        const wrong2 = Number(((o + 2 * m + p) / 4).toFixed(2));
        const wrong3 = Number((e + randInt(2, 5)).toFixed(2));
        return {
          id: `dyn-pert-${Date.now()}-${randInt(100, 999)}`,
          esDinamica: true,
          moduloSlug: "pert-y-cpm",
          tipo: "calculo",
          dificultad: "intermedio",
          enunciado: `[Ejercicio Dinámico] Una actividad de proyecto tiene tiempo Optimista O = ${o} días, Más Probable M = ${m} días y Pesimista P = ${p} días. ¿Cuál es su tiempo esperado PERT (E)?`,
          opciones: uniqueOptions(`${e} días`, [`${wrong1} días`, `${wrong2} días`, `${wrong3} días`]),
          respuestaCorrecta: `${e} días`,
          explicacion: `Fórmula PERT: E = (O + 4M + P) / 6 = (${o} + 4×${m} + ${p}) / 6 = ${o + 4 * m + p} / 6 = ${e} días.`,
          formulaRelacionada: "E = (O + 4M + P) ÷ 6",
        };
      },
      () => {
        const ip = randInt(2, 10);
        const dur = randInt(3, 9);
        const tp = ip + dur;
        const slack = randInt(0, 6);
        const tl = tp + slack;
        const il = tl - dur;
        const estado = slack === 0 ? "Crítica" : "No crítica";
        return {
          id: `dyn-cpm-${Date.now()}-${randInt(100, 999)}`,
          esDinamica: true,
          moduloSlug: "pert-y-cpm",
          tipo: "calculo",
          dificultad: "intermedio",
          enunciado: `[Ejercicio Dinámico] En un diagrama CPM, una tarea dura t = ${dur} días, su Inicio Más Próximo es IP = ${ip} y su Terminación Más Lejana es TL = ${tl}. ¿Cuál es su holgura H y criticidad?`,
          opciones: uniqueOptions(`H = ${slack} (${estado})`, [
            `H = ${slack + 2} (No crítica)`,
            `H = ${Math.max(0, slack - 1)} (${slack - 1 === 0 ? "Crítica" : "No crítica"})`,
            `H = ${il} (Crítica)`,
          ]),
          respuestaCorrecta: `H = ${slack} (${estado})`,
          explicacion: `TP = IP + t = ${ip} + ${dur} = ${tp}. H = TL − TP = ${tl} − ${tp} = ${slack}. Como H ${slack === 0 ? "= 0, es Crítica" : "> 0, es No crítica"}.`,
          formulaRelacionada: "H = TL − TP = IL − IP",
        };
      },
    ],
    "modelos-de-inventario": [
      () => {
        const qTarget = randInt(4, 15) * 10;
        const g = randInt(2, 10) * 2;
        const k = randInt(2, 8) * 10;
        const d = (qTarget * qTarget * g) / (2 * k);
        if (!Number.isInteger(d)) {
          // fallback clean numbers
          const D = 1800, K = 40, G = 4; // sqrt(36000) -> let's use exact:
        }
        const exactD = Math.round((qTarget * qTarget * g) / (2 * k));
        const realQ = Number(Math.sqrt((2 * k * exactD) / g).toFixed(1));
        return {
          id: `dyn-eoq-${Date.now()}-${randInt(100, 999)}`,
          esDinamica: true,
          moduloSlug: "modelos-de-inventario",
          tipo: "calculo",
          dificultad: "basico",
          enunciado: `[Ejercicio Dinámico] Calcula la Cantidad Económica de Pedido (EOQ) para una demanda anual D = ${exactD} unidades, costo por pedido K = $${k} y costo de almacenamiento anual G = $${g} por unidad.`,
          opciones: uniqueOptions(`${realQ} unidades`, [
            `${Number((realQ * 1.4).toFixed(1))} unidades`,
            `${Number((realQ * 0.65).toFixed(1))} unidades`,
            `${Number((realQ + 18).toFixed(1))} unidades`,
          ]),
          respuestaCorrecta: `${realQ} unidades`,
          explicacion: `Q* = √(2 × K × D / G) = √(2 × ${k} × ${exactD} / ${g}) = √(${(2 * k * exactD) / g}) = ${realQ} unidades.`,
          formulaRelacionada: "Q* = √(2·K·D / G)",
        };
      },
    ],
    "transporte-transbordo-asignacion": [
      () => {
        const m = randInt(3, 6);
        const n = randInt(3, 7);
        const vb = m + n - 1;
        return {
          id: `dyn-transp-${Date.now()}-${randInt(100, 999)}`,
          esDinamica: true,
          moduloSlug: "transporte-transbordo-asignacion",
          tipo: "calculo",
          dificultad: "basico",
          enunciado: `[Ejercicio Dinámico] En un modelo de transporte equilibrado con ${m} fábricas (orígenes) y ${n} distribuidores (destinos), ¿cuántas variables básicas debe tener una solución básica factible no degenerada?`,
          opciones: uniqueOptions(`${vb}`, [`${m + n}`, `${m * n}`, `${vb - 1}`]),
          respuestaCorrecta: `${vb}`,
          explicacion: `Número de variables básicas = m + n − 1 = ${m} + ${n} − 1 = ${vb}.`,
          formulaRelacionada: "# V.B. = m + n − 1",
        };
      },
    ],
    "teoria-decisiones-comparacion": [
      () => {
        const a1 = [randInt(10, 40), randInt(20, 50), randInt(-20, 5)];
        const a2 = [randInt(50, 90), randInt(15, 35), randInt(-50, -25)];
        const min1 = Math.min(...a1);
        const min2 = Math.min(...a2);
        const bestMaximin = min1 >= min2 ? "Alternativa A" : "Alternativa B";
        const bestVal = Math.max(min1, min2);
        return {
          id: `dyn-dec-${Date.now()}-${randInt(100, 999)}`,
          esDinamica: true,
          moduloSlug: "teoria-decisiones-comparacion",
          tipo: "calculo",
          dificultad: "intermedio",
          enunciado: `[Ejercicio Dinámico] Dadas dos alternativas con pagos en estados [Bueno, Regular, Malo]: Alternativa A = [${a1.join(", ")}] y Alternativa B = [${a2.join(", ")}]. ¿Qué alternativa elige el criterio MAXIMIN y con qué valor?`,
          opciones: uniqueOptions(`${bestMaximin} (${bestVal})`, [
            `${bestMaximin === "Alternativa A" ? "Alternativa B" : "Alternativa A"} (${Math.min(min1, min2)})`,
            `Alternativa B (${Math.max(...a2)})`,
            `Alternativa A (${Math.max(...a1)})`,
          ]),
          respuestaCorrecta: `${bestMaximin} (${bestVal})`,
          explicacion: `Mínimo de A = ${min1}; Mínimo de B = ${min2}. Maximin escoge el mayor de los mínimos: ${bestMaximin} con ${bestVal}.`,
          formulaRelacionada: "maxᵢ ( minⱼ Pagoᵢⱼ )",
        };
      },
    ],
  };

  const pool = moduloSlug && generators[moduloSlug]
    ? generators[moduloSlug]
    : Object.values(generators).flat();

  const res = [];
  for (let i = 0; i < cantidad; i++) {
    const gen = pool[i % pool.length];
    res.push(gen());
  }
  return res;
}
