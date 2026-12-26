const UTF8_ENCODER = new TextEncoder();

export const PIX_CONFIG = Object.freeze({
  key: '07342140228',
  merchantName: 'DAIN DA SILVA',
  merchantCity: 'SAO PAULO',
  txid: '***',
  currency: '986',
  country: 'BR',
  mcc: '0000',
  gui: 'br.gov.bcb.pix'
});

export const PIX_RECIPIENTS = Object.freeze([
  Object.freeze({ id: 'dain', name: 'Dain Da silva', key: '07342140228', merchantName: 'DAIN DA SILVA' }),
  Object.freeze({ id: 'marcos', name: 'Marcos Manuel João Bocas', key: '13292597188', merchantName: 'MARCOS MANUEL JOAO BOCAS' })
]);

export const EXPECTED_PAYLOAD = buildPixPayload();

export const EXPECTED_PAYLOADS = Object.freeze(
  PIX_RECIPIENTS.map((recipient) => buildPixPayload({
    key: recipient.key,
    merchantName: recipient.merchantName
  }))
);

export function tlv(id, value) {
  const text = String(value);
  return `${String(id).padStart(2, '0')}${String(text.length).padStart(2, '0')}${text}`;
}

export function parseTlv(payload) {
  const result = [];
  let index = 0;

  while (index < payload.length) {
    const id = payload.slice(index, index + 2);
    const size = Number(payload.slice(index + 2, index + 4));
    const value = payload.slice(index + 4, index + 4 + size);

    if (!/^\d{2}$/.test(id) || !/^\d{2}$/.test(payload.slice(index + 2, index + 4)) || value.length !== size) {
      throw new Error(`TLV invalido no offset ${index}`);
    }

    result.push({ id, value });
    index += 4 + size;
  }

  return result;
}

export function crc16Ccitt(data) {
  let crc = 0xffff;

  for (const byte of UTF8_ENCODER.encode(String(data))) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function normalizePixKey(key) {
  const trimmed = String(key).trim();
  const digits = trimmed.replace(/\D/g, '');

  if (/^\d{11}$/.test(digits) && /^[\d.\s-]+$/.test(trimmed)) return digits;
  if (/^\d{14}$/.test(digits) && /^[\d./\s-]+$/.test(trimmed)) return digits;

  return trimmed;
}

export function isValidCpf(value) {
  const cpf = normalizePixKey(value);
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;

  const digits = [...cpf].map(Number);
  const checkDigit = (length) => {
    const sum = digits.slice(0, length).reduce((total, digit, index) => total + digit * (length + 1 - index), 0);
    const rest = sum % 11;
    return rest < 2 ? 0 : 11 - rest;
  };

  return checkDigit(9) === digits[9] && checkDigit(10) === digits[10];
}

export function sanitizeMerchantName(name, maxLength = 25) {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9 /.\-&]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function buildPixPayload(options = {}) {
  const config = { ...PIX_CONFIG, ...options };
  const key = normalizePixKey(config.key);
  const merchantName = sanitizeMerchantName(config.merchantName);
  const merchantCity = sanitizeMerchantName(config.merchantCity, 15);

  if (!key || key.length > 77) throw new Error('Chave Pix invalida');
  if (!merchantName) throw new Error('Nome do recebedor obrigatorio');

  const merchantAccount = tlv('00', config.gui) + tlv('01', key);
  const body =
    tlv('00', '01') +
    tlv('26', merchantAccount) +
    tlv('52', config.mcc) +
    tlv('53', config.currency) +
    tlv('58', config.country) +
    tlv('59', merchantName) +
    tlv('60', merchantCity) +
    tlv('62', tlv('05', config.txid));

  return body + tlv('63', crc16Ccitt(body + '6304'));
}

export function parsePixPayload(payload) {
  const fields = parseTlv(payload);
  const byId = Object.fromEntries(fields.map(({ id, value }) => [id, value]));
  const merchantAccount = parseTlv(byId['26'] || '');
  const accountById = Object.fromEntries(merchantAccount.map(({ id, value }) => [id, value]));
  const additionalData = parseTlv(byId['62'] || '');
  const additionalById = Object.fromEntries(additionalData.map(({ id, value }) => [id, value]));

  return {
    payloadFormatIndicator: byId['00'],
    gui: accountById['00'],
    key: accountById['01'],
    mcc: byId['52'],
    currency: byId['53'],
    country: byId['58'],
    merchantName: byId['59'],
    merchantCity: byId['60'],
    txid: additionalById['05'],
    crc: byId['63']
  };
}

export function validatePixPayload(payload) {
  const errors = [];
  const parsed = parsePixPayload(payload);

  if (parsed.payloadFormatIndicator !== '01') errors.push('Payload Format Indicator invalido');
  if (parsed.gui !== PIX_CONFIG.gui) errors.push('GUI Pix invalido');
  if (!parsed.key || parsed.key.length > 77) errors.push('Chave Pix invalida');
  if (isValidCpf(parsed.key) === false && !/^[@+\w.-]+$/.test(parsed.key)) errors.push('Chave Pix malformada');
  if (!parsed.merchantName || parsed.merchantName.length > 25) errors.push('Nome do recebedor invalido');
  if (parsed.merchantCity && parsed.merchantCity.length > 15) errors.push('Cidade invalida');
  if (parsed.currency !== PIX_CONFIG.currency) errors.push('Moeda invalida');
  if (parsed.country !== PIX_CONFIG.country) errors.push('Pais invalido');
  if (!parsed.txid) errors.push('TxId ausente');
  if (parsed.crc !== crc16Ccitt(payload.slice(0, -8) + '6304')) errors.push('CRC invalido');

  return { valid: errors.length === 0, errors, parsed };
}
