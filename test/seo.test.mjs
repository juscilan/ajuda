import test from 'node:test';
import assert from 'node:assert/strict';

import { SITE_URL, buildCanonicalUrl, buildFaqSchema } from '../lib/seo.mjs';

test('buildCanonicalUrl gera URL canonica por idioma sem parametros extras', () => {
  assert.equal(buildCanonicalUrl(SITE_URL, 'pt'), 'https://ajude.juscilan.com/?lang=pt');
  assert.equal(buildCanonicalUrl('https://ajude.juscilan.com/', 'en'), 'https://ajude.juscilan.com/?lang=en');
});

test('buildFaqSchema monta FAQPage com perguntas e respostas', () => {
  const schema = buildFaqSchema([
    { question: 'Como doar?', answer: 'Pelo Pix.' },
    { question: '', answer: 'Ignorada' }
  ], 'https://ajude.juscilan.com/?lang=pt');

  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema['@id'], 'https://ajude.juscilan.com/?lang=pt#faq');
  assert.equal(schema.mainEntity.length, 1);
  assert.deepEqual(schema.mainEntity[0], {
    '@type': 'Question',
    name: 'Como doar?',
    acceptedAnswer: { '@type': 'Answer', text: 'Pelo Pix.' }
  });
});

test('buildFaqSchema rejeita lista vazia', () => {
  assert.throws(() => buildFaqSchema([]), /FAQ sem perguntas validas/);
});
