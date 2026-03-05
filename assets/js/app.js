/* Plantilla PRO 15 años
   Editá aquí:
   - EVENT (fecha, hora, lugar)
   - MAPS_URL
   - WHATSAPP_PHONE (formato internacional sin +)
*/
const EVENT = {
  // Fecha del evento: YYYY-MM-DDTHH:mm:ss (hora local)
  date: "2026-10-12T20:30:00",
  displayDate: "12 de Octubre, 2026",
  time: "20:30",
  place: "Salón",
  address: "Valenzuela • Paraguay",
};

const MAPS_URL = "https://www.google.com/maps?q=Valenzuela,Paraguay";
const WHATSAPP_PHONE = "595983957615"; // ejemplo: 595981234567

// ----- Helpers
const $ = (q) => document.querySelector(q);

function pad2(n){ return String(n).padStart(2,"0"); }

function formatCountdown(ms){
  const s = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = Math.floor(s % 60);
  return { days, hours, mins, secs };
}

function setLabels(){
  const dateEl = $("#eventDateLabel");
  const timeEl = $("#eventTimeLabel");
  const placeEl = $("#eventPlaceLabel");

  if(dateEl) dateEl.textContent = EVENT.displayDate;
  if(timeEl) timeEl.textContent = EVENT.time;
  if(placeEl) placeEl.textContent = EVENT.place;

  const mapsBtn = $("#mapsBtn");
  if(mapsBtn) mapsBtn.href = MAPS_URL;

  const mapFrame = $("#mapFrame");
  if(mapFrame) mapFrame.src = MAPS_URL.replace("https://www.google.com/maps?q=", "https://www.google.com/maps?q=") + "&output=embed";

  const contactLabel = $("#contactLabel");
  const faqPhone = $("#faqPhone");
  const pretty = WHATSAPP_PHONE.startsWith("595") ? ("+595 " + WHATSAPP_PHONE.slice(3)) : ("+" + WHATSAPP_PHONE);
  if(contactLabel) contactLabel.textContent = pretty;
  if(faqPhone) faqPhone.textContent = pretty;
}

function initCountdown(){
  const target = new Date(EVENT.date).getTime();
  const tick = () => {
    const now = Date.now();
    const t = formatCountdown(target - now);
    $("#cdDays").textContent = t.days;
    $("#cdHours").textContent = pad2(t.hours);
    $("#cdMins").textContent = pad2(t.mins);
    $("#cdSecs").textContent = pad2(t.secs);
  };
  tick();
  setInterval(tick, 1000);
}

function initGalleryModal(){
  const modalImg = $("#modalImg");
  document.querySelectorAll("[data-img]").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-img");
      if(modalImg) modalImg.src = src;
    });
  });
}

function buildMessage(data){
  const lines = [];
  lines.push(`Hola! Soy *${data.nombre}*.`);
  lines.push(`Confirmo: *${data.asistencia}*.`);
  lines.push(`Cantidad: *${data.cantidad}*.`);
  if(data.obs) lines.push(`Obs: ${data.obs}`);
  lines.push("");
  lines.push(`Evento: *15 años de ${document.querySelector("h1")?.textContent || "la quinceañera"}*`);
  lines.push(`${EVENT.displayDate} • ${EVENT.time} • ${EVENT.place}`);
  return lines.join("\n");
}

function openWhatsApp(text){
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

function copyText(text){
  navigator.clipboard?.writeText(text);
}

function initRSVP(){
  const form = $("#rsvpForm");
  const copyBtn = $("#copyBtn");
  if(!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.classList.add("was-validated");
    if(!form.checkValidity()) return;

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    data.cantidad = data.cantidad || "1";
    const msg = buildMessage(data);
    openWhatsApp(msg);
  });

  copyBtn?.addEventListener("click", () => {
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    data.cantidad = data.cantidad || "1";
    const msg = buildMessage(data);
    copyText(msg);
    copyBtn.innerHTML = '<i class="bi bi-check2 me-2"></i> Copiado';
    setTimeout(()=> copyBtn.innerHTML = '<i class="bi bi-copy me-2"></i> Copiar mensaje', 1200);
  });
}

function initMusic(){
  const btn = $("#musicBtn");
  const audio = $("#bgAudio");
  if(!btn || !audio) return;

  let playing = false;
  btn.addEventListener("click", async () => {
    try{
      if(!playing){
        await audio.play();
        playing = true;
        btn.innerHTML = '<i class="bi bi-pause-circle me-2"></i> Pausar';
      }else{
        audio.pause();
        playing = false;
        btn.innerHTML = '<i class="bi bi-music-note-beamed me-2"></i> Música';
      }
    }catch(err){
      // Autoplay bloqueado: el usuario debe tocar el botón (ya lo hizo) pero puede fallar si no hay archivo.
      console.warn(err);
      btn.innerHTML = '<i class="bi bi-exclamation-triangle me-2"></i> Sin audio';
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLabels();
  initCountdown();
  initGalleryModal();
  initRSVP();
  initMusic();
});
