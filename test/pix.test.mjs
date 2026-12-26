import test from 'node:test';
import assert from 'node:assert/strict';

import {
  EXPECTED_PAYLOAD,
  EXPECTED_PAYLOADS,
  PIX_CONFIG,
  PIX_RECIPIENTS,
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
  assert.equal(tlv('59', 'DAIN DA SILVA'), '5913DAIN DA SILVA');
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
  for (const payload of EXPECTED_PAYLOADS) {
    assert.equal(crc16Ccitt(payload.slice(0, -8) + '6304'), payload.slice(-4));
  }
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
  assert.equal(sanitizeMerchantName('Dain Da silva'), 'DAIN DA SILVA');
  assert.equal(sanitizeMerchantName('Marcos Manuel João Bocas'), 'MARCOS MANUEL JOAO BOCAS');
  assert.equal(sanitizeMerchantName('Missionário - Fernado Luis Fernando'), 'MISSIONARIO - FERNADO LUI');
  assert.equal(sanitizeMerchantName('Ajude Moçambique'), 'AJUDE MOCAMBIQUE');
  assert.equal(sanitizeMerchantName('Missionário Fern@ndo'), 'MISSIONARIO FERNNDO');
});

test('buildPixPayload reproduz os QRs publicados', () => {
  assert.equal(buildPixPayload(), EXPECTED_PAYLOAD);
  assert.equal(EXPECTED_PAYLOAD, EXPECTED_PAYLOADS[0]);
  PIX_RECIPIENTS.forEach((recipient, index) => {
    assert.equal(
      buildPixPayload({ key: recipient.key, merchantName: recipient.merchantName }),
      EXPECTED_PAYLOADS[index]
    );
    assert.equal(validatePixPayload(EXPECTED_PAYLOADS[index]).valid, true);
  });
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
  assert.deepEqual(parsePixPayload(EXPECTED_PAYLOADS[0]), {
    payloadFormatIndicator: '01',
    gui: 'br.gov.bcb.pix',
    key: '07342140228',
    mcc: '0000',
    currency: '986',
    country: 'BR',
    merchantName: 'DAIN DA SILVA',
    merchantCity: 'SAO PAULO',
    txid: '***',
    crc: '58DA'
  });
  assert.deepEqual(parsePixPayload(EXPECTED_PAYLOADS[1]), {
    payloadFormatIndicator: '01',
    gui: 'br.gov.bcb.pix',
    key: '13292597188',
    mcc: '0000',
    currency: '986',
    country: 'BR',
    merchantName: 'MARCOS MANUEL JOAO BOCAS',
    merchantCity: 'SAO PAULO',
    txid: '***',
    crc: '7F7C'
  });
});

test('validatePixPayload aprova payloads publicados e detecta corrupcao', () => {
  for (const payload of EXPECTED_PAYLOADS) {
    assert.deepEqual(validatePixPayload(payload), {
      valid: true,
      errors: [],
      parsed: parsePixPayload(payload)
    });

    const badCrc = validatePixPayload(payload.slice(0, -1) + '0');
    assert.equal(badCrc.valid, false);
    assert.ok(badCrc.errors.includes('CRC invalido'));

    const badGui = validatePixPayload(payload.replace('br.gov.bcb.pix', 'br.gov.bcb.xix'));
    assert.equal(badGui.valid, false);
    assert.ok(badGui.errors.includes('GUI Pix invalido'));
  }
});

test('configuracao publicada usa os dois recebedores e cidade esperados', () => {
  assert.equal(PIX_CONFIG.key, PIX_RECIPIENTS[0].key);
  assert.equal(PIX_CONFIG.merchantName, PIX_RECIPIENTS[0].merchantName);
  assert.equal(PIX_CONFIG.merchantCity, 'SAO PAULO');
  assert.deepEqual(
    PIX_RECIPIENTS.map((r) => [r.name, r.key, r.merchantName]),
    [
      ['Dain Da silva', '07342140228', 'DAIN DA SILVA'],
      ['Marcos Manuel João Bocas', '13292597188', 'MARCOS MANUEL JOAO BOCAS']
    ]
  );
});

test('lib/pix.mjs funciona sem globalThis.Buffer (compatibilidade com navegador)', async () => {
  const originalBuffer = globalThis.Buffer;
  delete globalThis.Buffer;
  try {
    const browserPix = await import(`../lib/pix.mjs?no-buffer=${Date.now()}`);
    assert.equal(browserPix.crc16Ccitt('123456789'), '29B1');
    assert.equal(browserPix.EXPECTED_PAYLOAD, EXPECTED_PAYLOAD);
    assert.deepEqual(browserPix.EXPECTED_PAYLOADS, EXPECTED_PAYLOADS);
  } finally {
    globalThis.Buffer = originalBuffer;
  }
});
