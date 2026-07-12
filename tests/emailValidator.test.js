// Tests con el runner nativo de Node (node:test) — cero dependencias externas.
// Correr: node --test
const { test } = require('node:test');
const assert = require('node:assert');
const { isValidEmail } = require('../src/emailValidator');

const validos = [
  'user@example.com',
  'first.last@sub.domain.co',
  'name+tag@gmail.com',
  'x@y.io',
];

const invalidos = [
  '',                 // vacío
  'plainaddress',     // sin @
  '@nolocal.com',     // sin parte local
  'user@',            // sin dominio
  'user@@x.com',      // doble @
  'user@ space.com',  // espacio en el dominio
  'user@notld',       // sin TLD
  'a@b..c',           // puntos consecutivos en el dominio
];

for (const email of validos) {
  test(`válido: ${email}`, () => {
    assert.strictEqual(isValidEmail(email), true);
  });
}

for (const email of invalidos) {
  test(`inválido: ${JSON.stringify(email)}`, () => {
    assert.strictEqual(isValidEmail(email), false);
  });
}
