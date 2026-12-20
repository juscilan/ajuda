import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_LANG,
  createTranslator,
  getInitialLang,
  isSupportedLang,
  langToHtml,
  langToLocale
} from '../lib/i18n.mjs';

const translations = {
  pt: { cta_btn: 'Doar com Pix', only_pt: 'Somente PT' },
  en: { cta_btn: 'Donate with Pix' }
};

function fakeStorage(lang) {
  return {
    getItem(key) {
      return key === 'lang' ? lang : null;
    },
    setItem() {}
  };
}

test('isSupportedLang aceita apenas pt e en', () => {
  assert.equal(isSupportedLang('pt'), true);
  assert.equal(isSupportedLang('en'), true);
  assert.equal(isSupportedLang('fr'), false);
  assert.equal(isSupportedLang(null), false);
});

test('getInitialLang prioriza parametro da URL', () => {
  assert.equal(getInitialLang('?lang=en', fakeStorage('pt')), 'en');
  assert.equal(getInitialLang('?lang=pt&foo=1', fakeStorage('en')), 'pt');
});

test('getInitialLang usa localStorage quando a URL nao define idioma', () => {
  assert.equal(getInitialLang('', fakeStorage('en')), 'en');
  assert.equal(getInitialLang('?lang=xxx', fakeStorage('pt')), 'pt');
});

test('getInitialLang retorna pt como padrao', () => {
  assert.equal(getInitialLang('', fakeStorage('fr')), DEFAULT_LANG);
  assert.equal(getInitialLang('?lang=fr', null), DEFAULT_LANG);
  assert.equal(getInitialLang('', null), DEFAULT_LANG);
});

test('createTranslator usa o idioma atual com fallback para pt', () => {
  let lang = 'pt';
  const t = createTranslator(translations, () => lang);

  assert.equal(t('cta_btn'), 'Doar com Pix');
  assert.equal(t('only_pt'), 'Somente PT');

  lang = 'en';
  assert.equal(t('cta_btn'), 'Donate with Pix');
  assert.equal(t('only_pt'), 'Somente PT');
  assert.equal(t('inexistente'), '');
});

test('createTranslator lida com idioma desconhecido', () => {
  const t = createTranslator(translations, () => 'xx');
  assert.equal(t('cta_btn'), 'Doar com Pix');
});

test('langToHtml e langToLocale mapeiam os idiomas', () => {
  assert.equal(langToHtml('pt'), 'pt-BR');
  assert.equal(langToHtml('en'), 'en');
  assert.equal(langToLocale('pt'), 'pt_BR');
  assert.equal(langToLocale('en'), 'en_US');
});
