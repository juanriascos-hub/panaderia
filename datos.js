// Datos del local que usan sencilla.html y llamativa.html.
// Los nombres, precios y textos se cambian directo en cada página.
const WHATSAPP = ''; // 57 y el celular del local, sin espacios. Vacío, WhatsApp pregunta a quién enviarle el mensaje.
const SALE = [['5:30', 'el pandebono'], ['6:30', 'el pan aliñado'], ['7:00', 'el buñuelo'], ['9:00', 'la almojábana'], ['16:00', 'el roscón']];
const CIERRA = '20:30';

const minutos = t => { const [h, m] = t.split(':'); return h * 60 + +m; };
const hora = t => { const [h, m] = t.split(':'); return `${h % 12 || 12}:${m} ${h < 12 ? 'a.m.' : 'p.m.'}`; };

function aviso(ahora) { // ahora: hora en 24 horas, como '15:26'
  const a = minutos(ahora), abre = SALE[0][0];
  if (a < minutos(abre)) return `Abrimos hoy a las ${hora(abre)}`;
  if (a >= minutos(CIERRA)) return `Abrimos mañana a las ${hora(abre)}`;
  const sigue = SALE.find(([t]) => minutos(t) > a);
  return `Abierto hasta las ${hora(CIERRA)}` + (sigue ? ` Lo próximo en salir: ${sigue[1]}, a las ${hora(sigue[0])}` : '');
}

// Hora de Cali, aunque el celular esté en otra zona
document.getElementById('aviso').textContent = aviso(new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit' }));
document.querySelectorAll('[data-pide]').forEach(a => a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Buenas, quiero ' + a.dataset.pide)}`);
