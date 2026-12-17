import {
  PRESETS,
  solvePertCpm,
  solveGraphicalLP,
  solveSimplex,
  solveTransport,
  solveHungarian,
  solveNetworkProblem,
  solveInventory,
  solveDecisionMatrix,
  solvePairwise,
} from "./solvers.js";
import {
  renderPertSvg,
  renderGanttSvg,
  renderGraphicalSvg,
  renderTransportNetworkSvg,
  renderNetworkProblemSvg,
  renderSawtoothSvg,
  renderEoqCostCurvesSvg,
  renderNormalCurveSvg,
  renderBarChartSvg,
  renderLessonVisual,
} from "./diagrams.js";
import { offlineRequest } from "./offlineApi.js";

const state = {
  apiBase: "",
  offlineMode: false,
  installPrompt: null,
  authRole: "estudiante",
  authMode: "register",
  usuario: null,
  estadisticas: null,
  usuarios: [],
  modulos: [],
  moduloActual: null,
  leccionIndex: 0,
  vistaActual: "dashboard",
  simTab: "pert",
  simPreset: null,
  simulaciones: [],
  quiz: {
    preguntas: [],
    idx: 0,
    aciertos: 0,
    respondida: false,
  },
  flashcards: {
    cards: [],
    idx: 0,
    flipped: false,
  },
};

const $ = (sel) => document.querySelector(sel);
const viewContainer = $("#viewContainer");

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  $("#toastContainer").appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

async function probeTursoHealth() {
  const bases = [];
  if (location.protocol.startsWith("http")) {
    bases.push("");
  }
  if (
    location.protocol === "file:" ||
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1"
  ) {
    if (location.origin !== "http://localhost:3000") bases.push("http://localhost:3000");
    if (location.origin !== "http://127.0.0.1:3000") bases.push("http://127.0.0.1:3000");
  }

  for (const base of bases) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    try {
      const res = await fetch(`${base}/api/health`, { signal: ctrl.signal });
      clearTimeout(timer);
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) continue;
      const data = await res.json();
      if (res.ok && data.status === "ok" && data.database === "turso-connected") {
        state.apiBase = base;
        state.offlineMode = false;
        return data;
      }
    } catch {
      clearTimeout(timer);
    }
  }

  state.apiBase = "";
  state.offlineMode = true;
  return offlineRequest("/api/health");
}

function updateDbStatusIndicators() {
  const dbText = $("#dbStatusText");
  const authStatus = $("#authDbStatus");
  const authBanner = $("#authDbBanner");
  const retryBtn = $("#btnRetryTurso");

  if (state.offlineMode) {
    if (dbText) dbText.textContent = "Modo Dispositivo (Offline)";
    if (authStatus) {
      authStatus.innerHTML =
        "🟡 <strong>Sin conexión a Turso:</strong> si te registras ahora se guardará solo en este navegador. Inicia el servidor o usa el enlace web.";
    }
    if (authBanner) authBanner.style.borderColor = "rgba(245, 158, 11, 0.6)";
    if (retryBtn) retryBtn.style.display = "inline-flex";
  } else {
    if (dbText) dbText.textContent = "Turso conectado";
    if (authStatus) {
      authStatus.innerHTML =
        "🟢 <strong>Turso conectado:</strong> los registros se guardan directamente en tu base de datos.";
    }
    if (authBanner) authBanner.style.borderColor = "rgba(16, 185, 129, 0.5)";
    if (retryBtn) retryBtn.style.display = "none";
  }
}

async function api(url, options = {}) {
  if (state.offlineMode) {
    return offlineRequest(url, options);
  }
  const targetUrl = `${state.apiBase}${url}`;
  try {
    const res = await fetch(targetUrl, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("Sin backend API en este origen");
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error en servidor");
    return data;
  } catch (err) {
    const isAuthMutation =
      url.startsWith("/api/estudiantes/registrar") ||
      url.startsWith("/api/estudiantes/login");
    if (
      !isAuthMutation &&
      (url === "/api/health" || err.name === "TypeError" || err.message.includes("Sin backend API"))
    ) {
      state.offlineMode = true;
      updateDbStatusIndicators();
      return offlineRequest(url, options);
    }
    throw err;
  }
}

function updateUserUI() {
  const u = state.usuario;
  if (!u) return;
  const esDocente = u.rol === "docente";
  $("#studentName").textContent = u.name || u.email;
  $("#studentLevel").textContent = esDocente
    ? `Docente • ${u.universidad || "IO"}`
    : `Nivel ${u.nivel} • ${u.xp} XP`;
  const badge = $("#studentVerifiedBadge");
  if (badge) {
    badge.textContent = esDocente
      ? "👨‍🏫 Perfil Docente Verificado"
      : u.verificado
      ? "✅ Estudiante Verificado"
      : "⚠ Pendiente de verificación";
  }
  const xpWrap = $("#studentXpWrap");
  if (xpWrap) xpWrap.style.display = esDocente ? "none" : "block";

  const navDoc = $("#navDocente");
  const navEst = $("#navEstudianteDash");
  if (navDoc) navDoc.style.display = esDocente ? "flex" : "none";
  if (navEst) navEst.style.display = esDocente ? "none" : "flex";

  const prog = u.xp % 100;
  $("#xpBarFill").style.width = `${prog}%`;
  $("#xpNextText").textContent = `${prog} / 100 XP para Nivel ${u.nivel + 1}`;
}

async function refreshUserAndModules() {
  if (!state.usuario) return;
  const [resumen, modulos, sims] = await Promise.all([
    api(`/api/usuarios/${state.usuario.id}/resumen`),
    api(`/api/modulos?usuarioId=${state.usuario.id}`),
    api(`/api/simulaciones?usuarioId=${state.usuario.id}`),
  ]);
  state.usuario = resumen.usuario;
  state.estadisticas = resumen.estadisticas;
  state.modulos = modulos;
  state.simulaciones = sims;
  updateUserUI();
}

function setActiveNav(view) {
  state.vistaActual = view;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  const titles = {
    docente: "Panel Docente — Avance de Estudiantes",
    dashboard: "Mi Avance de Aprendizaje",
    modulos: "Módulos de Estudio del PDF (233 páginas)",
    simuladores: "Laboratorios Visuales e Interactivos",
    quiz: "Quiz Adaptativo y Generador Dinámico",
    flashcards: "Flashcards de Repaso Activo",
    tutor: "Tutor Inteligente de Investigación Operativa",
  };
  $("#topbarTitle").textContent = titles[view] || "IO Studio";
  $("#sidebar").classList.remove("open");
  $("#sidebarBackdrop")?.classList.remove("open");
}

async function navigate(view, opts = {}) {
  setActiveNav(view);
  if (view === "docente") await renderDocenteDashboard();
  else if (view === "dashboard") renderDashboard();
  else if (view === "modulos") {
    if (opts.slug) await openModulo(opts.slug, opts.leccionOrden);
    else renderModulosGrid();
  } else if (view === "simuladores") {
    if (opts.simTab) state.simTab = opts.simTab;
    if (opts.preset) state.simPreset = opts.preset;
    renderSimuladores();
  } else if (view === "quiz") await renderQuizSetup();
  else if (view === "flashcards") await renderFlashcardsView();
  else if (view === "tutor") renderTutorView(opts.query || "");
}

// ==========================================
// 1. DASHBOARD
// ==========================================
function renderDashboard() {
  const s = state.estadisticas || {
    totalLecciones: 18,
    leccionesCompletadas: 0,
    porcentajeProgreso: 0,
    intentosQuiz: 0,
    precisionQuiz: 0,
    flashcardsDominadas: 0,
    simulacionesGuardadas: 0,
  };

  const nextMod = state.modulos.find((m) => m.progreso.porcentaje < 100) || state.modulos[0];

  viewContainer.innerHTML = `
    <div class="hero-banner">
      <div>
        <span class="badge badge-primary">Ruta Personalizada • Base de Datos Turso</span>
        <h2 style="margin-top:8px;">Hola, ${state.usuario?.name || "Estudiante"} 👋</h2>
        <p style="color:#cbd5e1; max-width:650px; margin-top:4px;">
          Aprende Investigación Operativa a detalle con 8 laboratorios gráficos interactivos,
          recorridos paso a paso, diagramas SVG en vivo, flashcards y quiz dinámico.
        </p>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        ${
          nextMod
            ? `<button class="btn btn-primary" id="btnContinueStudy">Continuar: ${nextMod.icono} ${nextMod.titulo}</button>`
            : ""
        }
        <button class="btn" id="btnGoSims">🧪 Abrir Laboratorios Visuales</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Progreso del Curso</div>
        <div class="stat-value">${s.porcentajeProgreso}%</div>
        <div class="xp-next">${s.leccionesCompletadas} de ${s.totalLecciones} lecciones completadas</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Precisión en Quiz</div>
        <div class="stat-value">${s.precisionQuiz}%</div>
        <div class="xp-next">${s.intentosQuiz} preguntas respondidas</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Flashcards Dominadas</div>
        <div class="stat-value">${s.flashcardsDominadas}</div>
        <div class="xp-next">Marcadas como "Fácil" en repaso</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Prácticas Guardadas</div>
        <div class="stat-value">${s.simulacionesGuardadas}</div>
        <div class="xp-next">Escenarios guardados en Turso</div>
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h3>Mapa de Módulos del PDF</h3>
      <button class="btn btn-sm" id="btnQuickQuiz">🎯 Hacer Simulacro Mixto</button>
    </div>

    <div class="modules-grid">
      ${state.modulos
        .map(
          (m) => `
        <div class="module-card" data-open-mod="${m.slug}">
          <div class="module-head">
            <div class="module-icon">${m.icono}</div>
            <span class="badge ${m.progreso.porcentaje === 100 ? "badge-success" : ""}">${m.paginasPdf}</span>
          </div>
          <div>
            <h3>${m.orden}. ${m.titulo}</h3>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:4px;">${m.subtitulo}</p>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:5px;">
              <span>${m.progreso.completadas}/${m.progreso.total} lecciones</span>
              <span>${m.progreso.porcentaje}%</span>
            </div>
            <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${m.progreso.porcentaje}%"></div></div>
          </div>
        </div>`
        )
        .join("")}
    </div>

    ${
      state.simulaciones.length
        ? `
      <div style="margin-top:28px;">
        <h3 style="margin-bottom:12px;">💾 Tus Simulaciones Guardadas en Turso</h3>
        <div class="mini-cards-grid">
          ${state.simulaciones
            .map(
              (sim) => `
            <div class="mini-card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-primary">${sim.tipo.toUpperCase()}</span>
                <button class="btn btn-danger btn-sm" data-del-sim="${sim.id}">🗑</button>
              </div>
              <strong style="margin-top:8px;">${sim.titulo}</strong>
              <p style="font-size:0.8rem; color:var(--text-muted);">${new Date(sim.creadoEn).toLocaleDateString()}</p>
              <button class="btn btn-sm" style="margin-top:10px; width:100%;" data-load-sim="${sim.id}">Cargar en Laboratorio</button>
            </div>`
            )
            .join("")}
        </div>
      </div>`
        : ""
    }
  `;

  $("#btnContinueStudy")?.addEventListener("click", () => navigate("modulos", { slug: nextMod.slug }));
  $("#btnGoSims")?.addEventListener("click", () => navigate("simuladores"));
  $("#btnQuickQuiz")?.addEventListener("click", () => navigate("quiz"));

  viewContainer.querySelectorAll("[data-open-mod]").forEach((card) => {
    card.addEventListener("click", () => navigate("modulos", { slug: card.dataset.openMod }));
  });
  viewContainer.querySelectorAll("[data-del-sim]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await api(`/api/simulaciones/${btn.dataset.delSim}`, { method: "DELETE" });
      await refreshUserAndModules();
      toast("Simulación eliminada");
      renderDashboard();
    });
  });
  viewContainer.querySelectorAll("[data-load-sim]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sim = state.simulaciones.find((x) => x.id === Number(btn.dataset.loadSim));
      if (!sim) return;
      state.simTab = sim.tipo;
      state.simPreset = { customData: sim.datos };
      navigate("simuladores");
    });
  });
}

// ==========================================
// 2. MÓDULOS Y LECCIONES CON VISUALES INTEGRADOS
// ==========================================
function renderModulosGrid() {
  viewContainer.innerHTML = `
    <div style="margin-bottom:20px;">
      <h2>Temario Completo del PDF</h2>
      <p style="color:var(--text-muted);">9 módulos estructurados que cubren las 233 páginas del documento.</p>
    </div>
    <div class="modules-grid">
      ${state.modulos
        .map(
          (m) => `
        <div class="module-card" data-open-mod="${m.slug}">
          <div class="module-head">
            <div class="module-icon">${m.icono}</div>
            <span class="badge">${m.paginasPdf}</span>
          </div>
          <h3>${m.orden}. ${m.titulo}</h3>
          <p style="font-size:0.86rem; color:var(--text-muted);">${m.descripcion}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
            <span class="badge badge-primary">${m._count.lecciones} lecciones</span>
            <span class="badge">${m._count.preguntas} preguntas</span>
            <span class="badge">${m._count.flashcards} flashcards</span>
          </div>
        </div>`
        )
        .join("")}
    </div>`;

  viewContainer.querySelectorAll("[data-open-mod]").forEach((el) => {
    el.addEventListener("click", () => openModulo(el.dataset.openMod));
  });
}

async function openModulo(slug, leccionOrden = 1) {
  const mod = await api(`/api/modulos/${slug}?usuarioId=${state.usuario.id}`);
  state.moduloActual = mod;
  const idx = Math.max(0, mod.lecciones.findIndex((l) => l.orden === Number(leccionOrden)));
  state.leccionIndex = idx >= 0 ? idx : 0;
  renderModuloDetalle();
}

function getInlineLessonDiagramHtml(modSlug, lec) {
  const customSvg = renderLessonVisual(modSlug, lec.orden);
  if (customSvg) return customSvg;

  if (lec.simuladorTipo === "pert") {
    const pKey = lec.simuladorPreset && PRESETS.pert[lec.simuladorPreset] ? lec.simuladorPreset : "dave_carhart";
    const pData = PRESETS.pert[pKey];
    const res = solvePertCpm(pData.actividades, pData.modo);
    return `
      <div style="margin-bottom:8px; font-size:0.84rem; color:#cbd5e1;">
        Vista previa interactiva: <strong>${pData.titulo}</strong> — Duración: <strong>${res.duracionTotal}</strong> | Ruta Crítica: <strong style="color:#fca5a5;">${res.rutaCritica.join(" → ")}</strong>
      </div>
      ${renderPertSvg(res)}
      <div style="margin-top:10px;">
        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:4px;">Diagrama de Gantt equivalente (con holguras):</div>
        ${renderGanttSvg(res)}
      </div>`;
  }
  if (lec.simuladorTipo === "grafico") {
    const pKey = lec.simuladorPreset && PRESETS.grafico[lec.simuladorPreset] ? lec.simuladorPreset : "pantalones_chaquetas";
    const gData = PRESETS.grafico[pKey];
    const res = solveGraphicalLP(gData.tipo, gData.c1, gData.c2, gData.restricciones, gData.entero);
    return renderGraphicalSvg(res);
  }
  if (lec.simuladorTipo === "transporte") {
    const tData = PRESETS.transporte.fabricas_3x5;
    const res = solveTransport(tData.ofertas, tData.demandas, tData.costos, "vogel");
    return renderTransportNetworkSvg(res);
  }
  if (lec.simuladorTipo === "redes") {
    const rData = PRESETS.redes.rentcar;
    const res = solveNetworkProblem(rData);
    return renderNetworkProblemSvg(rData, res);
  }
  if (lec.simuladorTipo === "inventario") {
    const pKey = lec.simuladorPreset && PRESETS.inventario[lec.simuladorPreset] ? lec.simuladorPreset : "veinteluces";
    const iData = PRESETS.inventario[pKey];
    const res = solveInventory(iData);
    return `
      <div class="inv-charts-grid">
        <div class="svg-canvas">${renderSawtoothSvg(res, iData.modo)}</div>
        <div class="svg-canvas">${iData.modo === "prob" ? renderNormalCurveSvg(res) : renderEoqCostCurvesSvg(iData, res)}</div>
      </div>`;
  }
  if (lec.simuladorTipo === "decisiones") {
    const dData = PRESETS.decisiones.voceador_periodicos;
    const res = solveDecisionMatrix(dData.alternativas, dData.estados, dData.pagos, dData.probs, dData.alpha);
    return renderBarChartSvg(
      res.filas.map((f) => ({ label: f.nombre, value: f.ve, display: `VE = $${f.ve}` })),
      "Comparativa de Valor Esperado (Voceador de Periódicos)"
    );
  }
  return null;
}

function renderModuloDetalle() {
  const mod = state.moduloActual;
  const lec = mod.lecciones[state.leccionIndex];
  const c = lec.contenido;
  const visualHtml = getInlineLessonDiagramHtml(mod.slug, lec);

  viewContainer.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
      <button class="btn btn-sm" id="btnBackMods">← Todos los módulos</button>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-sm" id="btnQuizMod">🎯 Quiz de este módulo</button>
        <button class="btn btn-sm" id="btnFlashMod">⚡ Flashcards</button>
      </div>
    </div>

    <div class="lesson-layout">
      <div class="lesson-sidebar">
        <div style="padding:8px 6px;">
          <span class="badge">${mod.paginasPdf}</span>
          <h3 style="margin-top:6px;">${mod.icono} ${mod.titulo}</h3>
        </div>
        ${mod.lecciones
          .map(
            (l, i) => `
          <button class="lesson-tab ${i === state.leccionIndex ? "active" : ""}" data-lec-idx="${i}">
            <span>${l.orden}. ${l.titulo}</span>
            <span>${l.completado ? "✅" : "○"}</span>
          </button>`
          )
          .join("")}
      </div>

      <div class="lesson-body">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
          <div>
            <span class="badge badge-primary">Lección ${lec.orden} de ${mod.lecciones.length}</span>
            <h2 style="margin-top:6px;">${lec.titulo}</h2>
            <p style="color:var(--text-muted); margin-top:4px;">${lec.resumen}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${
              lec.simuladorTipo
                ? `<button class="btn btn-primary btn-sm" id="btnLaunchSim">🧪 Abrir en Laboratorio Completo</button>`
                : ""
            }
            <button class="btn ${lec.completado ? "btn-accent" : ""} btn-sm" id="btnToggleDone">
              ${lec.completado ? "✅ Completada" : "Marcar completada (+25 XP)"}
            </button>
          </div>
        </div>

        <p style="margin-top:16px;">${c.introduccion}</p>

        ${
          visualHtml
            ? `
          <div class="content-block">
            <h4>📊 Esquema Gráfico del Concepto</h4>
            <div class="svg-canvas">${visualHtml}</div>
          </div>`
            : ""
        }

        ${(c.secciones || [])
          .map(
            (sec) => `
          <div class="content-block">
            <h4>${sec.titulo}</h4>
            ${
              sec.puntos
                ? `<ul class="content-list">${sec.puntos.map((p) => `<li>${p}</li>`).join("")}</ul>`
                : ""
            }
            ${
              sec.pasos
                ? `<div style="display:flex; flex-direction:column; gap:6px;">${sec.pasos.map((p) => `<div style="background:var(--bg-elevated); padding:9px 12px; border-radius:8px; font-size:0.9rem;">${p}</div>`).join("")}</div>`
                : ""
            }
            ${
              sec.tarjetas
                ? `<div class="mini-cards-grid">${sec.tarjetas.map((t) => `<div class="mini-card"><strong>${t.nombre}</strong><span style="font-size:0.86rem; color:#cbd5e1;">${t.detalle}</span></div>`).join("")}</div>`
                : ""
            }
          </div>`
          )
          .join("")}

        ${
          c.formulas?.length
            ? `
          <div class="content-block">
            <h4>📐 Fórmulas Clave</h4>
            ${c.formulas
              .map((f) => `<div class="formula-box"><strong>${f.nombre}:</strong> ${f.expresion}</div>`)
              .join("")}
          </div>`
            : ""
        }

        ${
          c.ejemploResuelto
            ? `
          <div class="example-box">
            <h4>📝 ${c.ejemploResuelto.titulo}</h4>
            <p style="margin:8px 0; color:#e2e8f0;">${c.ejemploResuelto.enunciado}</p>
            <ul class="content-list" style="margin:8px 0;">
              ${(c.ejemploResuelto.pasos || []).map((p) => `<li>${p}</li>`).join("")}
            </ul>
            <div style="margin-top:10px; font-weight:700; color:#6ee7b7;">✔ ${c.ejemploResuelto.resultado}</div>
          </div>`
            : ""
        }

        <div class="content-block">
          <h4>🗒️ Mis Apuntes de esta Lección (Guardados en Turso)</h4>
          <textarea class="notes-area" id="lessonNotes" placeholder="Escribe tus apuntes, dudas o trucos de examen...">${lec.notas || ""}</textarea>
          <button class="btn btn-sm" id="btnSaveNotes" style="margin-top:8px;">💾 Guardar apuntes</button>
        </div>
      </div>
    </div>
  `;

  $("#btnBackMods").addEventListener("click", renderModulosGrid);
  $("#btnQuizMod").addEventListener("click", () => renderQuizSetup(mod.slug));
  $("#btnFlashMod").addEventListener("click", () => renderFlashcardsView(mod.slug));

  viewContainer.querySelectorAll("[data-lec-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.leccionIndex = Number(btn.dataset.lecIdx);
      renderModuloDetalle();
    });
  });

  $("#btnLaunchSim")?.addEventListener("click", () => {
    navigate("simuladores", {
      simTab: lec.simuladorTipo,
      preset: lec.simuladorPreset,
    });
  });

  $("#btnToggleDone").addEventListener("click", async () => {
    const newVal = !lec.completado;
    const res = await api("/api/progreso/leccion", {
      method: "POST",
      body: JSON.stringify({
        usuarioId: state.usuario.id,
        leccionId: lec.id,
        completado: newVal,
      }),
    });
    lec.completado = newVal;
    if (res.xpGanado > 0) toast(`+${res.xpGanado} XP por completar la lección!`);
    await refreshUserAndModules();
    renderModuloDetalle();
  });

  $("#btnSaveNotes").addEventListener("click", async () => {
    const notas = $("#lessonNotes").value;
    await api("/api/progreso/leccion", {
      method: "POST",
      body: JSON.stringify({
        usuarioId: state.usuario.id,
        leccionId: lec.id,
        notas,
      }),
    });
    lec.notas = notas;
    toast("Apuntes guardados en Turso");
  });
}

// ==========================================
// 3. LABORATORIOS VISUALES (8 TABS INTERACTIVOS)
// ==========================================
function renderSimuladores() {
  const tabs = [
    { id: "pert", label: "🗓️ PERT / CPM + Gantt" },
    { id: "grafico", label: "📈 Gráfico 2D + Entera" },
    { id: "simplex", label: "🧮 Simplex & Gran M" },
    { id: "transporte", label: "🚚 Transporte & MODI" },
    { id: "hungaro", label: "🎯 Método Húngaro" },
    { id: "redes", label: "🕸️ Redes (Grafos)" },
    { id: "inventario", label: "📦 Inventarios & Curvas" },
    { id: "decisiones", label: "⚖️ Decisiones & Pares" },
  ];

  viewContainer.innerHTML = `
    <div class="sim-tabs">
      ${tabs
        .map(
          (t) =>
            `<button class="sim-tab ${state.simTab === t.id ? "active" : ""}" data-sim-tab="${t.id}">${t.label}</button>`
        )
        .join("")}
    </div>
    <div class="sim-panel" id="simPanel"></div>
  `;

  viewContainer.querySelectorAll("[data-sim-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.simTab = btn.dataset.simTab;
      state.simPreset = null;
      renderSimuladores();
    });
  });

  const panel = $("#simPanel");
  if (state.simTab === "pert") mountPertSim(panel);
  else if (state.simTab === "grafico") mountGraficoSim(panel);
  else if (state.simTab === "simplex") mountSimplexSim(panel);
  else if (state.simTab === "transporte") mountTransporteSim(panel);
  else if (state.simTab === "hungaro") mountHungaroSim(panel);
  else if (state.simTab === "redes") mountRedesSim(panel);
  else if (state.simTab === "inventario") mountInventarioSim(panel);
  else if (state.simTab === "decisiones") mountDecisionesSim(panel);
}

async function saveSimToTurso(tipo, defaultTitle, datos, resultado) {
  const titulo = prompt("Nombre para guardar esta simulación en Turso:", defaultTitle);
  if (!titulo) return;
  const res = await api("/api/simulaciones", {
    method: "POST",
    body: JSON.stringify({ usuarioId: state.usuario.id, tipo, titulo, datos, resultado }),
  });
  await refreshUserAndModules();
  toast(`Guardado en Turso (+${res.xpGanado} XP)`);
}

// --- Lab 1: PERT / CPM + Gantt + Paso a Paso ---
function mountPertSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.pert[state.simPreset] ? state.simPreset : "dave_carhart";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.pert[presetKey]);
  let stepIdx = 0;

  const draw = () => {
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Simulador PERT / CPM + Gantt + Recorrido Paso a Paso</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Calcula E=(O+4M+P)/6, recorridos adelante/atrás, holguras y diagrama de Gantt.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="pertPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.pert)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <select id="pertModo" class="table-input" style="width:auto;">
            <option value="cpm" ${data.modo === "cpm" ? "selected" : ""}>Modo CPM (t fijo)</option>
            <option value="pert" ${data.modo === "pert" ? "selected" : ""}>Modo PERT (O, M, P)</option>
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunPert">▶ Calcular</button>
          <button class="btn btn-sm" id="btnSavePert">💾 Guardar</button>
        </div>
      </div>

      <div class="sim-grid">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong>Tabla de Actividades</strong>
            <button class="btn btn-sm" id="btnAddPertRow">+ Actividad</button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Act.</th>
                <th>Precedentes</th>
                ${data.modo === "pert" ? "<th>O</th><th>M</th><th>P</th>" : "<th>Duración (t)</th>"}
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${data.actividades
                .map(
                  (a, idx) => `
                <tr>
                  <td><input class="table-input" data-pf="id" data-i="${idx}" value="${a.id}" style="width:55px;" /></td>
                  <td><input class="table-input" data-pf="precedentes" data-i="${idx}" value="${a.precedentes}" placeholder="ej. A,B" /></td>
                  ${
                    data.modo === "pert"
                      ? `
                    <td><input type="number" step="any" class="table-input" data-pf="o" data-i="${idx}" value="${a.o}" /></td>
                    <td><input type="number" step="any" class="table-input" data-pf="m" data-i="${idx}" value="${a.m}" /></td>
                    <td><input type="number" step="any" class="table-input" data-pf="p" data-i="${idx}" value="${a.p}" /></td>`
                      : `<td><input type="number" step="any" class="table-input" data-pf="t" data-i="${idx}" value="${a.t}" /></td>`
                  }
                  <td><button class="btn btn-danger btn-sm" data-pdel="${idx}">✕</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>

          <div id="pertStepperBox" style="margin-top:16px;"></div>
        </div>
        <div id="pertOutput"></div>
      </div>
    `;

    const computeAndRender = () => {
      try {
        const res = solvePertCpm(data.actividades, data.modo);
        if (stepIdx >= res.pasosExplicados.length) stepIdx = 0;
        const paso = res.pasosExplicados[stepIdx];

        $("#pertStepperBox").innerHTML = `
          <div class="example-box" style="margin-top:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="badge badge-warning">Paso ${stepIdx + 1} / ${res.pasosExplicados.length} • ${paso.fase}</span>
              <div style="display:flex; gap:6px;">
                <button class="btn btn-sm" id="pStepPrev">◀</button>
                <button class="btn btn-sm" id="pStepNext">▶</button>
              </div>
            </div>
            <div style="margin-top:8px; font-weight:700;">Actividad ${paso.actividad}</div>
            <div class="formula-box" style="margin-top:6px;">${paso.detalle}</div>
          </div>
        `;

        $("#pertOutput").innerHTML = `
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
            <div class="stat-card" style="flex:1; padding:12px;">
              <div class="stat-label">Duración Total del Proyecto</div>
              <div class="stat-value" style="font-size:1.4rem; color:#6ee7b7;">${res.duracionTotal}</div>
            </div>
            <div class="stat-card" style="flex:1; padding:12px;">
              <div class="stat-label">Ruta Crítica (H = 0)</div>
              <div class="stat-value" style="font-size:1.2rem; color:#fca5a5;">${res.rutaCritica.join(" → ")}</div>
            </div>
          </div>
          <div class="svg-canvas" id="pertNetworkCanvas">${renderPertSvg(res, paso.actividad)}</div>
          <div style="margin-top:12px;">
            <strong style="font-size:0.86rem; color:#cbd5e1;">Diagrama de Gantt Generado desde PERT/CPM:</strong>
            <div class="svg-canvas" style="margin-top:6px;">${renderGanttSvg(res)}</div>
          </div>
          <table class="data-table" style="margin-top:12px;">
            <thead><tr><th>Act</th><th>t</th><th>IP</th><th>TP</th><th>IL</th><th>TL</th><th>Holgura</th><th>¿Crítica?</th></tr></thead>
            <tbody>
              ${res.tabla
                .map(
                  (r) => `
                <tr class="${r.critica ? "critical-row" : ""}">
                  <td><strong>${r.id}</strong></td><td>${r.t}</td><td>${r.ip}</td><td>${r.tp}</td><td>${r.il}</td><td>${r.tl}</td><td>${r.h}</td>
                  <td>${r.critica ? "🔴 SÍ" : "No"}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        `;

        $("#pStepPrev").addEventListener("click", () => {
          stepIdx = (stepIdx - 1 + res.pasosExplicados.length) % res.pasosExplicados.length;
          computeAndRender();
        });
        $("#pStepNext").addEventListener("click", () => {
          stepIdx = (stepIdx + 1) % res.pasosExplicados.length;
          computeAndRender();
        });
        return res;
      } catch (err) {
        $("#pertOutput").innerHTML = `<div class="stat-card" style="color:#fca5a5;">⚠ ${err.message}</div>`;
        return null;
      }
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-pf]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const i = Number(inp.dataset.i);
        const f = inp.dataset.pf;
        data.actividades[i][f] = f === "id" || f === "precedentes" ? inp.value : Number(inp.value);
      });
    });
    panel.querySelectorAll("[data-pdel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.actividades.splice(Number(btn.dataset.pdel), 1);
        draw();
      });
    });
    $("#btnAddPertRow").addEventListener("click", () => {
      data.actividades.push({ id: `T${data.actividades.length + 1}`, precedentes: "", t: 4, o: 2, m: 4, p: 6 });
      draw();
    });
    $("#pertPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.pert[presetKey]);
      stepIdx = 0;
      draw();
    });
    $("#pertModo").addEventListener("change", (e) => {
      data.modo = e.target.value;
      stepIdx = 0;
      draw();
    });
    $("#btnRunPert").addEventListener("click", computeAndRender);
    $("#btnSavePert").addEventListener("click", () => saveSimToTurso("pert", data.titulo || "Proyecto PERT/CPM", data, lastRes));
  };
  draw();
}

// --- Lab 2: Método Gráfico 2D + Recta de Nivel Z + Entera ---
function mountGraficoSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.grafico[state.simPreset] ? state.simPreset : "pantalones_chaquetas";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.grafico[presetKey]);

  const draw = () => {
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Método Gráfico 2D + Recta de Nivel Z + Programación Entera</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Desliza la recta de nivel Z sobre la región factible o activa puntos enteros (ILP).</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="grafPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.grafico)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunGraf">▶ Resolver</button>
          <button class="btn btn-sm" id="btnSaveGraf">💾 Guardar</button>
        </div>
      </div>

      <div class="sim-grid">
        <div>
          <div class="form-grid" style="margin-bottom:14px;">
            <div class="field">
              <label>Objetivo</label>
              <select id="grafTipo">
                <option value="max" ${data.tipo === "max" ? "selected" : ""}>Maximizar Z</option>
                <option value="min" ${data.tipo === "min" ? "selected" : ""}>Minimizar Z</option>
              </select>
            </div>
            <div class="field"><label>Coef. X₁</label><input type="number" step="any" id="grafC1" value="${data.c1}" /></div>
            <div class="field"><label>Coef. X₂</label><input type="number" step="any" id="grafC2" value="${data.c2}" /></div>
            <div class="field">
              <label>Variables Enteras (ILP)</label>
              <select id="grafInt">
                <option value="false" ${!data.entero ? "selected" : ""}>Continuo (Reales)</option>
                <option value="true" ${data.entero ? "selected" : ""}>Enteros (ILP)</option>
              </select>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong>Restricciones (X₁, X₂ ≥ 0 implícito)</strong>
            <button class="btn btn-sm" id="btnAddGrafRes">+ Restricción</button>
          </div>
          <table class="data-table">
            <thead><tr><th>a₁·X₁</th><th>a₂·X₂</th><th>Signo</th><th>b</th><th></th></tr></thead>
            <tbody>
              ${data.restricciones
                .map(
                  (r, i) => `
                <tr>
                  <td><input type="number" step="any" class="table-input" data-gf="a1" data-i="${i}" value="${r.a1}" /></td>
                  <td><input type="number" step="any" class="table-input" data-gf="a2" data-i="${i}" value="${r.a2}" /></td>
                  <td>
                    <select class="table-input" data-gf="op" data-i="${i}">
                      <option value="<=" ${r.op === "<=" ? "selected" : ""}>≤</option>
                      <option value=">=" ${r.op === ">=" ? "selected" : ""}>≥</option>
                      <option value="=" ${r.op === "=" ? "selected" : ""}>=</option>
                    </select>
                  </td>
                  <td><input type="number" step="any" class="table-input" data-gf="b" data-i="${i}" value="${r.b}" /></td>
                  <td><button class="btn btn-danger btn-sm" data-gdel="${i}">✕</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div id="grafOutput"></div>
      </div>
    `;

    const computeAndRender = () => {
      const res = solveGraphicalLP(data.tipo, Number(data.c1), Number(data.c2), data.restricciones, Boolean(data.entero));
      if (!res.factible) {
        $("#grafOutput").innerHTML = `<div class="stat-card" style="color:#fca5a5;">Sin región factible.</div>`;
        return res;
      }
      const zMin = Math.min(...res.vertices.map((v) => v.z));
      const zMax = Math.max(...res.vertices.map((v) => v.z));

      $("#grafOutput").innerHTML = `
        <div style="margin-bottom:8px; display:flex; align-items:center; gap:10px;">
          <label style="font-size:0.82rem; color:#fde047;">🎚 Deslizar Recta de Nivel Z:</label>
          <input type="range" id="zSlider" min="${zMin}" max="${Math.max(zMin + 1, zMax * 1.15)}" step="any" value="${res.optimo.z}" style="flex:1;" />
          <span id="zSliderVal" class="badge badge-warning">Z = ${res.optimo.z}</span>
        </div>
        <div class="svg-canvas" id="grafSvgWrap">${renderGraphicalSvg(res, res.optimo.z)}</div>
        <div class="stats-grid" style="margin-top:12px; margin-bottom:10px;">
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Óptimo Continuo (Vértice)</div>
            <div class="stat-value" style="font-size:1.15rem; color:#6ee7b7;">(${res.optimo.x}, ${res.optimo.y}) → Z=${res.optimo.z}</div>
          </div>
          ${
            res.integerMode && res.optimoEntero
              ? `<div class="stat-card" style="padding:12px;">
                  <div class="stat-label">Óptimo Entero (Puntos amarillos)</div>
                  <div class="stat-value" style="font-size:1.15rem; color:#fde047;">(${res.optimoEntero.x}, ${res.optimoEntero.y}) → Z=${res.optimoEntero.z}</div>
                </div>`
              : ""
          }
        </div>
        <table class="data-table">
          <thead><tr><th>Vértice (X₁, X₂)</th><th>Valor Z = ${data.c1}X₁ + ${data.c2}X₂</th></tr></thead>
          <tbody>
            ${res.vertices
              .map(
                (v) => `
              <tr class="${v === res.optimo ? "critical-row" : ""}">
                <td>(${v.x}, ${v.y})</td><td><strong>${v.z}</strong> ${v === res.optimo ? "⭐ Óptimo" : ""}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;

      $("#zSlider").addEventListener("input", (e) => {
        const val = Number(e.target.value);
        $("#zSliderVal").textContent = `Z = ${val.toFixed(1)}`;
        $("#grafSvgWrap").innerHTML = renderGraphicalSvg(res, val);
      });
      return res;
    };

    const lastRes = computeAndRender();

    $("#grafTipo").addEventListener("change", (e) => (data.tipo = e.target.value));
    $("#grafC1").addEventListener("input", (e) => (data.c1 = Number(e.target.value)));
    $("#grafC2").addEventListener("input", (e) => (data.c2 = Number(e.target.value)));
    $("#grafInt").addEventListener("change", (e) => {
      data.entero = e.target.value === "true";
      computeAndRender();
    });
    panel.querySelectorAll("[data-gf]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const i = Number(inp.dataset.i);
        const f = inp.dataset.gf;
        data.restricciones[i][f] = f === "op" ? inp.value : Number(inp.value);
      });
    });
    panel.querySelectorAll("[data-gdel]").forEach((b) =>
      b.addEventListener("click", () => {
        data.restricciones.splice(Number(b.dataset.gdel), 1);
        draw();
      })
    );
    $("#btnAddGrafRes").addEventListener("click", () => {
      data.restricciones.push({ a1: 1, a2: 1, op: "<=", b: 100 });
      draw();
    });
    $("#grafPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.grafico[presetKey]);
      draw();
    });
    $("#btnRunGraf").addEventListener("click", computeAndRender);
    $("#btnSaveGraf").addEventListener("click", () => saveSimToTurso("grafico", data.titulo || "PL Gráfico 2D", data, lastRes));
  };
  draw();
}

// --- Lab 3: Simplex & Gran M con Pivote Resaltado ---
function mountSimplexSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.simplex[state.simPreset] ? state.simPreset : "simplex_max_3x1_2x2";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.simplex[presetKey]);

  const draw = () => {
    const nVars = data.c.length;
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Método Simplex Tabular & Gran M (Pivoteo Resaltado)</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Muestra columna pivote, fila pivote, elemento pivote en círculo y razones R/aᵢₖ.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="simpPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.simplex)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunSimp">▶ Ejecutar Iteraciones</button>
          <button class="btn btn-sm" id="btnSaveSimp">💾 Guardar</button>
        </div>
      </div>

      <div style="margin-bottom:18px;">
        <div style="display:flex; gap:12px; align-items:end; flex-wrap:wrap; margin-bottom:12px;">
          <div class="field" style="width:150px;">
            <label>Objetivo</label>
            <select id="simpTipo">
              <option value="max" ${data.tipo === "max" ? "selected" : ""}>Maximizar Z</option>
              <option value="min" ${data.tipo === "min" ? "selected" : ""}>Minimizar Z</option>
            </select>
          </div>
          ${data.c
            .map(
              (val, j) => `
            <div class="field" style="width:100px;">
              <label>Coef. X${j + 1}</label>
              <input type="number" step="any" data-sc="${j}" value="${val}" />
            </div>`
            )
            .join("")}
          <button class="btn btn-sm" id="btnAddSimpVar">+ Variable</button>
          <button class="btn btn-sm" id="btnAddSimpRes">+ Restricción</button>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              ${Array.from({ length: nVars }, (_, j) => `<th>X${j + 1}</th>`).join("")}
              <th>Signo</th><th>b</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${data.restricciones
              .map(
                (r, i) => `
              <tr>
                ${Array.from({ length: nVars }, (_, j) => `<td><input type="number" step="any" class="table-input" data-sa="${i}-${j}" value="${r.a[j] ?? 0}" /></td>`).join("")}
                <td>
                  <select class="table-input" data-sop="${i}">
                    <option value="<=" ${r.op === "<=" ? "selected" : ""}>≤</option>
                    <option value=">=" ${r.op === ">=" ? "selected" : ""}>≥</option>
                    <option value="=" ${r.op === "=" ? "selected" : ""}>=</option>
                  </select>
                </td>
                <td><input type="number" step="any" class="table-input" data-sb="${i}" value="${r.b}" /></td>
                <td><button class="btn btn-danger btn-sm" data-sdel="${i}">✕</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div id="simpOutput"></div>
    `;

    const computeAndRender = () => {
      const res = solveSimplex(data.tipo, data.c, data.restricciones);
      const statusMsg =
        res.status === "optimo"
          ? `✅ Solución Óptima: Z* = ${res.zOptimo}`
          : res.status === "no_acotada"
          ? "⚠ Solución Ilimitada (No Acotada)"
          : "❌ Problema Infactible (variable artificial > 0)";

      $("#simpOutput").innerHTML = `
        <div class="stat-card" style="margin-bottom:14px;">
          <div class="stat-value" style="font-size:1.25rem; color:${res.status === "optimo" ? "#6ee7b7" : "#fca5a5"};">${statusMsg}</div>
          <div style="margin-top:6px; font-size:0.9rem; color:#cbd5e1;">
            Variables: ${Object.entries(res.solucion)
              .filter(([k]) => !k.startsWith("R"))
              .map(([k, v]) => `<strong>${k}</strong>=${v}`)
              .join(" | ")}
          </div>
        </div>

        ${res.iteraciones
          .map(
            (it) => `
          <div style="margin-bottom:16px; background:var(--bg-elevated); padding:14px; border-radius:12px; border:1px solid var(--border);">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <strong>Tabla ${it.numero} (Z = ${it.zActual})</strong>
              ${
                it.entra && it.sale
                  ? `<span class="badge badge-primary">Entra: ${it.entra} | Sale: ${it.sale} | Pivote: ${it.pivote}</span>`
                  : it.entra
                  ? `<span class="badge badge-danger">Entra: ${it.entra} — Ningún coeficiente > 0 para salir (No acotada)</span>`
                  : `<span class="badge badge-success">Condición de Optimalidad cumplida</span>`
              }
            </div>
            <div style="overflow:auto;">
              <table class="data-table">
                <thead>
                  <tr><th>Base</th>${it.colNames.map((n, cIdx) => `<th style="${cIdx === it.enterCol ? "background:rgba(99,102,241,0.35);" : ""}">${n}</th>`).join("")}<th>R</th><th>Razón R/aᵢₖ</th></tr>
                </thead>
                <tbody>
                  ${it.rows
                    .map(
                      (row, rIdx) => `
                    <tr style="${rIdx === it.leaveRow ? "background:rgba(239,68,68,0.12);" : ""}">
                      <td><strong>${it.basisNames[rIdx]}</strong></td>
                      ${row
                        .map((val, cIdx) => {
                          const isPivot = rIdx === it.leaveRow && cIdx === it.enterCol;
                          const isEnterCol = cIdx === it.enterCol && cIdx < it.colNames.length;
                          const fmt = Math.abs(val) > 9000 ? (val > 0 ? "M" : "-M") : Number(val.toFixed(2));
                          return `<td style="${isPivot ? "background:#2563eb; color:#fff; font-weight:800; border-radius:6px;" : isEnterCol ? "background:rgba(99,102,241,0.12);" : ""}">${fmt}</td>`;
                        })
                        .join("")}
                      <td style="color:#94a3b8;">${it.razones[rIdx]}</td>
                    </tr>`
                    )
                    .join("")}
                  <tr style="background:rgba(99,102,241,0.14);">
                    <td><strong>Z</strong></td>
                    ${it.zRow.map((val) => `<td>${Math.abs(val) > 9000 ? "~M" : Number(val.toFixed(2))}</td>`).join("")}
                    <td>—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>`
          )
          .join("")}
      `;
      return res;
    };

    const lastRes = computeAndRender();

    $("#simpTipo").addEventListener("change", (e) => (data.tipo = e.target.value));
    panel.querySelectorAll("[data-sc]").forEach((inp) =>
      inp.addEventListener("input", () => (data.c[Number(inp.dataset.sc)] = Number(inp.value)))
    );
    panel.querySelectorAll("[data-sa]").forEach((inp) =>
      inp.addEventListener("input", () => {
        const [i, j] = inp.dataset.sa.split("-").map(Number);
        data.restricciones[i].a[j] = Number(inp.value);
      })
    );
    panel.querySelectorAll("[data-sop]").forEach((sel) =>
      sel.addEventListener("change", () => (data.restricciones[Number(sel.dataset.sop)].op = sel.value))
    );
    panel.querySelectorAll("[data-sb]").forEach((inp) =>
      inp.addEventListener("input", () => (data.restricciones[Number(inp.dataset.sb)].b = Number(inp.value)))
    );
    panel.querySelectorAll("[data-sdel]").forEach((b) =>
      b.addEventListener("click", () => {
        data.restricciones.splice(Number(b.dataset.sdel), 1);
        draw();
      })
    );
    $("#btnAddSimpVar").addEventListener("click", () => {
      data.c.push(1);
      data.restricciones.forEach((r) => r.a.push(0));
      draw();
    });
    $("#btnAddSimpRes").addEventListener("click", () => {
      data.restricciones.push({ a: new Array(data.c.length).fill(1), op: "<=", b: 10 });
      draw();
    });
    $("#simpPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.simplex[presetKey]);
      draw();
    });
    $("#btnRunSimp").addEventListener("click", computeAndRender);
    $("#btnSaveSimp").addEventListener("click", () => saveSimToTurso("simplex", data.titulo || "Simplex", data, lastRes));
  };
  draw();
}

// --- Lab 4: Transporte + Red Bipartita + Tablas MODI ---
function mountTransporteSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.transporte[state.simPreset] ? state.simPreset : "fabricas_3x5";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.transporte[presetKey]);
  let metodo = "vogel";

  const draw = () => {
    const m = data.ofertas.length;
    const n = data.demandas.length;
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Transporte: Noroeste, Costo Mínimo, Vogel + MODI + Red de Flujo</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Visualiza los envíos entre fuentes y destinos, uᵢ/vⱼ y costos marginales Δᵢⱼ.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="trPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.transporte)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <select id="trMetodo" class="table-input" style="width:auto;">
            <option value="vogel" ${metodo === "vogel" ? "selected" : ""}>Inicial: Vogel</option>
            <option value="costo_minimo" ${metodo === "costo_minimo" ? "selected" : ""}>Inicial: Costo Mínimo</option>
            <option value="noroeste" ${metodo === "noroeste" ? "selected" : ""}>Inicial: Esquina Noroeste</option>
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunTr">▶ Optimizar</button>
          <button class="btn btn-sm" id="btnSaveTr">💾 Guardar</button>
        </div>
      </div>

      <div style="overflow:auto; margin-bottom:16px;">
        <table class="data-table">
          <thead>
            <tr><th>Origen \\ Destino</th>${Array.from({ length: n }, (_, j) => `<th>D${j + 1}</th>`).join("")}<th>Oferta (aᵢ)</th></tr>
          </thead>
          <tbody>
            ${Array.from({ length: m }, (_, i) => `
              <tr>
                <td><strong>F${i + 1}</strong></td>
                ${Array.from({ length: n }, (_, j) => `<td><input type="number" class="table-input" data-tc="${i}-${j}" value="${data.costos[i][j]}" /></td>`).join("")}
                <td><input type="number" class="table-input" data-to="${i}" value="${data.ofertas[i]}" /></td>
              </tr>`).join("")}
            <tr>
              <td><strong>Demanda (bⱼ)</strong></td>
              ${Array.from({ length: n }, (_, j) => `<td><input type="number" class="table-input" data-td="${j}" value="${data.demandas[j]}" /></td>`).join("")}
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="trOutput"></div>
    `;

    const computeAndRender = () => {
      const res = solveTransport(data.ofertas, data.demandas, data.costos, metodo);
      $("#trOutput").innerHTML = `
        <div class="stats-grid" style="margin-bottom:14px;">
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Costo Inicial (${metodo})</div>
            <div class="stat-value" style="font-size:1.35rem;">$${res.zInicial}</div>
          </div>
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Costo Óptimo Final (MODI)</div>
            <div class="stat-value" style="font-size:1.35rem; color:#6ee7b7;">$${res.zOptimo}</div>
          </div>
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Equilibrio</div>
            <div style="font-weight:600; margin-top:6px;">${res.ficticio || "Mercado Perfecto (Oferta = Demanda)"}</div>
          </div>
        </div>

        <div class="sim-grid">
          <div class="svg-canvas">${renderTransportNetworkSvg(res)}</div>
          <div style="overflow:auto;">
            <h4>Matriz Final de Envíos y Multiplicadores MODI</h4>
            <table class="data-table">
              <thead>
                <tr><th>F \\ D</th>${res.demandas.map((_, j) => `<th>D${j + 1} (v=${res.pasosModi.at(-1)?.v[j]})</th>`).join("")}<th>uᵢ</th></tr>
              </thead>
              <tbody>
                ${res.allocOptima
                  .map(
                    (row, i) => `
                  <tr>
                    <td><strong>F${i + 1}</strong></td>
                    ${row
                      .map(
                        (val, j) => `
                      <td style="${val !== null ? "background:rgba(16,185,129,0.18); font-weight:700;" : "color:var(--text-muted);"}">
                        ${val !== null ? `${val}u (c=${res.costos[i][j]})` : `Δ=${res.pasosModi.at(-1)?.deltas[i][j]}`}
                      </td>`
                      )
                      .join("")}
                    <td><strong>${res.pasosModi.at(-1)?.u[i]}</strong></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return res;
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-tc]").forEach((inp) =>
      inp.addEventListener("input", () => {
        const [i, j] = inp.dataset.tc.split("-").map(Number);
        data.costos[i][j] = Number(inp.value);
      })
    );
    panel.querySelectorAll("[data-to]").forEach((inp) =>
      inp.addEventListener("input", () => (data.ofertas[Number(inp.dataset.to)] = Number(inp.value)))
    );
    panel.querySelectorAll("[data-td]").forEach((inp) =>
      inp.addEventListener("input", () => (data.demandas[Number(inp.dataset.td)] = Number(inp.value)))
    );
    $("#trPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.transporte[presetKey]);
      draw();
    });
    $("#trMetodo").addEventListener("change", (e) => {
      metodo = e.target.value;
      computeAndRender();
    });
    $("#btnRunTr").addEventListener("click", computeAndRender);
    $("#btnSaveTr").addEventListener("click", () => saveSimToTurso("transporte", data.titulo || "Transporte MODI", data, lastRes));
  };
  draw();
}

// --- Lab 5: Método Húngaro con Matrices Paso a Paso ---
function mountHungaroSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.hungaro[state.simPreset] ? state.simPreset : "maquinas_4x4";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.hungaro[presetKey]);

  const draw = () => {
    const n = data.matriz.length;
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Modelo de Asignación — Método Húngaro Paso a Paso</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Visualiza la resta por filas, por columnas, ajustes por líneas y asignación óptima 1 a 1.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="hunPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.hungaro)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <select id="hunTipo" class="table-input" style="width:auto;">
            <option value="min" ${!data.isMax ? "selected" : ""}>Minimizar Costo</option>
            <option value="max" ${data.isMax ? "selected" : ""}>Maximizar Beneficio</option>
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunHun">▶ Resolver</button>
          <button class="btn btn-sm" id="btnSaveHun">💾 Guardar</button>
        </div>
      </div>

      <div class="sim-grid">
        <div>
          <strong>Matriz de Costos / Beneficios</strong>
          <table class="data-table">
            <thead><tr><th>Recurso \\ Tarea</th>${Array.from({ length: n }, (_, j) => `<th>T${j + 1}</th>`).join("")}</tr></thead>
            <tbody>
              ${data.matriz
                .map(
                  (row, i) => `
                <tr>
                  <td><strong>R${i + 1}</strong></td>
                  ${row.map((v, j) => `<td><input type="number" class="table-input" data-hm="${i}-${j}" value="${v}" /></td>`).join("")}
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div id="hunOutput"></div>
      </div>
    `;

    const miniMatHtml = (title, mat, highlights = []) => {
      const hl = new Set(highlights.map((a) => `${a.fila - 1}-${a.col - 1}`));
      return `
        <div class="mini-card">
          <strong>${title}</strong>
          <table class="data-table">
            <tbody>
              ${mat
                .map(
                  (row, i) =>
                    `<tr>${row
                      .map(
                        (v, j) =>
                          `<td style="${hl.has(`${i}-${j}`) ? "background:rgba(16,185,129,0.3); color:#6ee7b7; font-weight:800;" : v === 0 ? "color:#fde047;" : ""}">${v}</td>`
                      )
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
    };

    const computeAndRender = () => {
      const res = solveHungarian(data.matriz, data.isMax);
      $("#hunOutput").innerHTML = `
        <div class="stat-card" style="margin-bottom:12px;">
          <div class="stat-label">${data.isMax ? "Beneficio Máximo Total" : "Costo Mínimo Total"}</div>
          <div class="stat-value" style="color:#6ee7b7;">${res.total}</div>
          <div class="xp-next">${res.asignaciones.map((a) => `R${a.fila}→T${a.col} (${a.costo})`).join(" | ")}</div>
        </div>
        <div class="mini-cards-grid">
          ${miniMatHtml("1. Tras resta por filas", res.trasRestaFila)}
          ${miniMatHtml("2. Tras resta por columnas", res.trasRestaCol)}
          ${miniMatHtml("3. Matriz Final (Ceros asignados ⭐)", res.matrizFinal, res.asignaciones)}
        </div>
      `;
      return res;
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-hm]").forEach((inp) =>
      inp.addEventListener("input", () => {
        const [i, j] = inp.dataset.hm.split("-").map(Number);
        data.matriz[i][j] = Number(inp.value);
      })
    );
    $("#hunPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.hungaro[presetKey]);
      draw();
    });
    $("#hunTipo").addEventListener("change", (e) => {
      data.isMax = e.target.value === "max";
      computeAndRender();
    });
    $("#btnRunHun").addEventListener("click", computeAndRender);
    $("#btnSaveHun").addEventListener("click", () => saveSimToTurso("hungaro", data.titulo || "Método Húngaro", data, lastRes));
  };
  draw();
}

// --- Lab 6: Modelos de Redes (Módulo 7) ---
function mountRedesSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.redes[state.simPreset] ? state.simPreset : "rentcar";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.redes[presetKey]);

  const draw = () => {
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Modelos de Redes: Ruta Más Corta, Árbol de Expansión Mínima y Flujo Máximo</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Edita capacidades/costos de los arcos y visualiza el grafo óptimo del PDF.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="netPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.redes)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <button class="btn btn-primary btn-sm" id="btnRunNet">▶ Resolver Red</button>
          <button class="btn btn-sm" id="btnSaveNet">💾 Guardar</button>
        </div>
      </div>

      <div class="sim-grid">
        <div>
          <strong>Arcos de la Red (${data.algoritmo.replace("_", " ")})</strong>
          <table class="data-table">
            <thead><tr><th>Desde</th><th>Hacia</th><th>${data.algoritmo === "flujo_maximo" ? "Capacidad" : "Costo / Distancia"}</th></tr></thead>
            <tbody>
              ${data.arcos
                .map(
                  (e, idx) => `
                <tr>
                  <td>Nodo ${e.u}</td>
                  <td>Nodo ${e.v}</td>
                  <td><input type="number" step="any" class="table-input" data-nw="${idx}" value="${e.w}" /></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div id="netOutput"></div>
      </div>
    `;

    const computeAndRender = () => {
      const res = solveNetworkProblem(data);
      const label =
        data.algoritmo === "flujo_maximo"
          ? `Flujo Máximo (${data.origen} → ${data.destino}): ${res.total}`
          : data.algoritmo === "arbol_minimo"
          ? `Longitud Mínima Total del Árbol: ${res.total}`
          : `Costo Mínimo (${res.rutaNodos.join(" → ")}): $${res.total}`;

      $("#netOutput").innerHTML = `
        <div class="stat-card" style="margin-bottom:12px;">
          <div class="stat-value" style="font-size:1.25rem; color:#6ee7b7;">${label}</div>
        </div>
        <div class="svg-canvas">${renderNetworkProblemSvg(data, res)}</div>
        <div class="example-box" style="margin-top:12px;">
          <strong>Pasos del Algoritmo:</strong>
          <ul class="content-list" style="margin-top:6px;">
            ${res.pasos.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `;
      return res;
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-nw]").forEach((inp) =>
      inp.addEventListener("input", () => (data.arcos[Number(inp.dataset.nw)].w = Number(inp.value)))
    );
    $("#netPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.redes[presetKey]);
      draw();
    });
    $("#btnRunNet").addEventListener("click", computeAndRender);
    $("#btnSaveNet").addEventListener("click", () => saveSimToTurso("redes", data.titulo || "Red", data, lastRes));
  };
  draw();
}

// --- Lab 7: Inventarios + Curvas de Costo + Descuentos + Campana Normal ---
function mountInventarioSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.inventario[state.simPreset] ? state.simPreset : "veinteluces";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.inventario[presetKey]);

  const draw = () => {
    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Inventarios: EOQ, Descuentos, POQ y Probabilístico</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Gráficos en vivo: Diente de Sierra, Curvas de Costo (Q*) y Campana Normal.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="invPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.inventario)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <select id="invModo" class="table-input" style="width:auto;">
            <option value="eoq" ${data.modo === "eoq" ? "selected" : ""}>EOQ Clásico</option>
            <option value="descuentos" ${data.modo === "descuentos" ? "selected" : ""}>EOQ Descuentos</option>
            <option value="poq" ${data.modo === "poq" ? "selected" : ""}>POQ / EPQ (Producción)</option>
            <option value="prob" ${data.modo === "prob" ? "selected" : ""}>EOQ Probabilístico</option>
          </select>
          <button class="btn btn-sm" id="btnSaveInv">💾 Guardar</button>
        </div>
      </div>

      <div class="sim-grid">
        <div>
          <div class="form-grid">
            <div class="field"><label>Demanda anual (D)</label><input type="number" step="any" data-iv="D" value="${data.D}" /></div>
            <div class="field"><label>Costo pedir (S / K)</label><input type="number" step="any" data-iv="S" value="${data.S}" /></div>
            <div class="field"><label>Mantener anual (H / G)</label><input type="number" step="any" data-iv="H" value="${data.H}" /></div>
            <div class="field"><label>Costo unitario (C)</label><input type="number" step="any" data-iv="C" value="${data.C}" /></div>
            <div class="field"><label>Días trabajo/año</label><input type="number" step="any" data-iv="diasAnio" value="${data.diasAnio}" /></div>
            <div class="field"><label>Lead Time L (días)</label><input type="number" step="any" data-iv="L" value="${data.L}" /></div>
            ${data.modo === "poq" ? `<div class="field"><label>Tasa producción diaria (p)</label><input type="number" step="any" data-iv="p" value="${data.p}" /></div>` : ""}
            ${data.modo === "descuentos" ? `<div class="field"><label>% Mantener (i %)</label><input type="number" step="any" data-iv="iPct" value="${data.iPct || 10}" /></div>` : ""}
            ${
              data.modo === "prob"
                ? `
              <div class="field"><label>Desv. Estándar anual (σ)</label><input type="number" step="any" data-iv="sigma" value="${data.sigma}" /></div>
              <div class="field">
                <label>Nivel de Servicio</label>
                <select data-iv="nivelServicio">
                  <option value="0.9" ${data.nivelServicio === 0.9 ? "selected" : ""}>90% (z=1.28)</option>
                  <option value="0.93" ${data.nivelServicio === 0.93 ? "selected" : ""}>93% (z=1.48)</option>
                  <option value="0.95" ${data.nivelServicio === 0.95 ? "selected" : ""}>95% (z=1.64)</option>
                  <option value="0.99" ${data.nivelServicio === 0.99 ? "selected" : ""}>99% (z=2.33)</option>
                </select>
              </div>`
                : ""
            }
          </div>
          ${
            data.modo === "descuentos"
              ? `
            <div style="margin-top:14px;">
              <strong>Tramos de Descuento por Cantidad</strong>
              <table class="data-table">
                <thead><tr><th>Mín</th><th>Máx</th><th>Precio Unitario</th></tr></thead>
                <tbody>
                  ${(data.tramos || [])
                    .map(
                      (t, i) => `
                    <tr>
                      <td><input type="number" class="table-input" data-trm="${i}-min" value="${t.min}" /></td>
                      <td><input type="number" class="table-input" data-trm="${i}-max" value="${t.max}" /></td>
                      <td><input type="number" step="any" class="table-input" data-trm="${i}-precio" value="${t.precio}" /></td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
              : ""
          }
        </div>
        <div id="invOutput"></div>
      </div>
    `;

    const computeAndRender = () => {
      const res = solveInventory(data);
      $("#invOutput").innerHTML = `
        <div class="inv-metrics-grid">
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Lote Óptimo Q*</div>
            <div class="stat-value" style="font-size:1.3rem; color:#6ee7b7;">${res.Q}</div>
          </div>
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">Punto Reorden R</div>
            <div class="stat-value" style="font-size:1.3rem; color:#fcd34d;">${res.R}</div>
          </div>
          <div class="stat-card" style="padding:12px;">
            <div class="stat-label">${data.modo === "descuentos" ? "Costo Total Anual" : "Costo Gestión/Año"}</div>
            <div class="stat-value" style="font-size:1.25rem;">$${data.modo === "descuentos" ? res.costoTotalConCompra.toLocaleString() : res.costoInventarioTotal}</div>
          </div>
        </div>
        <div class="svg-canvas">${renderSawtoothSvg(res, data.modo)}</div>
        <div class="svg-canvas" style="margin-top:10px;">
          ${data.modo === "prob" ? renderNormalCurveSvg(res) : renderEoqCostCurvesSvg(data, res)}
        </div>
        ${
          res.tramosEval
            ? `
          <table class="data-table" style="margin-top:10px;">
            <thead><tr><th>Tramo</th><th>Rango</th><th>Precio</th><th>Q calc</th><th>Q final</th><th>Nota</th><th>Costo Total</th></tr></thead>
            <tbody>
              ${res.tramosEval
                .map(
                  (t) => `
                <tr class="${t.tramo === res.mejorTramo.tramo ? "critical-row" : ""}">
                  <td>${t.tramo}</td><td>${t.rango}</td><td>$${t.precio}</td><td>${t.qCalc}</td><td><strong>${t.qFinal}</strong></td><td>${t.nota}</td><td><strong>$${t.ct.toLocaleString()}</strong></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>`
            : `
          <div class="inv-charts-grid" style="margin-top:10px; font-size:0.86rem; color:#cbd5e1; gap:6px;">
            <div>Pedidos al año (N): <strong>${res.N}</strong></div>
            <div>Ciclo entre pedidos (T): <strong>${res.T} días</strong></div>
            <div>Demanda diaria (d): <strong>${res.d} u/día</strong></div>
            <div>Stock Seguridad (SS): <strong>${res.SS} u</strong></div>
            <div>Costo ordenar: <strong>$${res.costoOrdenar}</strong></div>
            <div>Costo mantener: <strong>$${res.costoMantener}</strong></div>
          </div>`
        }
      `;
      return res;
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-iv]").forEach((inp) => {
      inp.addEventListener("input", () => {
        data[inp.dataset.iv] = Number(inp.value);
        computeAndRender();
      });
    });
    panel.querySelectorAll("[data-trm]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [idx, field] = inp.dataset.trm.split("-");
        data.tramos[Number(idx)][field] = Number(inp.value);
        computeAndRender();
      });
    });
    $("#invPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.inventario[presetKey]);
      draw();
    });
    $("#invModo").addEventListener("change", (e) => {
      data.modo = e.target.value;
      draw();
    });
    $("#btnSaveInv").addEventListener("click", () => saveSimToTurso("inventario", data.titulo || "Modelo Inventario", data, lastRes));
  };
  draw();
}

// --- Lab 8: Teoría de Decisiones & Matriz Tipo-L por Pares ---
function mountDecisionesSim(panel) {
  let presetKey = typeof state.simPreset === "string" && PRESETS.decisiones[state.simPreset] ? state.simPreset : "voceador_periodicos";
  let data = state.simPreset?.customData
    ? structuredClone(state.simPreset.customData)
    : structuredClone(PRESETS.decisiones[presetKey]);

  const draw = () => {
    const esPares = presetKey === "pares_proveedores" || Boolean(data.opciones);

    if (esPares) {
      const opts = data.opciones;
      panel.innerHTML = `
        <div class="sim-toolbar">
          <div>
            <h3>Matriz de Comparación por Pares (Tipo-L)</h3>
            <span style="font-size:0.84rem; color:var(--text-muted);">Escala: 0 (sin dif.), 1 (algo sup.), 2 (bastante sup.), 3 (muy sup.). Ej: A/2 o C/1.</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <select id="decPreset" class="table-input" style="width:auto;">
              ${Object.entries(PRESETS.decisiones)
                .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
                .join("")}
            </select>
            <button class="btn btn-sm" id="btnSaveDec">💾 Guardar</button>
          </div>
        </div>
        <div class="sim-grid">
          <div style="overflow:auto;">
            <table class="data-table">
              <thead>
                <tr><th>Criterio</th>${opts.map((o) => `<th>${o.id}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${opts
                  .map(
                    (o, i) => `
                  <tr>
                    <td style="text-align:left;"><strong>${o.id}.</strong> ${o.nombre}</td>
                    ${opts
                      .map((o2, j) => {
                        if (j <= i) return `<td style="background:#0b1120; color:#475569;">—</td>`;
                        const key = `${i}-${j}`;
                        return `<td><input class="table-input" style="width:62px; text-align:center;" data-pair="${key}" value="${data.pares[key] || "0"}" /></td>`;
                      })
                      .join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div id="paresOut"></div>
        </div>
      `;

      const computePares = () => {
        const res = solvePairwise(data.opciones, data.pares);
        $("#paresOut").innerHTML = `
          <div class="svg-canvas" style="margin-bottom:12px;">
            ${renderBarChartSvg(
              res.ranking.map((r) => ({ label: `${r.id}. ${r.nombre}`, value: r.porcentaje, display: `${r.porcentaje}% (${r.puntos} pts)` })),
              `Priorización Relativa (Total = ${res.totalPuntos} puntos)`
            )}
          </div>
          <table class="data-table">
            <thead><tr><th>Opción</th><th>Puntuación</th><th>Porcentaje (%)</th></tr></thead>
            <tbody>
              ${res.ranking.map((r) => `<tr><td style="text-align:left;"><strong>${r.id}. ${r.nombre}</strong></td><td>${r.puntos}</td><td><strong>${r.porcentaje}%</strong></td></tr>`).join("")}
            </tbody>
          </table>
        `;
        return res;
      };
      const lastRes = computePares();
      panel.querySelectorAll("[data-pair]").forEach((inp) =>
        inp.addEventListener("input", () => {
          data.pares[inp.dataset.pair] = inp.value;
          computePares();
        })
      );
      $("#decPreset").addEventListener("change", (e) => {
        presetKey = e.target.value;
        data = structuredClone(PRESETS.decisiones[presetKey]);
        draw();
      });
      $("#btnSaveDec").addEventListener("click", () => saveSimToTurso("decisiones", data.titulo || "Comparación Pares", data, lastRes));
      return;
    }

    panel.innerHTML = `
      <div class="sim-toolbar">
        <div>
          <h3>Teoría de Decisiones: Incertidumbre, Riesgo, Arrepentimiento y VEIPER</h3>
          <span style="font-size:0.84rem; color:var(--text-muted);">Calcula Maximin, Maximax, Arrepentimiento Minimax, Hurwicz, Laplace, Valor Esperado y gráfico comparativo.</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="decPreset" class="table-input" style="width:auto;">
            ${Object.entries(PRESETS.decisiones)
              .map(([k, v]) => `<option value="${k}" ${k === presetKey ? "selected" : ""}>${v.titulo}</option>`)
              .join("")}
          </select>
          <div style="display:flex; align-items:center; gap:6px;">
            <label style="font-size:0.8rem;">α (Hurwicz):</label>
            <input type="number" min="0" max="1" step="0.1" id="decAlpha" value="${data.alpha}" class="table-input" style="width:70px;" />
          </div>
          <button class="btn btn-sm" id="btnSaveDec">💾 Guardar</button>
        </div>
      </div>

      <div style="overflow:auto; margin-bottom:16px;">
        <table class="data-table">
          <thead>
            <tr><th>Alternativa \\ Estado</th>${data.estados.map((e) => `<th>${e}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${data.alternativas
              .map(
                (alt, i) => `
              <tr>
                <td><strong>${alt}</strong></td>
                ${data.pagos[i]
                  .map((val, j) => `<td><input type="number" step="any" class="table-input" data-dp="${i}-${j}" value="${val}" /></td>`)
                  .join("")}
              </tr>`
              )
              .join("")}
            <tr>
              <td><strong>Probabilidad P(Eⱼ)</strong></td>
              ${data.probs
                .map((p, j) => `<td><input type="number" step="0.05" class="table-input" data-dpr="${j}" value="${p}" /></td>`)
                .join("")}
            </tr>
          </tbody>
        </table>
      </div>
      <div id="decOutput"></div>
    `;

    const computeAndRender = () => {
      const res = solveDecisionMatrix(data.alternativas, data.estados, data.pagos, data.probs, data.alpha);
      const c = res.criterios;
      $("#decOutput").innerHTML = `
        <div class="mini-cards-grid" style="margin-bottom:16px;">
          <div class="mini-card"><strong>Maximin (Pesimista)</strong>${c.maximin.nombre} (${c.maximin.min})</div>
          <div class="mini-card"><strong>Maximax (Optimista)</strong>${c.maximax.nombre} (${c.maximax.max})</div>
          <div class="mini-card"><strong>Minimax Arrepentimiento</strong>${c.minimaxRegret.nombre} (Costo op.: ${c.minimaxRegret.maxRegret})</div>
          <div class="mini-card"><strong>Hurwicz (α=${data.alpha})</strong>${c.hurwiczBest.nombre} (${c.hurwiczBest.hurwicz})</div>
          <div class="mini-card"><strong>Valor Esperado (Riesgo)</strong>${c.veBest.nombre} (VE = ${c.veBest.ve})</div>
          <div class="mini-card"><strong>VEIPER</strong>${c.veiper} (VEIP = ${c.veip})</div>
        </div>
        <div class="sim-grid">
          <div class="svg-canvas">
            ${renderBarChartSvg(
              res.filas.map((f) => ({ label: f.nombre, value: Math.max(0, f.ve), display: `VE: ${f.ve} | Min: ${f.min}` })),
              "Comparación de Valor Esperado por Alternativa"
            )}
          </div>
          <div style="overflow:auto;">
            <strong>Matriz de Costo de Oportunidad (Arrepentimiento)</strong>
            <table class="data-table">
              <thead><tr><th>Alt.</th>${data.estados.map((e) => `<th>${e}</th>`).join("")}<th>Máx Arrep.</th></tr></thead>
              <tbody>
                ${res.arrepentimiento
                  .map(
                    (row, i) => `
                  <tr>
                    <td><strong>${data.alternativas[i]}</strong></td>
                    ${row.map((v) => `<td>${v}</td>`).join("")}
                    <td><strong>${res.filas[i].maxRegret}</strong></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return res;
    };

    const lastRes = computeAndRender();

    panel.querySelectorAll("[data-dp]").forEach((inp) =>
      inp.addEventListener("input", () => {
        const [i, j] = inp.dataset.dp.split("-").map(Number);
        data.pagos[i][j] = Number(inp.value);
        computeAndRender();
      })
    );
    panel.querySelectorAll("[data-dpr]").forEach((inp) =>
      inp.addEventListener("input", () => {
        data.probs[Number(inp.dataset.dpr)] = Number(inp.value);
        computeAndRender();
      })
    );
    $("#decAlpha").addEventListener("input", (e) => {
      data.alpha = Number(e.target.value);
      computeAndRender();
    });
    $("#decPreset").addEventListener("change", (e) => {
      presetKey = e.target.value;
      data = structuredClone(PRESETS.decisiones[presetKey]);
      draw();
    });
    $("#btnSaveDec").addEventListener("click", () => saveSimToTurso("decisiones", data.titulo || "Matriz Decisiones", data, lastRes));
  };
  draw();
}

// ==========================================
// 4. QUIZ ADAPTATIVO
// ==========================================
async function renderQuizSetup(moduloSlug = "todos") {
  viewContainer.innerHTML = `
    <div class="quiz-card">
      <h2>🎯 Quiz Adaptativo + Generador Dinámico</h2>
      <p style="color:var(--text-muted); margin-top:6px;">
        Combina preguntas conceptuales del PDF con ejercicios numéricos generados dinámicamente con nuevos valores cada vez.
      </p>
      <div class="form-grid" style="margin:18px 0;">
        <div class="field">
          <label>Módulo</label>
          <select id="qMod">
            <option value="todos">Todos los módulos (Simulacro Mixto)</option>
            ${state.modulos
              .map((m) => `<option value="${m.slug}" ${m.slug === moduloSlug ? "selected" : ""}>${m.orden}. ${m.titulo}</option>`)
              .join("")}
          </select>
        </div>
        <div class="field">
          <label>Dificultad</label>
          <select id="qDif">
            <option value="todas">Todas</option>
            <option value="basico">Básico</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </select>
        </div>
        <div class="field">
          <label>Cantidad</label>
          <select id="qLim">
            <option value="5">5 preguntas</option>
            <option value="8" selected>8 preguntas</option>
            <option value="12">12 preguntas</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary" id="btnStartQuiz">Comenzar Evaluación</button>
    </div>
  `;

  $("#btnStartQuiz").addEventListener("click", async () => {
    const m = $("#qMod").value;
    const d = $("#qDif").value;
    const l = $("#qLim").value;
    const preguntas = await api(`/api/quiz?moduloSlug=${m}&dificultad=${d}&limite=${l}&incluirDinamicas=true`);
    if (!preguntas.length) {
      toast("No hay preguntas con ese filtro; prueba con 'Todas'.");
      return;
    }
    state.quiz = { preguntas, idx: 0, aciertos: 0, respondida: false };
    renderQuizQuestion();
  });
}

function renderQuizQuestion() {
  const { preguntas, idx, aciertos } = state.quiz;
  if (idx >= preguntas.length) {
    const pct = Math.round((aciertos / preguntas.length) * 100);
    viewContainer.innerHTML = `
      <div class="quiz-card" style="text-align:center;">
        <h2>🏁 ¡Evaluación Completada!</h2>
        <div class="stat-value" style="font-size:3rem; color:#6ee7b7; margin:16px 0;">${aciertos} / ${preguntas.length} (${pct}%)</div>
        <p style="color:var(--text-muted); margin-bottom:20px;">Todos tus resultados quedaron guardados en Turso.</p>
        <div style="display:flex; gap:10px; justify-content:center;">
          <button class="btn btn-primary" id="btnRetryQuiz">Nuevo Quiz Dinámico</button>
          <button class="btn" id="btnBackDash">Volver al Panel</button>
        </div>
      </div>
    `;
    $("#btnRetryQuiz").addEventListener("click", () => renderQuizSetup());
    $("#btnBackDash").addEventListener("click", () => navigate("dashboard"));
    return;
  }

  const p = preguntas[idx];
  viewContainer.innerHTML = `
    <div class="quiz-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
        <span class="badge badge-primary">Pregunta ${idx + 1} de ${preguntas.length}</span>
        <div style="display:flex; gap:6px;">
          ${p.esDinamica ? `<span class="badge badge-warning">⚡ Generada Dinámicamente</span>` : ""}
          <span class="badge">${p.dificultad.toUpperCase()}</span>
        </div>
      </div>
      <h3 style="margin-bottom:14px;">${p.enunciado}</h3>
      ${p.formulaRelacionada ? `<div class="formula-box">Referencia: ${p.formulaRelacionada}</div>` : ""}
      <div id="qOptions">
        ${p.opciones.map((op, i) => `<button class="option-btn" data-op="${i}">${op}</button>`).join("")}
      </div>
      <div id="qFeedback" style="margin-top:16px;"></div>
    </div>
  `;

  viewContainer.querySelectorAll("[data-op]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (state.quiz.respondida) return;
      state.quiz.respondida = true;
      const chosen = p.opciones[Number(btn.dataset.op)];
      const ok = chosen === p.respuestaCorrecta;
      if (ok) state.quiz.aciertos++;

      viewContainer.querySelectorAll("[data-op]").forEach((b) => {
        b.disabled = true;
        const val = p.opciones[Number(b.dataset.op)];
        if (val === p.respuestaCorrecta) b.classList.add("correct");
        else if (b === btn && !ok) b.classList.add("wrong");
      });

      const res = await api("/api/quiz/responder", {
        method: "POST",
        body: JSON.stringify({
          usuarioId: state.usuario.id,
          preguntaId: p.esDinamica ? null : p.id,
          moduloId: p.moduloId,
          moduloSlug: p.moduloSlug,
          esCorrecta: ok,
          respuestaUsuario: chosen,
        }),
      });
      if (res.usuario) {
        state.usuario = res.usuario;
        updateUserUI();
      }
      await refreshUserAndModules();

      $("#qFeedback").innerHTML = `
        <div class="example-box" style="border-color:${ok ? "var(--accent)" : "var(--danger)"};">
          <strong>${ok ? `✅ ¡Correcto! (+${res.xpGanado} XP)` : `❌ Incorrecto (+${res.xpGanado} XP por intentar)`}</strong>
          <p style="margin-top:6px;">${p.explicacion}</p>
          <button class="btn btn-primary btn-sm" id="btnNextQ" style="margin-top:12px;">
            ${idx + 1 < preguntas.length ? "Siguiente pregunta →" : "Ver resultado final"}
          </button>
        </div>
      `;
      $("#btnNextQ").addEventListener("click", () => {
        state.quiz.idx++;
        state.quiz.respondida = false;
        renderQuizQuestion();
      });
    });
  });
}

// ==========================================
// 5. FLASHCARDS ACTIVAS
// ==========================================
async function renderFlashcardsView(moduloSlug = "todos") {
  const cards = await api(`/api/flashcards?moduloSlug=${moduloSlug}&usuarioId=${state.usuario.id}`);
  state.flashcards = { cards, idx: 0, flipped: false };

  const renderCard = () => {
    const { cards: list, idx, flipped } = state.flashcards;
    if (!list.length) {
      viewContainer.innerHTML = `<div class="quiz-card">No hay flashcards disponibles en este filtro.</div>`;
      return;
    }
    const c = list[idx];
    viewContainer.innerHTML = `
      <div style="max-width:650px; margin:0 auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <select id="fcFilter" class="table-input" style="width:auto;">
            <option value="todos">Todos los módulos (${list.length} tarjetas)</option>
            ${state.modulos.map((m) => `<option value="${m.slug}" ${m.slug === moduloSlug ? "selected" : ""}>${m.orden}. ${m.titulo}</option>`).join("")}
          </select>
          <span class="badge badge-primary">Tarjeta ${idx + 1} de ${list.length} • Dominio: ${c.nivelDominio}</span>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard-inner ${flipped ? "flipped" : ""}" id="fcCard">
            <div class="flashcard-face">
              <span class="badge">${c.modulo.icono} ${c.modulo.titulo}</span>
              <h3>${c.frente}</h3>
              <span style="font-size:0.8rem; color:var(--text-muted);">Haz clic en la tarjeta para ver la respuesta</span>
            </div>
            <div class="flashcard-face flashcard-back">
              <p>${c.reverso}</p>
              ${c.formula ? `<div class="formula-box" style="width:100%;">${c.formula}</div>` : ""}
              ${c.ejemplo ? `<div style="font-size:0.83rem; color:#cbd5e1;"><strong>Ejemplo PDF:</strong> ${c.ejemplo}</div>` : ""}
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-sm" id="fcPrev">← Anterior</button>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-danger btn-sm" data-rate="dificil">Difícil</button>
            <button class="btn btn-sm" data-rate="medio">Medio (+5 XP)</button>
            <button class="btn btn-accent btn-sm" data-rate="facil">Fácil (+8 XP)</button>
          </div>
          <button class="btn btn-sm" id="fcNext">Siguiente →</button>
        </div>
      </div>
    `;

    $("#fcCard").addEventListener("click", () => {
      state.flashcards.flipped = !state.flashcards.flipped;
      $("#fcCard").classList.toggle("flipped", state.flashcards.flipped);
    });
    $("#fcFilter").addEventListener("change", (e) => renderFlashcardsView(e.target.value));
    $("#fcPrev").addEventListener("click", () => {
      state.flashcards.idx = (idx - 1 + list.length) % list.length;
      state.flashcards.flipped = false;
      renderCard();
    });
    $("#fcNext").addEventListener("click", () => {
      state.flashcards.idx = (idx + 1) % list.length;
      state.flashcards.flipped = false;
      renderCard();
    });
    viewContainer.querySelectorAll("[data-rate]").forEach((b) => {
      b.addEventListener("click", async () => {
        const rate = b.dataset.rate;
        const res = await api("/api/flashcards/repasar", {
          method: "POST",
          body: JSON.stringify({
            usuarioId: state.usuario.id,
            flashcardId: c.id,
            nivelDominio: rate,
          }),
        });
        c.nivelDominio = rate;
        toast(`Repaso guardado (+${res.xpGanado} XP)`);
        await refreshUserAndModules();
        state.flashcards.idx = (idx + 1) % list.length;
        state.flashcards.flipped = false;
        renderCard();
      });
    });
  };
  renderCard();
}

// ==========================================
// 6. TUTOR INTELIGENTE DE ESTUDIO
// ==========================================
function renderTutorView(initialQuery = "") {
  const sugerencias = [
    "¿Cómo calcular la holgura en CPM?",
    "Diferencia entre PERT y Gantt",
    "Método de la M Grande",
    "Método Vogel y MODI",
    "Método Húngaro minimización",
    "Fórmula EOQ y POQ",
    "Ruta más corta RentCar",
    "VEIPER y Maximin",
    "Matriz comparación por pares",
  ];

  viewContainer.innerHTML = `
    <div class="tutor-box">
      <h2>🤖 Tutor Contextual de Investigación Operativa</h2>
      <p style="color:var(--text-muted); margin-top:4px;">
        Consulta cualquier concepto, fórmula o ejercicio de las 233 páginas del PDF almacenadas en Turso.
      </p>
      <div style="display:flex; gap:10px; margin-top:14px;">
        <input id="tutorInput" class="table-input" style="padding:12px;" value="${initialQuery}" placeholder="Ej: ¿Cuándo se usa el método de Dos Fases o Simplex Dual?" />
        <button class="btn btn-primary" id="tutorAskBtn">Consultar</button>
      </div>
      <div class="chip-row">
        ${sugerencias.map((s) => `<button class="chip" data-tq="${s}">${s}</button>`).join("")}
      </div>
      <div id="tutorResults" style="margin-top:18px;"></div>
    </div>
  `;

  const runSearch = async (q) => {
    if (!q.trim()) return;
    const data = await api(`/api/tutor/buscar?q=${encodeURIComponent(q)}`);
    const box = $("#tutorResults");
    if (!data.resultados.length) {
      box.innerHTML = `<div class="stat-card">No encontré coincidencias exactas para "<strong>${q}</strong>". Intenta con palabras como: <em>simplex, pert, holgura, eoq, vogel, húngaro, redes, veiper, entera</em>.</div>`;
      return;
    }

    box.innerHTML = data.resultados
      .map(
        (r, i) => `
      <div class="example-box" style="margin-top:${i === 0 ? "0" : "14px"};">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="badge badge-primary">${r.icono} ${r.moduloTitulo}</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-sm" data-jump-mod="${r.moduloSlug}">📖 Ir al Módulo</button>
            ${
              r.simuladorTipo
                ? `<button class="btn btn-primary btn-sm" data-jump-sim="${r.simuladorTipo}" data-jump-preset="${r.simuladorPreset || ""}">🧪 Abrir Simulador</button>`
                : ""
            }
          </div>
        </div>
        <h3 style="margin-top:8px;">${r.titulo}</h3>
        <p style="margin-top:4px; color:#cbd5e1;">${r.resumen}</p>
        ${(r.formulas || []).map((f) => `<div class="formula-box"><strong>${f.nombre}:</strong> ${f.expresion}</div>`).join("")}
        ${
          r.ejemplo
            ? `<div style="margin-top:8px; font-size:0.88rem; color:#6ee7b7;"><strong>${r.ejemplo.titulo || "Ejemplo"}:</strong> ${r.ejemplo.resultado || ""}</div>`
            : ""
        }
      </div>`
      )
      .join("");

    box.querySelectorAll("[data-jump-mod]").forEach((b) =>
      b.addEventListener("click", () => navigate("modulos", { slug: b.dataset.jumpMod }))
    );
    box.querySelectorAll("[data-jump-sim]").forEach((b) =>
      b.addEventListener("click", () =>
        navigate("simuladores", { simTab: b.dataset.jumpSim, preset: b.dataset.jumpPreset })
      )
    );
  };

  $("#tutorAskBtn").addEventListener("click", () => runSearch($("#tutorInput").value));
  $("#tutorInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch($("#tutorInput").value);
  });
  viewContainer.querySelectorAll("[data-tq]").forEach((c) => {
    c.addEventListener("click", () => {
      $("#tutorInput").value = c.dataset.tq;
      runSearch(c.dataset.tq);
    });
  });

  if (initialQuery) runSearch(initialQuery);
}

// ==========================================
// PANEL DOCENTE, CREDENCIAL, PORTAL Y ARRANQUE
// ==========================================
async function renderDocenteDashboard() {
  if (!state.usuario || state.usuario.rol !== "docente") {
    navigate("dashboard");
    return;
  }

  viewContainer.innerHTML = `<div class="stat-card">Cargando avance de estudiantes desde Turso...</div>`;
  const data = await api(`/api/docente/estudiantes?docenteId=${state.usuario.id}`);
  const g = data.resumenGlobal;

  const drawTable = (filtro = "") => {
    const q = filtro.trim().toLowerCase();
    const filtrados = data.estudiantes.filter(
      (e) =>
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.carrera.toLowerCase().includes(q) ||
        e.universidad.toLowerCase().includes(q)
    );

    $("#docenteTableWrap").innerHTML = filtrados.length
      ? `
      <div style="overflow:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Estudiante</th>
              <th>Correo</th>
              <th>C.I. / Doc</th>
              <th>Universidad / Carrera</th>
              <th>Lecciones</th>
              <th>Avance %</th>
              <th>Quiz</th>
              <th>Flashcards / Sims</th>
              <th>Nivel / XP</th>
              <th>Detalle</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${filtrados
              .map(
                (e) => `
              <tr>
                <td style="text-align:left;"><strong>${e.name}</strong><div style="font-size:0.74rem; color:var(--text-muted);">${e.semestre}</div></td>
                <td style="text-align:left;">${e.email}</td>
                <td>${e.documentoId}</td>
                <td style="text-align:left;">${e.universidad}<div style="font-size:0.74rem; color:var(--text-muted);">${e.carrera}</div></td>
                <td>${e.leccionesCompletadas} / ${e.totalLecciones}</td>
                <td style="min-width:120px;">
                  <div style="font-weight:700; color:${e.porcentajeProgreso >= 70 ? "#6ee7b7" : "#fcd34d"};">${e.porcentajeProgreso}%</div>
                  <div class="xp-bar-track" style="margin-top:4px;"><div class="xp-bar-fill" style="width:${e.porcentajeProgreso}%"></div></div>
                </td>
                <td>${e.precisionQuiz}% (${e.respuestasCorrectas}/${e.intentosQuiz})</td>
                <td>${e.flashcardsDominadas} / ${e.simulacionesGuardadas}</td>
                <td><span class="badge badge-primary">Niv. ${e.nivel} • ${e.xp} XP</span></td>
                <td><button class="btn btn-sm" data-est-id="${e.id}">👁 Ver</button></td>
                <td><button class="btn btn-danger btn-sm" data-del-est-id="${e.id}">🗑 Eliminar</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`
      : `<div class="stat-card">No hay estudiantes que coincidan con el filtro.</div>`;

    $("#docenteTableWrap")
      .querySelectorAll("[data-est-id]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const est = data.estudiantes.find((x) => x.id === Number(btn.dataset.estId));
          if (!est) return;
          $("#docenteEstDetalle").innerHTML = `
            <div class="example-box" style="margin-top:16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <h3>📋 Detalle de ${est.name}</h3>
                <span class="badge badge-success">${est.porcentajeProgreso}% completado • ${est.xp} XP</span>
              </div>
              <p style="font-size:0.86rem; color:#cbd5e1; margin-top:4px;">
                ${est.email} • Doc: ${est.documentoId} • ${est.universidad} (${est.carrera}, ${est.semestre})
              </p>
              <div class="sim-grid" style="margin-top:12px;">
                <div class="mini-card">
                  <strong>🗒️ Apuntes guardados (${est.apuntes.length})</strong>
                  ${
                    est.apuntes.length
                      ? `<ul class="content-list" style="margin-top:6px;">${est.apuntes
                          .map((a) => `<li><strong>${a.leccion}:</strong> ${a.notas}</li>`)
                          .join("")}</ul>`
                      : `<p style="font-size:0.84rem; color:var(--text-muted); margin-top:6px;">Aún no ha registrado apuntes.</p>`
                  }
                </div>
                <div class="mini-card">
                  <strong>💾 Simulaciones guardadas (${est.simulaciones.length})</strong>
                  ${
                    est.simulaciones.length
                      ? `<ul class="content-list" style="margin-top:6px;">${est.simulaciones
                          .map((s) => `<li>[${s.tipo.toUpperCase()}] ${s.titulo}</li>`)
                          .join("")}</ul>`
                      : `<p style="font-size:0.84rem; color:var(--text-muted); margin-top:6px;">Aún no ha guardado simulaciones.</p>`
                  }
                </div>
              </div>
            </div>
          `;
        });
      });

    $("#docenteTableWrap").querySelectorAll("[data-del-est-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const est = data.estudiantes.find((x) => x.id === Number(btn.dataset.delEstId));
        if (!est || !window.confirm(`¿Eliminar la cuenta de ${est.name}? Esta acción borrará también sus avances y datos guardados.`)) return;
        btn.disabled = true;
        try {
          const res = await api(`/api/docente/estudiantes/${est.id}?docenteId=${state.usuario.id}`, { method: "DELETE" });
          toast(res.mensaje || "Estudiante eliminado.");
          await renderDocenteDashboard();
        } catch (err) {
          toast(err.message || "No se pudo eliminar al estudiante.");
          btn.disabled = false;
        }
      });
    });
  };

  viewContainer.innerHTML = `
    <div class="hero-banner">
      <div>
        <span class="badge badge-primary">Panel de Seguimiento Docente • Base de Datos Turso</span>
        <h2 style="margin-top:8px;">Avance de Todos los Estudiantes Registrados</h2>
        <p style="color:#cbd5e1; margin-top:4px;">
          Supervisa el progreso en los 9 módulos, resultados de quiz, flashcards dominadas y prácticas guardadas.
        </p>
      </div>
      <button class="btn btn-primary btn-sm" id="btnRefreshDocente">🔄 Actualizar datos</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Estudiantes Registrados</div>
        <div class="stat-value">${g.totalEstudiantes}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Avance Promedio</div>
        <div class="stat-value" style="color:#6ee7b7;">${g.promedioProgreso}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Preguntas Respondidas</div>
        <div class="stat-value">${g.totalIntentosQuiz}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Precisión Global Quiz</div>
        <div class="stat-value">${g.precisionPromedio}%</div>
      </div>
    </div>

    <div class="sim-panel">
      <div class="sim-toolbar">
        <h3>Listado General de Estudiantes</h3>
        <input type="text" id="docenteSearch" class="table-input" style="width:100%; max-width:300px;" placeholder="Filtrar por nombre, correo o carrera..." />
      </div>
      <div id="docenteTableWrap"></div>
      <div id="docenteEstDetalle"></div>
    </div>
  `;

  drawTable("");
  $("#docenteSearch").addEventListener("input", (e) => drawTable(e.target.value));
  $("#btnRefreshDocente").addEventListener("click", renderDocenteDashboard);
}

function updateAuthGateUI() {
  const isDoc = state.authRole === "docente";
  const isReg = state.authMode === "register";

  $("#roleEstudiante").classList.toggle("active", !isDoc);
  $("#roleDocente").classList.toggle("active", isDoc);
  $("#tabRegister").classList.toggle("active", isReg);
  $("#tabLogin").classList.toggle("active", !isReg);

  $("#registerStudentForm").style.display = isReg ? "block" : "none";
  $("#loginStudentForm").style.display = isReg ? "none" : "block";

  // Adaptar campos según rol Estudiante vs Docente
  $("#wrapDocId").style.display = isDoc ? "none" : "block";
  $("#wrapSemestre").style.display = isDoc ? "none" : "block";
  $("#regDoc").required = !isDoc;
  $("#regSemestre").required = !isDoc;
  $("#lblCarrera").textContent = isDoc ? "Área / Materia *" : "Carrera *";
  $("#regCarrera").placeholder = isDoc ? "Ej. Investigación Operativa" : "Ej. Ingeniería de Sistemas";
  $("#btnRegisterSubmit").textContent = isDoc
    ? "✅ Registrar Cuenta Docente y Entrar"
    : "✅ Verificar Datos y Entrar";
  $("#docenteHint").style.display = isDoc ? "block" : "none";
}

function showAuthGate(defaultMode = "register", defaultRole = "estudiante") {
  state.authMode = defaultMode;
  state.authRole = defaultRole;
  $("#authError").classList.add("hidden");
  $("#authGate").classList.remove("hidden");
  updateAuthGateUI();
}

function hideAuthGate() {
  $("#authGate").classList.add("hidden");
}

function logoutUser() {
  localStorage.removeItem("io_usuario_id");
  state.usuario = null;
  $("#userModal").classList.add("hidden");
  showAuthGate("login", "estudiante");
}

function setupAuthGateEvents() {
  const showErr = (msg) => {
    const el = $("#authError");
    el.textContent = `⚠ ${msg}`;
    el.classList.remove("hidden");
  };

  $("#roleEstudiante").addEventListener("click", () => {
    state.authRole = "estudiante";
    $("#authError").classList.add("hidden");
    updateAuthGateUI();
  });
  $("#roleDocente").addEventListener("click", () => {
    state.authRole = "docente";
    $("#authError").classList.add("hidden");
    updateAuthGateUI();
  });
  $("#tabRegister").addEventListener("click", () => {
    state.authMode = "register";
    $("#authError").classList.add("hidden");
    updateAuthGateUI();
  });
  $("#tabLogin").addEventListener("click", () => {
    state.authMode = "login";
    $("#authError").classList.add("hidden");
    updateAuthGateUI();
  });

  $("#regEmail").addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    const isInst = val.includes(".edu") || val.includes(".ac.") || val.includes("universidad");
    $("#emailBadge").textContent = isInst ? "🎓 Institucional" : "";
  });

  $("#registerStudentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("#authError").classList.add("hidden");
    try {
      const payload = {
        rol: state.authRole,
        name: $("#regName").value,
        email: $("#regEmail").value,
        documentoId: state.authRole === "estudiante" ? $("#regDoc").value : null,
        universidad: $("#regUni").value,
        carrera: $("#regCarrera").value,
        semestre: state.authRole === "estudiante" ? $("#regSemestre").value : "Docente",
        password: $("#regPass").value,
      };
      const res = await api("/api/estudiantes/registrar", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      localStorage.setItem("io_usuario_id", String(res.usuario.id));
      state.usuario = res.usuario;
      await refreshUserAndModules();
      hideAuthGate();
      $("#registerStudentForm").reset();
      toast(`✅ ${res.mensaje}`);
      navigate(res.usuario.rol === "docente" ? "docente" : "dashboard");
    } catch (err) {
      showErr(err.message);
    }
  });

  $("#loginStudentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("#authError").classList.add("hidden");
    try {
      const res = await api("/api/estudiantes/login", {
        method: "POST",
        body: JSON.stringify({
          email: $("#loginEmail").value,
          password: $("#loginPass").value,
          rolEsperado: state.authRole,
        }),
      });
      localStorage.setItem("io_usuario_id", String(res.usuario.id));
      state.usuario = res.usuario;
      await refreshUserAndModules();
      hideAuthGate();
      $("#loginStudentForm").reset();
      toast(`Bienvenido, ${res.usuario.name}`);
      navigate(res.usuario.rol === "docente" ? "docente" : "dashboard");
    } catch (err) {
      showErr(err.message);
    }
  });
}

function openUserModal() {
  const u = state.usuario;
  if (!u) return;
  const esDocente = u.rol === "docente";
  $("#credentialCard").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <strong style="font-size:1rem;">${u.name}</strong>
      <span class="badge badge-success">${esDocente ? "👨‍🏫 DOCENTE" : "✅ ESTUDIANTE"}</span>
    </div>
    <div><strong>Correo:</strong> ${u.email}</div>
    ${!esDocente ? `<div><strong>Documento ID:</strong> ${u.documentoId || "N/D"}</div>` : ""}
    <div><strong>Universidad:</strong> ${u.universidad || "N/D"}</div>
    <div><strong>${esDocente ? "Área" : "Carrera / Semestre"}:</strong> ${u.carrera || "N/D"} ${!esDocente ? `(${u.semestre || "N/D"})` : ""}</div>
    <div><strong>Verificación:</strong> <span style="color:var(--text-muted);">${u.metodoVerificacion || "verificado"}</span></div>
  `;
  $("#userModal").classList.remove("hidden");
}

async function init() {
  const backdrop = document.createElement("div");
  backdrop.id = "sidebarBackdrop";
  backdrop.className = "sidebar-backdrop";
  document.body.appendChild(backdrop);

  const toggleSidebar = (force) => {
    const open = typeof force === "boolean" ? force : !$("#sidebar").classList.contains("open");
    $("#sidebar").classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
  };

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.view));
  });
  $("#mobileMenuBtn").addEventListener("click", () => toggleSidebar());
  backdrop.addEventListener("click", () => toggleSidebar(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleSidebar(false);
  });
  $("#btnSwitchUser").addEventListener("click", openUserModal);
  $("#closeUserModal").addEventListener("click", () => $("#userModal").classList.add("hidden"));
  $("#btnLogoutStudent").addEventListener("click", logoutUser);
  $("#btnSidebarLogout").addEventListener("click", logoutUser);

  $("#quickSearchBtn").addEventListener("click", () => {
    navigate("tutor", { query: $("#quickSearchInput").value });
  });
  $("#quickSearchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") navigate("tutor", { query: $("#quickSearchInput").value });
  });

  setupAuthGateEvents();

  try {
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("/sw.js").catch(() => null);
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.installPrompt = e;
    });
    $("#btnInstallApp")?.addEventListener("click", async () => {
      if (state.installPrompt) {
        state.installPrompt.prompt();
        await state.installPrompt.userChoice;
        state.installPrompt = null;
      } else {
        toast("En tu navegador abre el menú (⋮ o Compartir) → 'Instalar aplicación' / 'Agregar a pantalla de inicio'.");
      }
    });

    const health = await probeTursoHealth();
    updateDbStatusIndicators();
    $("#btnRetryTurso")?.addEventListener("click", async () => {
      $("#authDbStatus").textContent = "⏳ Reconectando con Turso...";
      await probeTursoHealth();
      updateDbStatusIndicators();
      if (!state.offlineMode) toast("✅ Conectado a Turso correctamente");
      else toast("⚠️ Servidor no detectado. Ejecuta npm start o usa tu enlace web.");
    });
    if (health.status !== "ok") throw new Error("DB");

    const savedId = Number(localStorage.getItem("io_usuario_id"));
    if (savedId) {
      try {
        const resumen = await api(`/api/usuarios/${savedId}/resumen`);
        if (resumen.usuario && resumen.usuario.verificado) {
          state.usuario = resumen.usuario;
          await refreshUserAndModules();
          hideAuthGate();
          navigate(resumen.usuario.rol === "docente" ? "docente" : "dashboard");
          return;
        }
      } catch {
        localStorage.removeItem("io_usuario_id");
      }
    }
    showAuthGate("register", "estudiante");
  } catch (err) {
    viewContainer.innerHTML = `<div class="stat-card" style="color:#fca5a5;">❌ No se pudo inicializar la aplicación: ${err.message}</div>`;
  }
}

init();
