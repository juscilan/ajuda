import test from 'node:test';
import assert from 'node:assert/strict';

import {
  EXPECTED_PAYLOAD,
  PIX_CONFIG,
  buildPixPayload,
  crc16Ccitt,
  isValidCpf,
  normalizePixKey,
  parsePixPayload,
  parseTlv,
  sanitizeMerchantName,
  tlv,
  validatePixPayload
} from '../lib/pix.mjs';

test('tlv codifica id e tamanho com dois digitos', () => {
  assert.equal(tlv('00', '01'), '000201');
  assert.equal(tlv('59', 'MISSIONARIO FERNANDO'), '5920MISSIONARIO FERNANDO');
  assert.equal(tlv('1', 'BR'), '0102BR');
});

test('parseTlv decompoe e rejeita payload malformado', () => {
  assert.deepEqual(parseTlv('0002015303986'), [
    { id: '00', value: '01' },
    { id: '53', value: '986' }
  ]);
  assert.throws(() => parseTlv('0002'), /TLV invalido/);
  assert.throws(() => parseTlv('00020159'), /TLV invalido/);
});

test('crc16Ccitt usa polinomio 0x1021 com inicializacao 0xFFFF', () => {
  assert.equal(crc16Ccitt('123456789'), '29B1');
  assert.equal(crc16Ccitt(EXPECTED_PAYLOAD.slice(0, -8) + '6304'), 'DA9A');
});

test('normalizePixKey remove pontuacao de CPF e CNPJ', () => {
  assert.equal(normalizePixKey('132.584.221-41'), '13258422141');
  assert.equal(normalizePixKey(' 12.345.678/0001-90 '), '12345678000190');
  assert.equal(normalizePixKey('+5511999998888'), '+5511999998888');
  assert.equal(normalizePixKey('joao@example.com'), 'joao@example.com');
  assert.equal(normalizePixKey('123e4567-e12b-12d1-a456-426655440000'), '123e4567-e12b-12d1-a456-426655440000');
});

test('isValidCpf valida digitos verificadores', () => {
  assert.equal(isValidCpf('132.584.221-41'), true);
  assert.equal(isValidCpf('13258422141'), true);
  assert.equal(isValidCpf('132.584.221-42'), false);
  assert.equal(isValidCpf('111.111.111-11'), false);
  assert.equal(isValidCpf('123'), false);
});

test('sanitizeMerchantName remove acentos, limita a 25 caracteres e usa ANS', () => {
  assert.equal(sanitizeMerchantName('Missionário - Fernado Luis Fernando'), 'MISSIONARIO - FERNADO LUI');
  assert.equal(sanitizeMerchantName('Ajude Moçambique'), 'AJUDE MOCAMBIQUE');
  assert.equal(sanitizeMerchantName('Missionário Fern@ndo'), 'MISSIONARIO FERNNDO');
});

test('buildPixPayload reproduz o QR publicado', () => {
  assert.equal(buildPixPayload(), EXPECTED_PAYLOAD);
});

test('buildPixPayload aceita chave e recebedor customizados', () => {
  const payload = buildPixPayload({
    key: '132.584.221-41',
    merchantName: 'Outro Recebedor',
    merchantCity: 'Maputo',
    txid: 'ABC123'
  });
  const parsed = parsePixPayload(payload);

  assert.equal(parsed.key, '13258422141');
  assert.equal(parsed.merchantName, 'OUTRO RECEBEDOR');
  assert.equal(parsed.merchantCity, 'MAPUTO');
  assert.equal(parsed.txid, 'ABC123');
  assert.equal(parsed.crc, crc16Ccitt(payload.slice(0, -8) + '6304'));
});

test('buildPixPayload rejeita entradas invalidas', () => {
  assert.throws(() => buildPixPayload({ key: '' }), /Chave Pix invalida/);
  assert.throws(() => buildPixPayload({ key: 'a'.repeat(78) }), /Chave Pix invalida/);
  assert.throws(() => buildPixPayload({ merchantName: ' ' }), /Nome do recebedor obrigatorio/);
});

test('parsePixPayload extrai todos os campos do BR Code', () => {
  assert.deepEqual(parsePixPayload(EXPECTED_PAYLOAD), {
    payloadFormatIndicator: '01',
    gui: 'br.gov.bcb.pix',
    key: '13258422141',
    mcc: '0000',
    currency: '986',
    country: 'BR',
    merchantName: 'MISSIONARIO FERNANDO',
    merchantCity: 'SAO PAULO',
    txid: '***',
    crc: 'DA9A'
  });
});

test('validatePixPayload aprova payload correto e detecta corrupcao', () => {
  assert.deepEqual(validatePixPayload(EXPECTED_PAYLOAD), {
    valid: true,
    errors: [],
    parsed: parsePixPayload(EXPECTED_PAYLOAD)
  });

  const badCrc = validatePixPayload(EXPECTED_PAYLOAD.slice(0, -1) + '0');
  assert.equal(badCrc.valid, false);
  assert.ok(badCrc.errors.includes('CRC invalido'));

  const badGui = validatePixPayload(EXPECTED_PAYLOAD.replace('br.gov.bcb.pix', 'br.gov.bcb.xix'));
  assert.equal(badGui.valid, false);
  assert.ok(badGui.errors.includes('GUI Pix invalido'));
});

test('configuracao publicada usa recebedor e cidade esperados', () => {
  assert.equal(PIX_CONFIG.key, '13258422141');
  assert.equal(PIX_CONFIG.merchantName, 'MISSIONARIO FERNANDO');
  assert.equal(PIX_CONFIG.merchantCity, 'SAO PAULO');
});
