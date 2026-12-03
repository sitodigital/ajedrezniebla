// CONFIGURACIÓN: sustituye el número por el WhatsApp comercial con prefijo de país.
// Ejemplo de formato para España: 346XXXXXXXX (sin +, espacios ni guiones).
const WHATSAPP_NUMBER = "34661989089";
const form = document.getElementById("contact-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    alert("La web está preparada. Para activar WhatsApp, añade tu número comercial en script.js (formato internacional, solo números).");
    return;
  }
  const text = `Hola, soy ${name}. Me gustaría recibir información sobre Ajedrez de Niebla.${message ? " " + message : ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));


// Contador global de visitas (Cloudflare Pages Functions + D1).
// Cada carga de la página registra una visita en el contador compartido.
(async () => {
  const counter = document.getElementById("global-visits");
  if (!counter) return;
  try {
    const response = await fetch("/api/visitas", {
      method: "GET",
      cache: "no-store",
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("No se pudo consultar el contador");
    const data = await response.json();
    if (typeof data.visitas !== "number") throw new Error("Respuesta no válida");
    counter.textContent = new Intl.NumberFormat("es-ES").format(data.visitas);
  } catch (error) {
    counter.textContent = "—";
    counter.title = "El contador se activará al configurar Cloudflare D1.";
  }
})();
