// Validación PRÁCTICA de email (no RFC 5322 completo — decisión consciente).
// Forma esperada: <local>@<dominio>.<tld>
//   - local:   1+ chars de [A-Za-z0-9_+-], grupos separados por punto (sin puntos consecutivos ni al borde)
//   - dominio: uno o más labels alfanuméricos separados por punto
//   - tld:     2+ letras al final
const EMAIL_RE = /^[A-Za-z0-9_+-]+(?:\.[A-Za-z0-9_+-]+)*@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

/**
 * @param {string} email
 * @returns {boolean} true si el email tiene formato válido para uso práctico
 */
function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length === 0) return false;
  return EMAIL_RE.test(trimmed);
}

module.exports = { isValidEmail };
