/**
 * Cópia de texto para navegadores HTTPS, HTTP e WebViews (inclui iOS Safari).
 *
 * A tentativa via `execCommand` roda de forma síncrona dentro do gesto de clique,
 * preservando a ativação do usuário; a Clipboard API é usada como segunda opção,
 * já que `navigator.clipboard` pode ser bloqueado em contextos não seguros ou iframes.
 */

function focusElement(el, win) {
  try {
    if (win && typeof win.focusWithoutScrolling === 'function') {
      win.focusWithoutScrolling(el);
      return;
    }
    el.focus({ preventScroll: true });
  } catch (e) {
    try {
      el.focus();
    } catch (ignored) {
      // Elemento pode não ser focável neste ambiente.
    }
  }
}

export function legacyCopy(text, env = {}) {
  const doc = env.document || globalThis.document;
  const win = env.window || globalThis.window;
  if (!doc || typeof doc.createElement !== 'function' || !doc.body) return false;

  const previousFocus = doc.activeElement;
  const ta = doc.createElement('textarea');
  ta.value = String(text);
  ta.contentEditable = 'true';
  ta.readOnly = false;
  ta.style.position = 'fixed';
  ta.style.top = '0';
  ta.style.left = '0';
  ta.style.width = '1px';
  ta.style.height = '1px';
  ta.style.padding = '0';
  ta.style.border = '0';
  ta.style.opacity = '0';
  ta.style.fontSize = '16px';
  doc.body.appendChild(ta);

  let ok = false;
  try {
    focusElement(ta, win);
    if (typeof ta.select === 'function') ta.select();
    if (typeof ta.setSelectionRange === 'function') {
      ta.setSelectionRange(0, ta.value.length);
    }
    ok = Boolean(typeof doc.execCommand === 'function' && doc.execCommand('copy'));
  } catch (e) {
    ok = false;
  } finally {
    if (typeof ta.remove === 'function') ta.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      focusElement(previousFocus, win);
    }
  }
  return ok;
}

export async function copyText(text, env = {}) {
  const value = String(text ?? '');
  if (!value) return false;
  if (legacyCopy(value, env)) return true;

  const nav = env.navigator || globalThis.navigator;
  if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
    try {
      await nav.clipboard.writeText(value);
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
}
