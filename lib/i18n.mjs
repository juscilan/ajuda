export const SUPPORTED_LANGS = ['pt', 'en'];
export const DEFAULT_LANG = 'pt';

export function isSupportedLang(lang) {
  return SUPPORTED_LANGS.includes(lang);
}

export function getInitialLang(search = '', storage = null) {
  const params = new URLSearchParams(search);
  const urlLang = params.get('lang');
  if (isSupportedLang(urlLang)) return urlLang;

  const stored = storage && typeof storage.getItem === 'function' ? storage.getItem('lang') : null;
  if (isSupportedLang(stored)) return stored;

  return DEFAULT_LANG;
}

export function createTranslator(translations, getLang) {
  return function translate(key) {
    const lang = getLang();
    const table = translations[lang] || translations[DEFAULT_LANG] || {};
    return table[key] || (translations[DEFAULT_LANG] || {})[key] || '';
  };
}

export function langToHtml(lang) {
  return lang === 'pt' ? 'pt-BR' : 'en';
}

export function langToLocale(lang) {
  return lang === 'pt' ? 'pt_BR' : 'en_US';
}
