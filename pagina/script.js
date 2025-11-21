// Configuración rápida:
// Si quieres que la cuenta empiece en una fecha concreta, ponla aquí en formato ISO.
// Ejemplo: const startDateString = "2025-11-20T12:00:00";
const startDateString = ""; // deja vacío para usar el momento en que se abra la página
const expiryDays = 5; // cambiar a 4 o 5 según prefieras

const card = document.getElementById('card');
const countdownEl = document.getElementById('countdown');

const startDate = startDateString ? new Date(startDateString) : new Date();
const expiryDate = new Date(startDate.getTime() + expiryDays * 24 * 60 * 60 * 1000);

function pad(n){return n.toString().padStart(2,'0')}

function update(){
  const now = new Date();
  if(now >= expiryDate){
    card.hidden = true;
    return;
  }
  const diff = expiryDate - now;
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor(diff / (1000*60*60) % 24);
  const minutes = Math.floor(diff / (1000*60) % 60);
  const seconds = Math.floor(diff / 1000 % 60);
  countdownEl.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s — queda`;
}

update();
const timer = setInterval(update, 1000);

// Nota: Para cambiar el mensaje, edita el contenido del elemento con id="message" en el HTML.
