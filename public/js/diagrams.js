// Generadores de gráficos SVG interactivos para los 9 módulos de IO

export function renderPertSvg(result, highlightId = null) {
  const { tabla } = result;
  const levelMap = new Map();
  for (const n of tabla) {
    const lvl = n.preds.length ? Math.max(...n.preds.map((p) => (levelMap.get(p) ?? 0) + 1)) : 1;
    levelMap.set(n.id, lvl);
  }
  const maxLvl = Math.max(1, ...levelMap.values());
  const layers = new Map();
  for (const n of tabla) {
    const l = levelMap.get(n.id);
    if (!layers.has(l)) layers.set(l, []);
    layers.get(l).push(n);
  }

  const colW = 155;
  const rowH = 108;
  const maxRows = Math.max(1, ...[...layers.values()].map((arr) => arr.length));
  const width = Math.max(680, (maxLvl + 2) * colW + 40);
  const height = Math.max(270, maxRows * rowH + 60);

  const pos = new Map();
  pos.set("__INICIO__", { x: 65, y: height / 2 });
  pos.set("__FIN__", { x: (maxLvl + 1) * colW + 65, y: height / 2 });

  for (const [lvl, arr] of layers) {
    const stepY = height / (arr.length + 1);
    arr.forEach((n, idx) => pos.set(n.id, { x: lvl * colW + 65, y: stepY * (idx + 1) }));
  }

  let edgesSvg = "";
  const drawEdge = (from, to, isCrit) => {
    const p1 = pos.get(from);
    const p2 = pos.get(to);
    if (!p1 || !p2) return;
    const color = isCrit ? "#ef4444" : "#64748b";
    const w = isCrit ? 3 : 1.8;
    edgesSvg += `<line x1="${p1.x + 35}" y1="${p1.y}" x2="${p2.x - 37}" y2="${p2.y}" stroke="${color}" stroke-width="${w}" marker-end="url(#arrow-${isCrit ? "crit" : "norm"})" />`;
  };

  for (const n of tabla) {
    if (!n.preds.length) drawEdge("__INICIO__", n.id, n.critica);
    for (const p of n.preds) {
      const parent = tabla.find((x) => x.id === p);
      drawEdge(p, n.id, n.critica && parent?.critica);
    }
    if (!n.succs.length) drawEdge(n.id, "__FIN__", n.critica);
  }

  let nodesSvg = "";
  const drawCircleNode = (x, y, label, topLeft, topMid, topRight, botLeft, botMid, botRight, isCrit, isHL) => {
    const stroke = isHL ? "#f59e0b" : isCrit ? "#ef4444" : "#38bdf8";
    const fill = isHL ? "rgba(245,158,11,0.28)" : isCrit ? "rgba(239,68,68,0.18)" : "#162033";
    return `
      <g transform="translate(${x},${y})">
        <circle r="35" fill="${fill}" stroke="${stroke}" stroke-width="${isHL ? 4 : 2.5}"></circle>
        <line x1="-35" y1="0" x2="35" y2="0" stroke="${stroke}" stroke-opacity="0.5"></line>
        <text x="-17" y="-12" text-anchor="middle" fill="#cbd5e1" font-size="10">${topLeft}</text>
        <text x="0" y="-16" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="700">${topMid}</text>
        <text x="17" y="-12" text-anchor="middle" fill="#cbd5e1" font-size="10">${topRight}</text>
        <text x="0" y="3" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">${label}</text>
        <text x="-17" y="18" text-anchor="middle" fill="#94a3b8" font-size="10">${botLeft}</text>
        <text x="0" y="25" text-anchor="middle" fill="${isCrit ? "#fca5a5" : "#6ee7b7"}" font-size="10" font-weight="700">${botMid}</text>
        <text x="17" y="18" text-anchor="middle" fill="#94a3b8" font-size="10">${botRight}</text>
      </g>`;
  };

  const pIni = pos.get("__INICIO__");
  nodesSvg += drawCircleNode(pIni.x, pIni.y, "Inicio", 0, 0, 0, 0, 0, 0, true, false);
  for (const n of tabla) {
    const p = pos.get(n.id);
    nodesSvg += drawCircleNode(p.x, p.y, n.id, n.ip, n.t, n.tp, n.il, n.h, n.tl, n.critica, n.id === highlightId);
  }
  const pFin = pos.get("__FIN__");
  nodesSvg += drawCircleNode(pFin.x, pFin.y, "Fin", result.duracionTotal, 0, result.duracionTotal, result.duracionTotal, 0, result.duracionTotal, true, false);

  return `
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}">
      <defs>
        <marker id="arrow-norm" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#64748b" /></marker>
        <marker id="arrow-crit" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#ef4444" /></marker>
      </defs>
      ${edgesSvg}
      ${nodesSvg}
    </svg>`;
}

export function renderGanttSvg(result) {
  const { tabla, duracionTotal } = result;
  const W = 640, rowH = 28, padL = 70, padR = 30, padT = 30, padB = 34;
  const H = padT + tabla.length * rowH + padB;
  const maxT = Math.max(1, duracionTotal);
  const sx = (t) => padL + (t / maxT) * (W - padL - padR);

  let bars = "";
  tabla.forEach((n, idx) => {
    const y = padT + idx * rowH;
    const x1 = sx(n.ip), x2 = sx(n.tp), xSlack = sx(n.tl);
    bars += `<text x="14" y="${y + 15}" fill="${n.critica ? "#fca5a5" : "#e2e8f0"}" font-size="12" font-weight="700">${n.id} (${n.t})</text>`;
    if (n.h > 0.01) {
      bars += `<rect x="${x2}" y="${y + 5}" width="${Math.max(2, xSlack - x2)}" height="14" rx="4" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-dasharray="3 2" />`;
    }
    bars += `<rect x="${x1}" y="${y + 3}" width="${Math.max(4, x2 - x1)}" height="18" rx="5" fill="${n.critica ? "#ef4444" : "#38bdf8"}" />`;
    bars += `<text x="${(x1 + x2) / 2}" y="${y + 16}" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">${n.ip}–${n.tp}</text>`;
  });

  let ticks = "";
  const step = Math.max(1, Math.ceil(maxT / 10));
  for (let t = 0; t <= maxT; t += step) {
    const x = sx(t);
    ticks += `<line x1="${x}" y1="${padT - 6}" x2="${x}" y2="${H - padB}" stroke="#334155" stroke-dasharray="2 3" />
              <text x="${x}" y="${H - 12}" text-anchor="middle" fill="#94a3b8" font-size="10">${t}</text>`;
  }

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      ${ticks}
      ${bars}
      <text x="${W - 145}" y="16" fill="#ef4444" font-size="10">■ Ruta Crítica</text>
      <text x="${W - 70}" y="16" fill="#6ee7b7" font-size="10">□ Holgura</text>
    </svg>`;
}

export function renderGraphicalSvg(result, zLevel = null) {
  if (!result.factible) {
    return `<div style="padding:20px;color:#fca5a5;">Región factible vacía (problema no factible).</div>`;
  }
  const maxX = Math.max(10, ...result.vertices.map((v) => v.x)) * 1.25;
  const maxY = Math.max(10, ...result.vertices.map((v) => v.y)) * 1.25;
  const W = 540, H = 370, pad = 44;
  const sx = (x) => pad + (x / maxX) * (W - pad * 1.45);
  const sy = (y) => H - pad - (y / maxY) * (H - pad * 1.45);

  const polyPts = result.vertices.map((v) => `${sx(v.x)},${sy(v.y)}`).join(" ");
  let linesSvg = "";
  const colors = ["#38bdf8", "#f59e0b", "#a78bfa", "#ec4899"];
  result.restricciones.forEach((r, idx) => {
    let p1, p2;
    if (Math.abs(r.a2) > 1e-6 && Math.abs(r.a1) > 1e-6) {
      p1 = { x: 0, y: r.b / r.a2 };
      p2 = { x: r.b / r.a1, y: 0 };
    } else if (Math.abs(r.a1) > 1e-6) {
      p1 = { x: r.b / r.a1, y: 0 };
      p2 = { x: r.b / r.a1, y: maxY };
    } else {
      p1 = { x: 0, y: r.b / r.a2 };
      p2 = { x: maxX, y: r.b / r.a2 };
    }
    linesSvg += `<line x1="${sx(p1.x)}" y1="${sy(p1.y)}" x2="${sx(p2.x)}" y2="${sy(p2.y)}" stroke="${colors[idx % colors.length]}" stroke-width="2" stroke-dasharray="4 3" />`;
  });

  let isoSvg = "";
  const zUse = zLevel !== null ? zLevel : result.optimo.z;
  if (Math.abs(result.c2) > 1e-6 && Math.abs(result.c1) > 1e-6) {
    const xA = 0, yA = zUse / result.c2;
    const xB = zUse / result.c1, yB = 0;
    isoSvg = `<line x1="${sx(xA)}" y1="${sy(yA)}" x2="${sx(xB)}" y2="${sy(yB)}" stroke="#facc15" stroke-width="2.6" />
              <text x="${sx(xB * 0.45)}" y="${sy(yA * 0.55) - 6}" fill="#fde047" font-size="11" font-weight="700">Z = ${Number(zUse.toFixed(1))}</text>`;
  }

  let intSvg = "";
  if (result.integerMode && result.puntosEnteros?.length) {
    intSvg = result.puntosEnteros
      .map((pt) => {
        const isBest = result.optimoEntero && pt.x === result.optimoEntero.x && pt.y === result.optimoEntero.y;
        return `<circle cx="${sx(pt.x)}" cy="${sy(pt.y)}" r="${isBest ? 5.5 : 2.8}" fill="${isBest ? "#facc15" : "#38bdf8"}" opacity="${isBest ? 1 : 0.75}" />`;
      })
      .join("");
  }

  const vertsSvg = result.vertices
    .map((v) => {
      const isOpt = v === result.optimo;
      return `
        <circle cx="${sx(v.x)}" cy="${sy(v.y)}" r="${isOpt ? 6.5 : 4.5}" fill="${isOpt ? "#10b981" : "#f8fafc"}" stroke="#0f172a" stroke-width="1.5" />
        <text x="${sx(v.x) + 7}" y="${sy(v.y) - 7}" fill="${isOpt ? "#6ee7b7" : "#cbd5e1"}" font-size="11" font-weight="${isOpt ? "700" : "400"}">(${Number(v.x.toFixed(2))}, ${Number(v.y.toFixed(2))})</text>`;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <line x1="${pad}" y1="${H - pad}" x2="${W - 20}" y2="${H - pad}" stroke="#64748b" stroke-width="1.5" />
      <line x1="${pad}" y1="${H - pad}" x2="${pad}" y2="20" stroke="#64748b" stroke-width="1.5" />
      <polygon points="${polyPts}" fill="rgba(99,102,241,0.28)" stroke="#818cf8" stroke-width="2" />
      ${linesSvg}
      ${isoSvg}
      ${intSvg}
      ${vertsSvg}
      <text x="${W - 30}" y="${H - pad + 16}" fill="#94a3b8" font-size="12">X₁</text>
      <text x="${pad - 18}" y="28" fill="#94a3b8" font-size="12">X₂</text>
    </svg>`;
}

export function renderTransportNetworkSvg(res) {
  const m = res.ofertas.length;
  const n = res.demandas.length;
  const rows = Math.max(m, n);
  const W = 580, H = Math.max(250, rows * 58 + 30);
  const leftX = 95, rightX = 485;
  const posO = Array.from({ length: m }, (_, i) => ({ x: leftX, y: ((i + 1) * H) / (m + 1) }));
  const posD = Array.from({ length: n }, (_, j) => ({ x: rightX, y: ((j + 1) * H) / (n + 1) }));

  let arcs = "";
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const val = res.allocOptima[i][j];
      if (val !== null && val > 0) {
        const p1 = posO[i], p2 = posD[j];
        const mx = (p1.x + p2.x) / 2 + (i - j) * 6;
        const my = (p1.y + p2.y) / 2;
        arcs += `<line x1="${p1.x + 26}" y1="${p1.y}" x2="${p2.x - 28}" y2="${p2.y}" stroke="#10b981" stroke-width="2.4" marker-end="url(#t-arrow)" />`;
        arcs += `<rect x="${mx - 26}" y="${my - 10}" width="52" height="18" rx="6" fill="#0b1120" stroke="#10b981" />`;
        arcs += `<text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">${val}u ($${res.costos[i][j]})</text>`;
      }
    }
  }

  let nodes = "";
  posO.forEach((p, i) => {
    nodes += `<circle cx="${p.x}" cy="${p.y}" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
              <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">F${i + 1}</text>
              <text x="${p.x - 36}" y="${p.y + 4}" text-anchor="end" fill="#94a3b8" font-size="11">${res.ofertas[i]}</text>`;
  });
  posD.forEach((p, j) => {
    nodes += `<circle cx="${p.x}" cy="${p.y}" r="24" fill="#1e293b" stroke="#f59e0b" stroke-width="2" />
              <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">D${j + 1}</text>
              <text x="${p.x + 36}" y="${p.y + 4}" text-anchor="start" fill="#94a3b8" font-size="11">${res.demandas[j]}</text>`;
  });

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <defs>
        <marker id="t-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#10b981" /></marker>
      </defs>
      <text x="${leftX}" y="18" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Fuentes (Oferta)</text>
      <text x="${rightX}" y="18" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">Destinos (Demanda)</text>
      ${arcs}
      ${nodes}
    </svg>`;
}

export function renderNetworkProblemSvg(data, res) {
  const W = 640, H = 300;
  const nodeMap = new Map(data.nodos.map((n) => [n.id, n]));
  const activeSet = new Set((res.arcosActivos || []).map((a) => `${a.u}-${a.v}`));
  const directed = data.algoritmo !== "arbol_minimo";

  let edges = "";
  for (const e of data.arcos) {
    const p1 = nodeMap.get(e.u), p2 = nodeMap.get(e.v);
    if (!p1 || !p2) continue;
    const isAct = activeSet.has(`${e.u}-${e.v}`) || (!directed && activeSet.has(`${e.v}-${e.u}`));
    const flowItem = data.algoritmo === "flujo_maximo" ? res.arcosActivos.find((a) => a.u === e.u && a.v === e.v) : null;
    const isFlowPos = data.algoritmo === "flujo_maximo" ? (flowItem?.flujo ?? 0) > 0 : isAct;

    const color = isFlowPos ? "#10b981" : "#475569";
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2 - 6;
    edges += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${color}" stroke-width="${isFlowPos ? 3.2 : 1.8}" ${directed ? `marker-end="url(#net-arr-${isFlowPos ? "act" : "dim"})"` : ""} />`;
    const lbl = data.algoritmo === "flujo_maximo" ? `${flowItem?.flujo ?? 0}/${e.w}` : `${e.w}`;
    edges += `<rect x="${mx - 18}" y="${my - 11}" width="36" height="16" rx="5" fill="#0b1120" stroke="${color}" />`;
    edges += `<text x="${mx}" y="${my + 1}" text-anchor="middle" fill="${isFlowPos ? "#6ee7b7" : "#cbd5e1"}" font-size="10" font-weight="700">${lbl}</text>`;
  }

  let nodes = "";
  for (const n of data.nodos) {
    const isEnd = n.id === data.origen || n.id === data.destino;
    nodes += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${isEnd ? "#312e81" : "#162033"}" stroke="${isEnd ? "#818cf8" : "#38bdf8"}" stroke-width="2.5" />
              <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${n.id}</text>
              <text x="${n.x}" y="${n.y + 34}" text-anchor="middle" fill="#94a3b8" font-size="10">${n.label || ""}</text>`;
  }

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <defs>
        <marker id="net-arr-dim" markerWidth="8" markerHeight="8" refX="26" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#475569" /></marker>
        <marker id="net-arr-act" markerWidth="8" markerHeight="8" refX="26" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#10b981" /></marker>
      </defs>
      ${edges}
      ${nodes}
    </svg>`;
}

export function renderSawtoothSvg(res, modo) {
  const W = 520, H = 200, pad = 38;
  const maxY = Math.max(10, res.Imax * 1.15);
  const sy = (val) => H - pad - (val / maxY) * (H - pad - 20);
  const ssY = sy(res.SS);
  const rY = sy(Math.min(res.Imax, res.R));
  const topY = sy(res.Imax);

  let poly = "";
  const cycles = 3;
  const cw = (W - pad - 20) / cycles;
  for (let c = 0; c < cycles; c++) {
    const x0 = pad + c * cw;
    const x1 = x0 + cw;
    if (modo === "poq") {
      const ratio = res.tProd / Math.max(0.1, res.T);
      const xPeak = x0 + cw * ratio;
      poly += `${c === 0 ? "M" : "L"}${x0},${ssY} L${xPeak},${topY} L${x1},${ssY} `;
    } else {
      poly += `${c === 0 ? "M" : "L"}${x0},${ssY} L${x0},${topY} L${x1},${ssY} `;
    }
  }

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <line x1="${pad}" y1="${H - pad}" x2="${W - 15}" y2="${H - pad}" stroke="#64748b" stroke-width="1.5" />
      <line x1="${pad}" y1="${H - pad}" x2="${pad}" y2="15" stroke="#64748b" stroke-width="1.5" />
      ${res.SS > 0 ? `<line x1="${pad}" y1="${ssY}" x2="${W - 15}" y2="${ssY}" stroke="#10b981" stroke-dasharray="4 3" /><text x="${pad + 6}" y="${ssY - 4}" fill="#6ee7b7" font-size="10">Stock Seguridad = ${res.SS}</text>` : ""}
      <line x1="${pad}" y1="${rY}" x2="${W - 15}" y2="${rY}" stroke="#f59e0b" stroke-dasharray="3 3" />
      <text x="${W - 135}" y="${rY - 5}" fill="#fcd34d" font-size="10">Reorden R = ${res.R}</text>
      <path d="${poly}" fill="none" stroke="#38bdf8" stroke-width="2.5" />
      <text x="${pad + 6}" y="${topY + 12}" fill="#e2e8f0" font-size="10">Máx = ${res.Imax}</text>
      <text x="${W - 85}" y="${H - 12}" fill="#94a3b8" font-size="10">Ciclo T = ${res.T}d</text>
    </svg>`;
}

export function renderEoqCostCurvesSvg(params, res) {
  const W = 520, H = 200, pad = 42;
  const qOpt = Math.max(1, res.Q);
  const maxQ = qOpt * 2.2;
  const D = Number(params.D), S = Number(params.S), Hcost = Number(params.H);
  const ptsOrd = [], ptsMant = [], ptsTot = [];
  const steps = 25;
  let maxCost = 10;

  const samples = [];
  for (let i = 1; i <= steps; i++) {
    const q = (maxQ * i) / steps;
    const cOrd = (D / q) * S;
    const cMant = (q / 2) * Hcost;
    const cTot = cOrd + cMant;
    samples.push({ q, cOrd, cMant, cTot });
    if (i >= 3) maxCost = Math.max(maxCost, Math.min(cTot, res.costoInventarioTotal * 2.6));
  }

  const sx = (q) => pad + (q / maxQ) * (W - pad - 20);
  const sy = (c) => H - pad - Math.min(1, c / maxCost) * (H - pad - 20);

  samples.forEach((s, i) => {
    const cmd = i === 0 ? "M" : "L";
    ptsOrd.push(`${cmd}${sx(s.q).toFixed(1)},${sy(s.cOrd).toFixed(1)}`);
    ptsMant.push(`${cmd}${sx(s.q).toFixed(1)},${sy(s.cMant).toFixed(1)}`);
    ptsTot.push(`${cmd}${sx(s.q).toFixed(1)},${sy(s.cTot).toFixed(1)}`);
  });

  const xOpt = sx(qOpt), yOpt = sy(res.costoInventarioTotal);
  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <line x1="${pad}" y1="${H - pad}" x2="${W - 15}" y2="${H - pad}" stroke="#64748b" stroke-width="1.5" />
      <line x1="${pad}" y1="${H - pad}" x2="${pad}" y2="15" stroke="#64748b" stroke-width="1.5" />
      <path d="${ptsOrd.join(" ")}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" />
      <path d="${ptsMant.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" />
      <path d="${ptsTot.join(" ")}" fill="none" stroke="#10b981" stroke-width="2.6" />
      <line x1="${xOpt}" y1="${yOpt}" x2="${xOpt}" y2="${H - pad}" stroke="#ef4444" stroke-dasharray="3 2" />
      <circle cx="${xOpt}" cy="${yOpt}" r="5" fill="#ef4444" />
      <text x="${xOpt + 6}" y="${yOpt - 6}" fill="#fca5a5" font-size="10" font-weight="700">Q*=${qOpt} ($${res.costoInventarioTotal})</text>
      <text x="${W - 210}" y="18" fill="#10b981" font-size="10">— Costo Total</text>
      <text x="${W - 135}" y="18" fill="#38bdf8" font-size="10">-- Mantener</text>
      <text x="${W - 65}" y="18" fill="#f59e0b" font-size="10">-- Pedir</text>
    </svg>`;
}

export function renderNormalCurveSvg(res) {
  const W = 520, H = 175, pad = 30;
  const pts = [];
  const areaPts = [];
  const zCut = res.z ?? 1.48;
  const zMin = -3.2, zMax = 3.2;
  const sx = (z) => pad + ((z - zMin) / (zMax - zMin)) * (W - 2 * pad);
  const sy = (y) => H - pad - y * (H - pad - 28);

  for (let i = 0; i <= 60; i++) {
    const z = zMin + (i / 60) * (zMax - zMin);
    const pdf = Math.exp(-0.5 * z * z);
    pts.push(`${i === 0 ? "M" : "L"}${sx(z).toFixed(1)},${sy(pdf).toFixed(1)}`);
    if (z <= zCut) areaPts.push(`${sx(z).toFixed(1)},${sy(pdf).toFixed(1)}`);
  }
  const cutX = sx(zCut), meanX = sx(0), baseY = H - pad;
  const polyArea = `${sx(zMin)},${baseY} ${areaPts.join(" ")} ${cutX},${baseY}`;

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
      <polygon points="${polyArea}" fill="rgba(16,185,129,0.22)" />
      <path d="${pts.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2.5" />
      <line x1="${pad}" y1="${baseY}" x2="${W - pad}" y2="${baseY}" stroke="#64748b" stroke-width="1.5" />
      <line x1="${meanX}" y1="${baseY}" x2="${meanX}" y2="${sy(1)}" stroke="#94a3b8" stroke-dasharray="3 3" />
      <line x1="${cutX}" y1="${baseY}" x2="${cutX}" y2="${sy(Math.exp(-0.5 * zCut * zCut))}" stroke="#f59e0b" stroke-width="2" />
      <text x="${meanX}" y="${baseY + 15}" text-anchor="middle" fill="#cbd5e1" font-size="10">μ_L = ${res.muL}</text>
      <text x="${cutX}" y="${baseY + 15}" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="700">R = ${res.R}</text>
      <text x="${(meanX + cutX) / 2}" y="${baseY - 18}" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">SS = ${res.SS}</text>
    </svg>`;
}

export function renderBarChartSvg(items, title = "") {
  const W = 520, rowH = 30, padL = 135, padR = 55, padT = 26;
  const H = padT + items.length * rowH + 14;
  const maxVal = Math.max(1, ...items.map((i) => Math.abs(i.value)));

  let bars = `<text x="10" y="16" fill="#cbd5e1" font-size="11" font-weight="700">${title}</text>`;
  items.forEach((it, idx) => {
    const y = padT + idx * rowH;
    const bw = (Math.max(0, it.value) / maxVal) * (W - padL - padR);
    bars += `
      <text x="10" y="${y + 16}" fill="#e2e8f0" font-size="11">${it.label}</text>
      <rect x="${padL}" y="${y + 4}" width="${Math.max(3, bw)}" height="18" rx="5" fill="${idx === 0 ? "#10b981" : "#6366f1"}" />
      <text x="${padL + Math.max(3, bw) + 6}" y="${y + 16}" fill="#cbd5e1" font-size="11" font-weight="700">${it.display}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">${bars}</svg>`;
}

export function renderLessonVisual(moduloSlug, leccionOrden) {
  if (moduloSlug === "introduccion-io") {
    return `
      <svg viewBox="0 0 640 130" width="100%" height="130">
        ${["1. Formular Problema", "2. Modelo Matemático", "3. Solución Óptima", "4. Validación", "5. Implementar"]
          .map((lbl, i) => {
            const x = 14 + i * 126;
            return `
              <rect x="${x}" y="35" width="112" height="54" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="1.8" />
              <text x="${x + 56}" y="66" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">${lbl}</text>
              ${i < 4 ? `<line x1="${x + 112}" y1="62" x2="${x + 126}" y2="62" stroke="#10b981" stroke-width="2.5" />` : ""}`;
          })
          .join("")}
      </svg>`;
  }
  if (moduloSlug === "programacion-lineal-entera") {
    return `
      <svg viewBox="0 0 460 175" width="100%" height="175">
        <line x1="40" y1="145" x2="420" y2="145" stroke="#64748b" />
        <line x1="40" y1="145" x2="40" y2="15" stroke="#64748b" />
        <polygon points="40,145 40,40 245,65 320,145" fill="rgba(99,102,241,0.25)" stroke="#818cf8" stroke-width="2" />
        <circle cx="245" cy="65" r="5" fill="#ef4444" />
        <text x="255" y="62" fill="#fca5a5" font-size="10">Solución Real (87/16, 43/16)</text>
        <circle cx="270" cy="50" r="5" fill="none" stroke="#ef4444" stroke-width="2" />
        <text x="280" y="48" fill="#fca5a5" font-size="10">Redondeo (6,3) Infactible</text>
        <circle cx="195" cy="75" r="6" fill="#10b981" />
        <text x="115" y="95" fill="#6ee7b7" font-size="10.5" font-weight="700">Óptimo Entero (4,3) = $10,800</text>
      </svg>`;
  }
  if (moduloSlug === "transporte-transbordo-asignacion" && leccionOrden === 2) {
    return `
      <svg viewBox="0 0 600 165" width="100%" height="165">
        <text x="80" y="20" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Plantas (Oferta)</text>
        <text x="300" y="20" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">Transbordo (Control)</text>
        <text x="515" y="20" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Ventas (Demanda)</text>
        <line x1="100" y1="55" x2="278" y2="55" stroke="#10b981" stroke-width="2" />
        <line x1="100" y1="55" x2="278" y2="120" stroke="#10b981" stroke-width="2" />
        <line x1="100" y1="120" x2="278" y2="120" stroke="#10b981" stroke-width="2" />
        <line x1="322" y1="55" x2="493" y2="55" stroke="#10b981" stroke-width="2" />
        <line x1="322" y1="120" x2="493" y2="120" stroke="#10b981" stroke-width="2" />
        <circle cx="80" cy="55" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2" /><text x="80" y="59" text-anchor="middle" fill="#fff" font-size="11">P₁ (80)</text>
        <circle cx="80" cy="120" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2" /><text x="80" y="124" text-anchor="middle" fill="#fff" font-size="11">P₂ (60)</text>
        <circle cx="300" cy="55" r="20" fill="#1e293b" stroke="#f59e0b" stroke-width="2" /><text x="300" y="59" text-anchor="middle" fill="#fff" font-size="11">C₁</text>
        <circle cx="300" cy="120" r="20" fill="#1e293b" stroke="#f59e0b" stroke-width="2" /><text x="300" y="124" text-anchor="middle" fill="#fff" font-size="11">C₂</text>
        <circle cx="515" cy="55" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2" /><text x="515" y="59" text-anchor="middle" fill="#fff" font-size="11">V₂ (20)</text>
        <circle cx="515" cy="120" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2" /><text x="515" y="124" text-anchor="middle" fill="#fff" font-size="11">V₃ (120)</text>
      </svg>`;
  }
  return null;
}
