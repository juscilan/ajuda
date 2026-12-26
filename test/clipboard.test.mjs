import test from 'node:test';
import assert from 'node:assert/strict';

import { copyText, legacyCopy } from '../lib/clipboard.mjs';

function makeEnv({ execCommand = true, clipboardText = null, clipboardFails = false } = {}) {
  let copiedViaExec = '';
  let copiedViaApi = '';
  const appendChild = [];
  let activeElement = { focus: () => {} };

  function createElement(tag) {
    assert.equal(tag, 'textarea');
    return {
      value: '',
      style: {},
      contentEditable: 'false',
      readOnly: true,
      select() {},
      setSelectionRange() {},
      focus() { activeElement = this; },
      remove() {}
    };
  }

  const doc = {
    get activeElement() { return activeElement; },
    createElement,
    body: {
      appendChild(el) { appendChild.push(el); }
    },
    execCommand(cmd) {
      assert.equal(cmd, 'copy');
      if (!execCommand) return false;
      copiedViaExec = appendChild.at(-1).value;
      return true;
    }
  };

  const nav = {
    clipboard: {
      async writeText(text) {
        if (clipboardFails) throw new Error('denied');
        copiedViaApi = text;
      }
    }
  };

  return {
    doc,
    nav,
    get copiedViaExec() { return copiedViaExec; },
    get copiedViaApi() { return copiedViaApi; },
    get appendCount() { return appendChild.length; }
  };
}

test('legacyCopy copia de forma sincrona e limpa o textarea', async () => {
  const env = makeEnv();
  assert.equal(legacyCopy('07342140228', { document: env.doc }), true);
  assert.equal(env.copiedViaExec, '07342140228');
  assert.equal(await copyText('07342140228', { document: env.doc }), true);
  assert.equal(env.copiedViaApi, '');
});

test('copyText usa a Clipboard API quando execCommand falha', async () => {
  const env = makeEnv({ execCommand: false });
  assert.equal(await copyText('13292597188', { document: env.doc, navigator: env.nav }), true);
  assert.equal(env.copiedViaApi, '13292597188');
});

test('copyText retorna false quando ambos os metodos falham ou o texto e vazio', async () => {
  const env = makeEnv({ execCommand: false, clipboardFails: true });
  assert.equal(await copyText('07342140228', { document: env.doc, navigator: env.nav }), false);
  assert.equal(await copyText('', { document: env.doc, navigator: env.nav }), false);
});
