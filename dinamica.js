// ============================================================
//  DINÁMICA — Premios al Mérito Restaurantero (CANIRAC Laguna)
//  Flujo: Google → datos → el admin confirma → especialidad y
//  votaciones (cada una se responde UNA sola vez).
// ============================================================
import { brandHTML, ICONS, escapeHtml, toast, waLink } from "./ui.js";
import { CONTACTO } from "./config.js";
import { EVENTO, ESPECIALIDADES, CATEGORIAS_VOTO, TAMANOS, nombreLargo, nominadosDe, estadoNominados, boleta, votoDe, votoAnterior } from "./dinamica-data.js";
import * as store from "./store.js";

const $ = id => document.getElementById(id);
let ME = null;            // mi registro (dinamica/{uid})
let CFG = { registro: true, votacion: true };
let unwatch = () => {}, unwatchCfg = () => {};
let vista = "checking";
let votos = {}, vIdx = 0;  // borrador: { idCategoria: { p, g } } (se guarda en este dispositivo)
let NOMS = nominadosDe(null, false), VLISTA = false; // nominados y si ya se puede votar
let BOL = [];             // boleta: categorías con nominados [{ c, grupos:[{ t, lista }] }]

// ---------- Utilidades ----------
function fillIcons(root = document) {
  root.querySelectorAll("[data-ic]").forEach(el => { const s = ICONS[el.dataset.ic]; if (s) { el.innerHTML = s; el.removeAttribute("data-ic"); } });
  root.querySelectorAll("[data-g]").forEach(el => { el.innerHTML = ICONS.google; el.removeAttribute("data-g"); });
}
function show(v) {
  vista = v;
  document.querySelectorAll(".gv").forEach(s => s.classList.toggle("hidden", s.dataset.gv !== v));
  $("card").classList.toggle("wide", ["home", "registro", "vintro", "voto", "revision", "hecho"].includes(v));
  // En celular, ya dentro de la dinámica, el encabezado del evento se compacta para dejar ver el formulario
  $("gate").classList.toggle("inside", ["registro", "vintro", "voto", "revision", "hecho"].includes(v));
  const g = $("gate"); g.scrollTop = 0; window.scrollTo(0, 0);
}
function msg(id, txt) { const el = $(id); el.textContent = txt || ""; el.className = "form-msg" + (txt ? " err" : ""); }
const initials = n => (n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const money = n => "$" + Number(n || 0).toLocaleString("es-MX");
const fdate = ms => ms ? new Date(ms).toLocaleString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
const draftKey = () => "canirac_din_votos2_" + ((store.dinUser() || {}).uid || "");

// Mensaje de WhatsApp con los datos de la persona (para pedir que se restablezca)
function waError(parte) {
  const u = store.dinUser() || {}, r = ME || {};
  const que = parte === "registro" ? "el formulario de especialidad" : parte === "voto" ? "la votación" : "la encuesta";
  return waLink(CONTACTO.whatsapp,
    `Hola, me equivoqué en ${que} de los Premios al Mérito Restaurantero. Mi nombre es ${r.nombre || u.displayName || ""}` +
    `${r.restaurante ? `, del restaurante ${r.restaurante}` : ""}. Mi cuenta de Google es ${u.email || r.email || ""}. ` +
    `Quiero volver a llenar ${que}. ¿Me pueden restablecer mi respuesta, por favor?`);
}
function setWa(id, href, txt) { const a = $(id); a.href = href; a.innerHTML = `${ICONS.wa} ${escapeHtml(txt)}`; }

// ---------- Parte fija ----------
function paintStatic() {
  $("gateBrand").innerHTML = brandHTML({ onDark: true, vertical: true });
  $("evNombre").textContent = EVENTO.nombre;
  $("evEdicion").textContent = EVENTO.edicion;
  $("evDatos").innerHTML = `
    <li><span>${ICONS.clock}</span><div><small>Día y hora</small><b>${escapeHtml(EVENTO.fecha)} · ${escapeHtml(EVENTO.hora)}</b></div></li>
    <li><span>${ICONS.users || ICONS.clock}</span><div><small>${escapeHtml(EVENTO.asamblea)}</small><b>${escapeHtml(EVENTO.asambleaHora)}</b></div></li>
    <li><span>${ICONS.mapPin}</span><div><small>Lugar</small><b>${escapeHtml(EVENTO.lugar)}</b></div></li>`;
  $("gateSocial").innerHTML =
    `<a href="${CONTACTO.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.ig}</a>
     <a href="${waLink(CONTACTO.whatsapp, "Hola, tengo una duda sobre los Premios al Mérito Restaurantero.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.wa}</a>
     <a href="${CONTACTO.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.fb}</a>`;
  $("nCats").textContent = CATEGORIAS_VOTO.length;
  $("cuotaTxt").textContent = `(cuota de recuperación de ${money(EVENTO.cuota)} por persona)`;
  $("espList").innerHTML = ESPECIALIDADES.map((e, i) =>
    `<label class="din-chip"><input type="radio" name="esp" value="${escapeHtml(e)}"><span>${escapeHtml(e)}</span></label>`).join("");
  fillIcons();
}

// ---------- Entrada ----------
async function boot() {
  paintStatic();
  await store.init();
  const local = store.getMode() !== "cloud";
  if (local) { $("demoBar").classList.remove("hidden"); $("demoLogin").classList.remove("hidden"); $("googleBtn").classList.add("hidden"); }
  if (!local) await store.authReady();
  route();
}
// Configuración y nominados: las reglas piden sesión, por eso se escuchan ya con la cuenta dentro
function watchEvento() {
  unwatchCfg();
  const a = store.dinWatchConfig(c => { CFG = c; if (ME && ME.estado === "aprobado") paintHome(); if (vista === "vintro") paintIntroVoto(); });
  const b = store.dinWatchNominados(raw => {
    if (vista === "voto" || vista === "revision") return; // no mover la boleta a media votación
    NOMS = nominadosDe(raw, store.getMode() !== "cloud");
    BOL = boleta(NOMS); VLISTA = estadoNominados(NOMS).listo;
    if (ME && ME.estado === "aprobado") paintHome();
    if (vista === "vintro") paintIntroVoto();
  });
  unwatchCfg = () => { a(); b(); };
}
function route() {
  unwatch();
  const u = store.dinUser();
  if (!u) { ME = null; show("login"); return; }
  show("checking");
  watchEvento();
  unwatch = store.dinWatchMine(r => {
    const antes = ME;
    ME = r;
    if (!r) { prefillProfile(u); show("profile"); return; }
    if (r.estado === "denegado") { setWa("denWa", waLink(CONTACTO.whatsapp, `Hola, soy ${r.nombre} del restaurante ${r.restaurante} (${r.email}). Mi acceso a la dinámica de los Premios al Mérito Restaurantero aparece como no autorizado.`), "Escribir a CANIRAC Laguna"); show("denied"); return; }
    if (r.estado !== "aprobado") { paintPending(); show("pending"); return; }
    // Aprobado: avisos cuando el admin confirma o restablece mientras está abierta
    if (antes && antes.estado !== "aprobado") toast("¡Tu acceso fue confirmado! Ya puedes participar 🎉", "", 4000);
    if (antes && antes.registro && !r.registro) toast("CANIRAC Laguna restableció tu registro: ya puedes responderlo otra vez.", "", 5000);
    if (antes && antes.voto && !r.voto) toast("CANIRAC Laguna restableció tu votación: ya puedes votar otra vez.", "", 5000);
    paintHome();
    if (["checking", "pending", "denied", "profile", "login"].includes(vista)) show("home");
    // Si estaba llenando algo que ya se envió (por ejemplo en otro dispositivo), vuelve al inicio
    if ((vista === "registro" && r.registro) || (["vintro", "voto", "revision"].includes(vista) && r.voto)) show("home");
  }, err => { msg("loginMsg", "No se pudo cargar tu registro. Revisa tu conexión e inténtalo de nuevo."); show("login"); console.warn(err); });
}
function prefillProfile(u) {
  $("acct").innerHTML = `<span class="acct-av">${u.photoURL ? `<img src="${escapeHtml(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : escapeHtml(initials(u.displayName || u.email))}</span>
    <span class="acct-meta"><small>Cuenta de Google verificada</small><b>${escapeHtml(u.email)}</b></span>`;
  if (!$("p-nombre").value) $("p-nombre").value = u.displayName || "";
}
function paintPending() {
  const r = ME;
  $("pendSummary").innerHTML = `
    <div><dt>Nombre</dt><dd>${escapeHtml(r.nombre)}</dd></div>
    <div><dt>Restaurante</dt><dd>${escapeHtml(r.restaurante)}</dd></div>
    <div><dt>Cuenta</dt><dd>${escapeHtml(r.email)}</dd></div>`;
  setWa("pendWa", waLink(CONTACTO.whatsapp, `Hola, soy ${r.nombre} del restaurante ${r.restaurante}. Solicité acceso a la dinámica de los Premios al Mérito Restaurantero con la cuenta ${r.email}.`), "Avisar a CANIRAC Laguna");
}

$("googleBtn").onclick = async () => {
  const b = $("googleBtn"); b.disabled = true; msg("loginMsg", "");
  try { await store.googleLogin(); route(); }
  catch (e) {
    const c = (e && e.code) || "";
    if (!/popup-closed|cancelled-popup/.test(c)) msg("loginMsg", c === "auth/popup-blocked" ? "Tu navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo." : "No se pudo entrar con Google. Inténtalo de nuevo.");
  } finally { b.disabled = false; }
};
$("demoLogin").onsubmit = async e => {
  e.preventDefault();
  const email = $("d-email").value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg("loginMsg", "Escribe un correo válido."); return; }
  await store.dinDemoLogin(email, "");
  route();
};
document.querySelectorAll("[data-logout]").forEach(b => b.onclick = async () => {
  unwatch(); unwatchCfg(); ME = null; votos = {}; vIdx = 0;
  await store.dinLogout();
  $("profForm").reset(); $("regForm").reset();
  show("login");
});
$("profForm").onsubmit = async e => {
  e.preventDefault();
  const nombre = $("p-nombre").value.trim(), restaurante = $("p-rest").value.trim();
  if (nombre.length < 3) return msg("profMsg", "Escribe tu nombre completo.");
  if (restaurante.length < 2) return msg("profMsg", "Escribe el nombre de tu restaurante.");
  const b = $("profBtn"); b.disabled = true; msg("profMsg", "");
  try {
    await store.dinRegister({ nombre, restaurante, puesto: $("p-puesto").value.trim(), telefono: $("p-tel").value.trim() });
    toast("Solicitud enviada ✓");
  } catch (err) { console.warn(err); msg("profMsg", "No se pudo enviar tu solicitud. Inténtalo de nuevo."); }
  finally { b.disabled = false; }
};

// ---------- Inicio (ya autorizado) ----------
function paintHome() {
  const r = ME, u = store.dinUser() || {};
  $("homeAv").innerHTML = u.photoURL ? `<img src="${escapeHtml(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : escapeHtml(initials(r.nombre));
  $("homeName").textContent = r.nombre;
  $("homeRest").textContent = r.restaurante;
  const hechas = (r.registro ? 1 : 0) + (r.voto ? 1 : 0);
  $("progBar").style.width = (hechas / 2 * 100) + "%";
  $("progTxt").textContent = hechas === 2 ? "¡Completaste la dinámica! 🎉" : `${hechas} de 2 completadas`;
  const tarea = (parte, abierto, estadoId, btnId, taskId) => {
    const listo = !!r[parte], b = $(btnId), st = $(estadoId);
    $(taskId).classList.toggle("done", listo);
    if (listo) { st.className = "din-pill ok"; st.textContent = "Enviado ✓ " + fdate(r[parte].enviadoAt); b.textContent = "Ver mi respuesta"; b.className = "btn-soft din-go"; b.disabled = false; }
    else if (!abierto) { st.className = "din-pill off"; st.textContent = "Cerrado por ahora"; b.textContent = "Cerrado"; b.className = "btn-soft din-go"; b.disabled = true; }
    else if (parte === "voto" && !VLISTA) { st.className = "din-pill off"; st.textContent = "Abre pronto"; b.textContent = "Conocer la dinámica"; b.className = "btn-soft din-go"; b.disabled = false; }
    else { st.className = "din-pill"; st.textContent = "Pendiente"; b.textContent = parte === "voto" ? "Votar" : "Responder"; b.className = "btn-primary din-go"; b.disabled = false; }
  };
  tarea("registro", CFG.registro, "regState", "regGo", "taskReg");
  tarea("voto", CFG.votacion, "votoState", "votoGo", "taskVoto");
  setWa("errWa", waError(""), "Me equivoqué, quiero volver a responder");
  document.querySelector(".din-help").hidden = !hechas;
}
document.querySelectorAll("[data-home]").forEach(b => b.onclick = () => show("home"));
$("regGo").onclick = () => ME.registro ? showHecho("registro") : openRegistro();
$("votoGo").onclick = () => { if (ME.voto) return showHecho("voto"); paintIntroVoto(); show("vintro"); };
$("vStart").onclick = () => openVoto();
function paintIntroVoto() {
  const abierta = VLISTA && CFG.votacion;
  $("vPronto").hidden = abierta; $("vStart").hidden = !abierta;
}

// ---------- Formulario 1: especialidad ----------
function openRegistro() { msg("regMsg", ""); updPers(); show("registro"); }
function updPers() {
  const asist = (document.querySelector('input[name="asist"]:checked') || {}).value;
  $("persRow").hidden = asist !== "si";
  const n = Math.max(0, Math.min(50, parseInt($("f-pers").value, 10) || 0));
  $("totalTxt").textContent = asist === "si" && n ? `Total de cuota de recuperación: ${money(n * EVENTO.cuota)} (${n} × ${money(EVENTO.cuota)})` : "";
}
document.querySelectorAll('input[name="asist"]').forEach(r => r.onchange = updPers);
$("f-pers").oninput = updPers;
document.querySelectorAll("[data-num]").forEach(b => b.onclick = () => {
  $("f-pers").value = Math.max(1, Math.min(50, (parseInt($("f-pers").value, 10) || 0) + (+b.dataset.num))); updPers();
});
$("regForm").onsubmit = e => {
  e.preventDefault();
  const esp = (document.querySelector('input[name="esp"]:checked') || {}).value;
  const asist = (document.querySelector('input[name="asist"]:checked') || {}).value;
  const personas = asist === "si" ? parseInt($("f-pers").value, 10) || 0 : 0;
  if (!esp) { msg("regMsg", "Elige la especialidad de tu restaurante."); $("q1").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (!asist) { msg("regMsg", "Indica si asistirán al evento."); return; }
  if (asist === "si" && (personas < 1 || personas > 50)) { msg("regMsg", "Escribe cuántas personas asistirán (de 1 a 50)."); return; }
  msg("regMsg", "");
  const datos = { especialidad: esp, colaborador: $("f-colab").value.trim().slice(0, 400), asistencia: asist === "si", personas };
  confirmar("¿Enviar tu registro?", `Especialidad: ${esp}. ${asist === "si" ? `Asistirán ${personas} persona${personas === 1 ? "" : "s"}.` : "No asistirán."} Solo se puede enviar una vez.`, async () => {
    const b = $("regBtn"); b.disabled = true;
    try { await store.dinSubmit("registro", datos); ME = Object.assign({}, ME, { registro: Object.assign({ enviadoAt: Date.now() }, datos) }); showHecho("registro", true); }
    catch (err) { console.warn(err); msg("regMsg", "No se pudo enviar. Si ya lo habías enviado, no se puede repetir; pide a CANIRAC Laguna que lo restablezca."); }
    finally { b.disabled = false; }
  });
};

// ---------- Formulario 2: votaciones (un favorito pequeño y uno grande por categoría) ----------
const votado = b => b.grupos.every(g => votoDe(votos, b.c.id, g.t.id));
const votosTxt = (v, id) => TAMANOS.map(t => ({ t, n: votoDe(v, id, t.id) })).filter(x => x.n)
  .map(x => `${escapeHtml(x.n)} <small>(${x.t.corto.toLowerCase()})</small>`).join("<br>") || "—";
function openVoto() {
  if (!VLISTA || !CFG.votacion) { paintIntroVoto(); return; }
  let d = {}; try { d = JSON.parse(localStorage.getItem(draftKey()) || "{}") || {}; } catch (e) {}
  // Del borrador solo se conservan los votos por nominados que siguen en la boleta
  votos = {};
  BOL.forEach(b => b.grupos.forEach(g => { const n = votoDe(d, b.c.id, g.t.id); if (g.lista.includes(n)) (votos[b.c.id] = votos[b.c.id] || {})[g.t.id] = n; }));
  vIdx = Math.max(0, BOL.findIndex(b => !votado(b)));
  paintVoto(); show("voto");
}
function guardaBorrador() { try { localStorage.setItem(draftKey(), JSON.stringify(votos)); } catch (e) {} }
function paintVoto() {
  const b = BOL[vIdx], c = b.c, N = BOL.length, total = b.grupos.reduce((s, g) => s + g.lista.length, 0);
  $("vCount").textContent = `Categoría ${vIdx + 1} de ${N}`;
  $("vBar").style.width = ((vIdx + 1) / N * 100) + "%";
  $("vStep").innerHTML = `
    <div class="din-cat"><span class="din-emoji">${c.emoji}</span><div><small>${b.grupos.length > 1 ? "Elige un favorito pequeño y uno grande" : "Selecciona tu favorito de esta categoría"}</small><h2>${escapeHtml(c.nombre)}${c.detalle ? `<small>${escapeHtml(c.detalle)}</small>` : ""}</h2></div></div>
    ${total > 8 ? `<input class="din-find" id="vFind" type="search" placeholder="Buscar en ${total} nominados…">` : ""}
    ${b.grupos.map(g => { const sel = votoDe(votos, c.id, g.t.id); return `
    <div class="din-grupo${sel ? " ok" : ""}" data-t="${g.t.id}">
      <h3 id="vg-${g.t.id}">${escapeHtml(g.t.nombre)}<em>${sel ? "Elegido ✓" : "Elige uno"}</em></h3>
      <div class="din-opts" role="radiogroup" aria-labelledby="vg-${g.t.id}">
        ${g.lista.map(n => `<label class="din-opt${sel === n ? " on" : ""}"><input type="radio" name="v-${g.t.id}" value="${escapeHtml(n)}" ${sel === n ? "checked" : ""}><span>${escapeHtml(n)}</span></label>`).join("")}
      </div>
    </div>`; }).join("")}`;
  $("vPrev").disabled = vIdx === 0;
  $("vNext").textContent = vIdx === N - 1 ? "Revisar mis votos" : "Siguiente";
  $("vNext").disabled = !votado(b);
  $("vStep").querySelectorAll(".din-grupo").forEach(box => box.querySelectorAll("input").forEach(inp => inp.onchange = () => {
    const antes = votado(b);
    (votos[c.id] = votos[c.id] || {})[box.dataset.t] = inp.value; guardaBorrador();
    box.classList.add("ok"); box.querySelector("h3 em").textContent = "Elegido ✓";
    box.querySelectorAll(".din-opt").forEach(l => l.classList.toggle("on", l.contains(inp)));
    $("vNext").disabled = !votado(b);
    clearTimeout(paintVoto.t);
    if (votado(b)) {
      // Con los dos elegidos avanza solo, para que votar sea rápido (si está cambiando un voto, espera a "Siguiente")
      if (!antes) paintVoto.t = setTimeout(() => { if (vista === "voto" && BOL[vIdx] === b) siguiente(); }, 600);
    } else {
      const falta = $("vStep").querySelector(".din-grupo:not(.ok)");
      if (falta) falta.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }));
  const f = $("vFind");
  if (f) f.oninput = () => { const q = f.value.trim().toLowerCase(); $("vStep").querySelectorAll(".din-opt").forEach(l => l.hidden = !!q && !l.textContent.toLowerCase().includes(q)); };
}
const arriba = () => { $("gate").scrollTop = 0; window.scrollTo(0, 0); };
function siguiente() {
  clearTimeout(paintVoto.t);
  if (vIdx < BOL.length - 1) { vIdx++; paintVoto(); arriba(); }
  else openRevision();
}
$("vNext").onclick = siguiente;
$("vPrev").onclick = () => { clearTimeout(paintVoto.t); if (vIdx > 0) { vIdx--; paintVoto(); arriba(); } };
function openRevision() {
  const falta = BOL.findIndex(b => !votado(b));
  if (falta >= 0) { vIdx = falta; paintVoto(); show("voto"); toast("Te falta votar en " + BOL[falta].c.nombre, "err"); return; }
  $("revList").innerHTML = BOL.map(({ c, grupos }, i) =>
    `<li><button type="button" data-ir="${i}"><span class="din-emoji sm">${c.emoji}</span><span><small>${escapeHtml(c.nombre)}</small>${grupos.map(g => `<b>${escapeHtml(votoDe(votos, c.id, g.t.id))} <i>${g.t.corto.toLowerCase()}</i></b>`).join("")}</span><em>Cambiar</em></button></li>`).join("");
  $("revList").querySelectorAll("[data-ir]").forEach(b => b.onclick = () => { vIdx = +b.dataset.ir; paintVoto(); show("voto"); });
  msg("votoMsg", ""); show("revision");
}
$("revBack").onclick = () => { vIdx = BOL.length - 1; paintVoto(); show("voto"); };
$("votoBtn").onclick = () => confirmar("¿Enviar tus votos?", `Votaste en las ${BOL.length} categorías. Solo se puede votar una vez: después ya no podrás cambiarlos.`, async () => {
  const b = $("votoBtn"); b.disabled = true;
  const datos = {}; BOL.forEach(({ c }) => datos[c.id] = Object.assign({}, votos[c.id]));
  try {
    await store.dinSubmit("voto", datos);
    try { localStorage.removeItem(draftKey()); } catch (e) {}
    ME = Object.assign({}, ME, { voto: Object.assign({ enviadoAt: Date.now() }, datos) });
    showHecho("voto", true);
  } catch (err) { console.warn(err); msg("votoMsg", "No se pudieron enviar tus votos. Si ya habías votado, no se puede repetir; pide a CANIRAC Laguna que lo restablezca."); }
  finally { b.disabled = false; }
});

// ---------- Respuesta enviada / ver mi respuesta ----------
function showHecho(parte, recien) {
  const r = ME;
  $("hechoTit").textContent = recien ? "¡Gracias por participar!" : (parte === "voto" ? "Tus votos" : "Tu registro");
  $("hechoSub").textContent = recien
    ? (parte === "voto" ? "Tus votos quedaron registrados. ¡Nos vemos en la premiación!" : "Tu registro quedó guardado. " + (VLISTA && CFG.votacion ? "Ahora ya puedes votar por tus favoritos." : "Las votaciones abrirán pronto."))
    : `Enviado el ${fdate(r[parte].enviadoAt)}. Ya no se puede cambiar desde aquí.`;
  if (parte === "registro") {
    const g = r.registro;
    $("hechoResumen").innerHTML = `
      <div><dt>Especialidad</dt><dd>${escapeHtml(g.especialidad)}</dd></div>
      <div><dt>Colaborador +15 años</dt><dd>${escapeHtml(g.colaborador || g.colaborador20 || "—")}</dd></div>
      <div><dt>Asistencia</dt><dd>${g.asistencia ? `Sí · ${g.personas} persona${g.personas === 1 ? "" : "s"} · ${money(g.personas * EVENTO.cuota)}` : "No asistirán"}</dd></div>`;
  } else {
    $("hechoResumen").innerHTML = votoAnterior(r.voto)
      ? `<div><dt>Votación</dt><dd>Votaste antes de que se actualizaran las categorías. Pide a CANIRAC Laguna que la restablezca para votar con las nuevas.</dd></div>`
      : CATEGORIAS_VOTO.filter(c => r.voto[c.id]).map(c => `<div><dt>${c.emoji} ${escapeHtml(c.nombre)}</dt><dd>${votosTxt(r.voto, c.id)}</dd></div>`).join("");
  }
  setWa("hechoWa", waError(parte), "Me equivoqué, quiero volver a responder");
  show("hecho");
}

// ---------- Ventana de confirmación ----------
let cfOk = null;
function confirmar(tit, txt, ok) {
  $("cfTit").textContent = tit; $("cfTxt").textContent = txt; cfOk = ok;
  $("cfBox").classList.add("open"); $("cfBox").setAttribute("aria-hidden", "false");
  $("cfSi").focus();
}
function cerrarCf() { $("cfBox").classList.remove("open"); $("cfBox").setAttribute("aria-hidden", "true"); }
$("cfNo").onclick = cerrarCf;
$("cfBox").onclick = e => { if (e.target.id === "cfBox") cerrarCf(); };
$("cfSi").onclick = () => { const f = cfOk; cerrarCf(); if (f) f(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarCf(); });

boot().catch(e => { console.error(e); msg("loginMsg", "No se pudo cargar la dinámica. Recarga la página."); show("login"); });
