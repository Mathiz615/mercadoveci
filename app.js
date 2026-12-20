// Cambiar entre las 3 pantallas principales (Clientes, Vendedores, Compra Fácil)
function switchScreen(num) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`screen-${num}`).classList.add('active');
  document.querySelector(`.role-btn[data-target="${num}"]`).classList.add('active');
}

// Navegación interna de 4 opciones en Clientes (Buscar, Categoría, Seguimiento, Perfil)
function switchClientTab(tabName) {
  document.querySelectorAll('.client-subview').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.c-nav-item').forEach(n => n.classList.remove('active'));

  document.getElementById(`c-tab-${tabName}`).classList.add('active');
  document.querySelector(`.c-nav-item[data-ctab="${tabName}"]`).classList.add('active');
}

// Notificación flotante (Toast)
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Filtro de puestos abiertos y cerrados en Pantalla 1
function filterStores(status, btn) {
  document.querySelectorAll('.filters-row .chip').forEach(c => c.classList.remove('active-chip'));
  btn.classList.add('active-chip');

  document.querySelectorAll('.store-card').forEach(card => {
    if (status === 'todos' || card.dataset.status === status) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// Autocompletado de búsqueda en Pantalla 1
const productsDB = [
  'Papa blanca (S/ 2.80/kg)',
  'Papa Yungay (S/ 3.00/kg)',
  'Arroz costeño extra (S/ 4.50/kg)',
  'Huevos pardos x 12 (S/ 8.50)',
  'Leche fresca Gloria (S/ 4.20)',
  'Naranja de jugo (S/ 3.50/kg)'
];

const searchInput = document.getElementById('searchInput');
const autocompleteList = document.getElementById('autocompleteList');

searchInput.addEventListener('input', () => {
  const val = searchInput.value.toLowerCase().trim();
  autocompleteList.innerHTML = '';
  if (!val) return;

  const matches = productsDB.filter(item => item.toLowerCase().includes(val));
  matches.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    li.onclick = () => {
      searchInput.value = item;
      autocompleteList.innerHTML = '';
      showToast(`🔍 Seleccionaste: ${item}`);
    };
    autocompleteList.appendChild(li);
  });
});

// Pantalla 2: Stock, Seguimiento y Audio
function toggleStock(btn) {
  if (btn.classList.contains('in-stock')) {
    btn.classList.remove('in-stock');
    btn.classList.add('out-stock');
    btn.textContent = 'Agotado';
  } else {
    btn.classList.remove('out-stock');
    btn.classList.add('in-stock');
    btn.textContent = 'En stock';
  }
}

function setStep(btn) {
  document.querySelectorAll('.step-btn').forEach(b => b.classList.remove('active-step'));
  btn.classList.add('active-step');
  showToast(`📦 Estado actualizado a: ${btn.textContent}`);
}

function sendVoiceMsg() {
  const log = document.getElementById('voiceChatLog');
  const msg = document.createElement('div');
  msg.className = 'msg-out';
  msg.textContent = '▶️ Audio enviado (0:06) - "Hola Carla, sí tenemos papa fresca"';
  log.appendChild(msg);
  showToast('🎙️ Mensaje de voz enviado a Carla Quispe');
}

// Pantalla 3: Tarjeta de Compra Realizada (Desplegar detalles, Editar y Confirmar)
let orangeKg = 2;

function togglePurchaseDetails() {
  const details = document.getElementById('purchaseDetails');
  const icon = document.getElementById('expandIcon');
  const isHidden = details.classList.toggle('hidden');
  icon.textContent = isHidden ? '▼' : '▲';
  document.getElementById('purchaseCard').setAttribute('aria-expanded', String(!isHidden));
}

function editOrangeQty() {
  orangeKg = orangeKg === 2 ? 3 : 2;
  const orangeSubtotal = (orangeKg * 3.5).toFixed(2);
  const newTotal = (parseFloat(orangeSubtotal) + 4.5 + 4.5).toFixed(2);

  document.getElementById('itemOrangeText').innerHTML = `• ${orangeKg} kg de naranja de jugo — <strong>S/ ${orangeSubtotal}</strong>`;
  document.getElementById('summaryMainTitle').textContent = `Pedido #104 - Total: S/ ${newTotal}`;
  showToast(`✏️ Cantidad editada a ${orangeKg} kg de naranja`);
}

function confirmPurchaseCard() {
  showToast('🎉 ¡Compra confirmada con éxito!');
}

// Accesibilidad y Voz en Pantalla 3
function toggleLargeText() {
  document.getElementById('phoneFrame').classList.toggle('large-text');
  showToast('🔠 Tamaño de letra ajustado');
}

function toggleContrast() {
  document.getElementById('phoneFrame').classList.toggle('high-contrast');
  showToast('◐ Contraste ajustado');
}

function readAloud() {
  const title = document.getElementById('summaryMainTitle').textContent;
  const text = `Paso 2 de 3. ${title}, en Bodega Don Tito. Toca la tarjeta para editar o confirmar tu compra.`;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-PE';
    window.speechSynthesis.speak(utterance);
  }
  showToast('🔊 Leyendo resumen en voz alta...');
}

function startVoiceConfirm() {
  document.getElementById('voiceConfirmBox').classList.remove('hidden');
}

function saveVoiceOrder() {
  document.getElementById('voiceConfirmBox').classList.add('hidden');
  showToast('✅ Pedido guardado mediante confirmación por voz');
}

function cancelVoiceOrder() {
  document.getElementById('voiceConfirmBox').classList.add('hidden');
  showToast('❌ Confirmación por voz cancelada');
}

function sendComplaint() {
  const input = document.getElementById('complaintInput');
  if (!input.value.trim()) {
    showToast('⚠️ Escribe el detalle de tu reclamo primero');
    return;
  }
  input.value = '';
  showToast('📖 Reclamo registrado en el Libro de Reclamaciones');
}

// Estado real de cada puesto (abierto o cerrado) según la hora de Lima (UTC-5)
const NOMBRES_DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

function horaDeLima() {
  const ahora = new Date();
  const utc = ahora.getTime() + ahora.getTimezoneOffset() * 60000;
  return new Date(utc - 5 * 60 * 60000);
}

function aMinutos(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function textoProximaApertura(dias, diaHoy, minutoActual, abre, abreTexto) {
  if (dias.includes(diaHoy) && minutoActual < abre) return `Abre hoy a las ${abreTexto}`;
  for (let i = 1; i <= 7; i++) {
    const dia = (diaHoy + i) % 7;
    if (dias.includes(dia)) {
      return i === 1 ? `Abre mañana a las ${abreTexto}` : `Abre el ${NOMBRES_DIAS[dia]} a las ${abreTexto}`;
    }
  }
  return 'Sin horario';
}

function actualizarEstadoPuestos() {
  const lima = horaDeLima();
  const diaHoy = lima.getDay();
  const minutoActual = lima.getHours() * 60 + lima.getMinutes();

  document.querySelectorAll('.store-card[data-abre]').forEach(card => {
    const dias = card.dataset.dias.split(',').map(Number);
    const abre = aMinutos(card.dataset.abre);
    const cierra = aMinutos(card.dataset.cierra);
    const abierto = dias.includes(diaHoy) && minutoActual >= abre && minutoActual < cierra;

    card.dataset.status = abierto ? 'abierto' : 'cerrado';
    card.classList.toggle('store-closed', !abierto);

    const pill = card.querySelector('.status-pill');
    pill.className = 'status-pill ' + (abierto ? 'open' : 'closed');
    pill.textContent = abierto ? '🟢 Abierto' : '🔴 Cerrado';

    card.querySelectorAll('.solo-abierto').forEach(el => { el.hidden = !abierto; });
    card.querySelectorAll('.solo-cerrado').forEach(el => { el.hidden = abierto; });

    const boton = card.querySelector('.btn-locked');
    if (boton) boton.textContent = textoProximaApertura(dias, diaHoy, minutoActual, abre, card.dataset.abre);
  });

  // Vuelve a aplicar el filtro que esté elegido
  const chipActivo = document.querySelector('.filters-row .chip.active-chip');
  if (chipActivo) chipActivo.click();
}

actualizarEstadoPuestos();
setInterval(actualizarEstadoPuestos, 60000);
