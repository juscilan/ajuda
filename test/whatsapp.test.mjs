import test from 'node:test';
import assert from 'node:assert/strict';

import { buildWhatsAppUrl } from '../lib/whatsapp.mjs';

test('buildWhatsAppUrl adiciona DDI 55 a chave de telefone brasileira', () => {
  assert.equal(buildWhatsAppUrl('07342140228'), 'https://wa.me/5507342140228');
  assert.equal(buildWhatsAppUrl('13292597188'), 'https://wa.me/5513292597188');
});

test('buildWhatsAppUrl preserva numero com DDI e codifica a mensagem', () => {
  assert.equal(
    buildWhatsAppUrl('55 07342140228', 'Olá! Segue o comprovante.'),
    'https://wa.me/5507342140228?text=Ol%C3%A1!%20Segue%20o%20comprovante.'
  );
});

test('buildWhatsAppUrl ignora mensagem vazia e rejeita chave invalida', () => {
  assert.equal(buildWhatsAppUrl('07342140228', '   '), 'https://wa.me/5507342140228');
  assert.throws(() => buildWhatsAppUrl(''), /Chave Pix invalida/);
});
