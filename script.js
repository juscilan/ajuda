/**
 * Ajude Moçambique - i18n + interactions
 * Default language: Portuguese (pt)
 */
import { copyText } from './lib/clipboard.mjs';
import { createTranslator, getInitialLang, langToHtml, langToLocale } from './lib/i18n.mjs';
import { normalizePixKey } from './lib/pix.mjs';
import { buildCanonicalUrl, buildFaqSchema } from './lib/seo.mjs';
import { buildWhatsAppUrl } from './lib/whatsapp.mjs';

(function () {
  'use strict';

  const translations = {
    pt: {
      meta_title: 'Ajude Crianças em Moçambique | Doação via Pix',
      meta_description: 'Ajude crianças em Moçambique com doação via Pix: escaneie o QR Code ou copie a chave e leve alimento, cuidado e esperança.',
      og_title: 'Ajude Crianças em Moçambique | Doação via Pix',
      og_description: 'Sua doação via Pix transforma a vida de crianças em Moçambique. Participe dessa corrente de amor.',
      skip: 'Ir para a doação',
      nav_cta: 'Doar agora',
      hero_eyebrow: 'Ajude crianças em Moçambique • Doação via Pix',
      hero_title: 'Pequenos gestos.<br><span class="highlight">Grandes mudanças.</span>',
      hero_lead: 'Crianças em Moçambique precisam da nossa ajuda. Sua doação via Pix leva alimento, cuidado e esperança para quem mais precisa.',
      hero_cta_primary: 'Quero ajudar agora',
      hero_cta_secondary: 'Conheça a causa',
      trust_1: '100% destinado à causa',
      trust_2: 'Doação segura via Pix',
      badge_text: 'Cada doação importa',
      hero_img_alt: 'Crianças sorrindo em Moçambique',
      scroll_aria: 'Rolar para baixo',
      impact_1: 'Alimentação',
      impact_2: 'Cuidado & abrigo',
      impact_3: 'Educação',
      impact_4: 'Esperança',
      story_eyebrow: 'Por que ajudar',
      story_title: 'Juntos, podemos transformar realidades',
      story_p1: 'Em Moçambique, muitas crianças enfrentam desafios diários por falta de recursos básicos. Mas cada gesto de solidariedade planta uma semente de esperança.',
      story_p2: 'Esta campanha nasceu do desejo de fazer a diferença de forma direta e transparente. Sua contribuição, de qualquer valor, chega como alimento, cuidado e oportunidades para essas crianças.',
      story_highlight: '"Ninguém é tão pequeno que não possa ajudar, nem tão grande que não precise de ajuda."',
      story_sig: 'Com carinho, amigos de Moçambique',
      video_fallback: 'Seu navegador não suporta vídeo.',
      video_caption: 'Veja de perto a realidade e a alegria dessas crianças.',
      gallery_eyebrow: 'Quem você ajuda',
      gallery_title: 'Sorrisos que valem cada gesto',
      gallery_alt_1: 'Crianças de Moçambique sorrindo juntas',
      gallery_alt_2: 'Crianças em Moçambique',
      gallery_cap_1: 'Alegria que resiste',
      gallery_cap_2: 'Futuro que merece cuidado',
      gallery_quote: 'Sua generosidade atravessa oceanos e chega como um abraço.',
      donate_eyebrow: 'Faça sua doação',
      donate_title: 'Sua ajuda chega em um instante',
      donate_lead: 'Doe qualquer valor via Pix. O processo é rápido, seguro e cada centavo faz diferença na vida dessas crianças.',
      step1_title: 'Abra o app do seu banco',
      step1_desc: 'Escolha pagar com Pix por QR Code ou chave.',
      step2_title: 'Escaneie o QR ou copie a chave',
      step2_desc: 'Use a câmera do app ou cole a chave Pix abaixo.',
      step3_title: 'Confirme e envie o comprovante',
      step3_desc: 'Após pagar, envie o comprovante para o mesmo número de telefone da chave Pix escolhida.',
      donate_note: 'Obrigado por fazer parte dessa corrente. Sua generosidade transforma vidas.',
      receipt_alert: '<strong>Importante:</strong> após a doação, envie o comprovante de pagamento para o mesmo número de telefone da chave Pix escolhida — <strong>07342140228</strong> (Dain Da silva) ou <strong>13292597188</strong> (Marcos Manuel João Bocas).',
      receipt_note_dain: 'Após pagar, <strong>envie o comprovante para 07342140228</strong>.',
      receipt_note_marcos: 'Após pagar, <strong>envie o comprovante para 13292597188</strong>.',
      wa_btn: 'Enviar comprovante',
      wa_aria_dain: 'Enviar comprovante pelo WhatsApp para Dain Da silva',
      wa_aria_marcos: 'Enviar comprovante pelo WhatsApp para Marcos Manuel João Bocas',
      wa_message: 'Olá! Segue o comprovante da minha doação via Pix.',
      pix_label: 'Pix • Doação direta',
      pix_title: 'Escolha o recebedor e escaneie para doar',
      pix_name_dain: 'Dain Da silva',
      pix_name_marcos: 'Marcos Manuel João Bocas',
      qr_alt_dain: 'QR Code Pix para Dain Da silva',
      qr_alt_marcos: 'QR Code Pix para Marcos Manuel João Bocas',
      pix_key_label: 'Ou copie a chave Pix',
      copy_btn: 'Copiar',
      copy_aria_dain: 'Copiar chave Pix de Dain Da silva',
      copy_aria_marcos: 'Copiar chave Pix de Marcos Manuel João Bocas',
      copied: 'Copiado!',
      copy_success: 'Chave Pix copiada com sucesso!',
      copy_fail: 'Não foi possível copiar. Selecione a chave manualmente.',
      toast_close: 'Fechar notificação',
      safe_note: 'Pagamento seguro pelo seu banco',
      cta_title: 'Um pequeno gesto seu muda o dia de uma criança.',
      cta_btn: 'Doar com Pix',
      footer_tag: 'Feito com amor por quem acredita em um mundo mais gentil.',
      footer_pix_label: 'Chaves Pix:',
      footer_faq: 'Perguntas frequentes',
      footer_rights: 'Ajude Moçambique. Todos os direitos reservados.',
      faq_eyebrow: 'Perguntas frequentes',
      faq_title: 'Como doar via Pix para crianças em Moçambique',
      faq_q1: 'Como faço uma doação via Pix?',
      faq_a1: 'Abra o app do seu banco, escolha pagar com Pix e escaneie o QR Code do recebedor escolhido ou copie a chave correspondente (07342140228 para Dain Da silva ou 13292597188 para Marcos Manuel João Bocas). Não há valor mínimo.',
      faq_q2: 'Quais são as chaves Pix da campanha?',
      faq_a2: 'As chaves Pix são 07342140228 (Dain Da silva) e 13292597188 (Marcos Manuel João Bocas). Você também pode pagar pelos QR Codes acima.',
      faq_q3: 'Para onde vai o dinheiro arrecadado?',
      faq_a3: '100% das doações são destinadas à causa: alimento, cuidado, abrigo e educação para crianças em Moçambique.',
      faq_q4: 'Posso doar qualquer valor?',
      faq_a4: 'Sim. Qualquer valor é bem-vindo e faz diferença na vida das crianças.',
      faq_q5: 'Preciso enviar o comprovante da doação?',
      faq_a5: 'Sim. Após o pagamento, envie o comprovante para o mesmo número de telefone da chave Pix escolhida: 07342140228 (Dain Da silva) ou 13292597188 (Marcos Manuel João Bocas).'
    },
    en: {
      meta_title: 'Help Children in Mozambique | Donate via Pix',
      meta_description: 'Help children in Mozambique with a Pix donation: scan the QR Code or copy the Pix key and bring food, care, and hope.',
      og_title: 'Help Children in Mozambique | Donate via Pix',
      og_description: 'Your Pix donation transforms the lives of children in Mozambique. Join this chain of love.',
      skip: 'Skip to donation',
      nav_cta: 'Donate now',
      hero_eyebrow: 'Help children in Mozambique • Donate via Pix',
      hero_title: 'Small gestures.<br><span class="highlight">Big changes.</span>',
      hero_lead: 'Children in Mozambique need our help. Your Pix donation brings food, care, and hope to those who need it most.',
      hero_cta_primary: 'I want to help now',
      hero_cta_secondary: 'Learn the cause',
      trust_1: '100% goes to the cause',
      trust_2: 'Secure Pix donation',
      badge_text: 'Every donation matters',
      hero_img_alt: 'Children smiling in Mozambique',
      scroll_aria: 'Scroll down',
      impact_1: 'Food & nutrition',
      impact_2: 'Care & shelter',
      impact_3: 'Education',
      impact_4: 'Hope',
      story_eyebrow: 'Why help',
      story_title: 'Together, we can transform lives',
      story_p1: 'In Mozambique, many children face daily challenges due to a lack of basic resources. But every act of kindness plants a seed of hope.',
      story_p2: 'This campaign was born from the desire to make a difference in a direct and transparent way. Your contribution, of any amount, brings food, care, and opportunities to these children.',
      story_highlight: '"No one is too small to help, and no one is too big to need help."',
      story_sig: 'With love, friends of Mozambique',
      video_fallback: 'Your browser does not support video.',
      video_caption: 'See up close the reality and joy of these children.',
      gallery_eyebrow: 'Who you help',
      gallery_title: 'Smiles worth every gesture',
      gallery_alt_1: 'Children in Mozambique smiling together',
      gallery_alt_2: 'Children in Mozambique',
      gallery_cap_1: 'Joy that endures',
      gallery_cap_2: 'A future worth caring for',
      gallery_quote: 'Your generosity crosses oceans and arrives like a warm embrace.',
      donate_eyebrow: 'Make your donation',
      donate_title: 'Your help arrives in an instant',
      donate_lead: 'Donate any amount via Pix. The process is fast, secure, and every cent makes a difference in these children\'s lives.',
      step1_title: 'Open your banking app',
      step1_desc: 'Choose to pay with Pix via QR Code or key.',
      step2_title: 'Scan the QR or copy the key',
      step2_desc: 'Use your app camera or paste the Pix key below.',
      step3_title: 'Confirm and send the receipt',
      step3_desc: 'After paying, send the payment receipt to the same phone number as the Pix key you chose.',
      donate_note: 'Thank you for being part of this chain. Your generosity transforms lives.',
      receipt_alert: '<strong>Important:</strong> after donating, send the payment receipt to the same phone number as the Pix key you chose — <strong>07342140228</strong> (Dain Da silva) or <strong>13292597188</strong> (Marcos Manuel João Bocas).',
      receipt_note_dain: 'After paying, <strong>send the receipt to 07342140228</strong>.',
      receipt_note_marcos: 'After paying, <strong>send the receipt to 13292597188</strong>.',
      wa_btn: 'Send receipt',
      wa_aria_dain: 'Send receipt via WhatsApp to Dain Da silva',
      wa_aria_marcos: 'Send receipt via WhatsApp to Marcos Manuel João Bocas',
      wa_message: 'Hello! Here is the receipt for my Pix donation.',
      pix_label: 'Pix • Direct donation',
      pix_title: 'Choose a recipient and scan to donate',
      pix_name_dain: 'Dain Da silva',
      pix_name_marcos: 'Marcos Manuel João Bocas',
      qr_alt_dain: 'Pix QR Code for Dain Da silva',
      qr_alt_marcos: 'Pix QR Code for Marcos Manuel João Bocas',
      pix_key_label: 'Or copy the Pix key',
      copy_btn: 'Copy',
      copy_aria_dain: 'Copy Pix key for Dain Da silva',
      copy_aria_marcos: 'Copy Pix key for Marcos Manuel João Bocas',
      copied: 'Copied!',
      copy_success: 'Pix key copied successfully!',
      copy_fail: 'Could not copy. Please select the key manually.',
      toast_close: 'Close notification',
      safe_note: 'Secure payment through your bank',
      cta_title: 'Your small gesture changes a child\'s day.',
      cta_btn: 'Donate with Pix',
      footer_tag: 'Made with love by those who believe in a kinder world.',
      footer_pix_label: 'Pix keys:',
      footer_faq: 'Frequently asked questions',
      footer_rights: 'Ajude Moçambique. All rights reserved.',
      faq_eyebrow: 'Frequently asked questions',
      faq_title: 'How to donate via Pix to children in Mozambique',
      faq_q1: 'How do I make a Pix donation?',
      faq_a1: 'Open your banking app, choose to pay with Pix, and scan the QR Code of your chosen recipient or copy the matching key (07342140228 for Dain Da silva or 13292597188 for Marcos Manuel João Bocas). There is no minimum amount.',
      faq_q2: 'What are the campaign Pix keys?',
      faq_a2: 'The Pix keys are 07342140228 (Dain Da silva) and 13292597188 (Marcos Manuel João Bocas). You can also pay using the QR Codes above.',
      faq_q3: 'Where does the money go?',
      faq_a3: '100% of donations go to the cause: food, care, shelter, and education for children in Mozambique.',
      faq_q4: 'Can I donate any amount?',
      faq_a4: 'Yes. Any amount is welcome and makes a difference in the children\'s lives.',
      faq_q5: 'Do I need to send the donation receipt?',
      faq_a5: 'Yes. After paying, send the receipt to the same phone number as the Pix key you chose: 07342140228 (Dain Da silva) or 13292597188 (Marcos Manuel João Bocas).'
    }
  };

  let currentLang = getInitialLang(window.location.search, localStorage);

  var t = createTranslator(translations, function () {
    return currentLang;
  });

  function applyTranslations(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = langToHtml(lang);

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = t(key);
      if (value) el.innerHTML = value;
    });

    // Alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      var value = t(key);
      if (value) el.setAttribute('alt', value);
    });

    // Aria-label attributes
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var value = t(key);
      if (value) el.setAttribute('aria-label', value);
    });

    // WhatsApp receipt links follow the active language
    document.querySelectorAll('[data-wa-key]').forEach(function (link) {
      var pixKey = normalizePixKey(link.getAttribute('data-wa-key') || '');
      if (pixKey) link.href = buildWhatsAppUrl(pixKey, t('wa_message'));
    });

    // Meta tags
    document.title = t('meta_title');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta_description'));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('og_title'));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('og_description'));
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', t('og_title'));
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', t('og_description'));
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', langToLocale(lang));

    // Canonical, Open Graph URL and FAQ schema follow the active language
    var canonicalUrl = buildCanonicalUrl(window.location.origin + window.location.pathname, lang);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    var faqScript = document.getElementById('faq-jsonld');
    if (faqScript) {
      var faqItems = [];
      document.querySelectorAll('[data-i18n^="faq_q"]').forEach(function (questionEl) {
        var questionKey = questionEl.getAttribute('data-i18n');
        faqItems.push({ question: t(questionKey), answer: t(questionKey.replace('faq_q', 'faq_a')) });
      });
      faqScript.textContent = JSON.stringify(buildFaqSchema(faqItems, canonicalUrl));
    }

    // Toggle buttons state
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Update URL without reload
    var url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url);
  }

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTranslations(btn.getAttribute('data-lang'));
    });
  });

  // Modern toast notifications
  var toast = document.getElementById('toast');
  var toastMessage = toast ? toast.querySelector('.toast-message') : null;
  var toastIcon = toast ? toast.querySelector('.toast-icon') : null;
  var toastClose = toast ? toast.querySelector('.toast-close') : null;
  var TOAST_ICONS = {
    success: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    error: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>'
  };

  function hideToast() {
    if (!toast) return;
    window.clearTimeout(hideToast._t);
    toast.classList.remove('is-visible');
    hideToast._t = window.setTimeout(function () {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 260);
  }

  function showToast(msg, type) {
    if (!toast || !toastMessage) return;
    var kind = type === 'error' ? 'error' : 'success';
    window.clearTimeout(hideToast._t);
    toast.classList.remove('toast--success', 'toast--error');
    toast.classList.add('toast--' + kind);
    if (toastIcon) toastIcon.innerHTML = TOAST_ICONS[kind];
    toastMessage.textContent = msg;
    toast.hidden = false;
    // Reinicia a animação de entrada e da barra de progresso
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    hideToast._t = window.setTimeout(hideToast, 3400);
  }

  if (toastClose) toastClose.addEventListener('click', hideToast);

  // Copy Pix keys (one button per recipient)
  function markCopied(btn) {
    var label = btn.querySelector('.copy-text');
    if (label) label.textContent = t('copied');
    btn.classList.add('copied');
    window.clearTimeout(btn._copyTimer);
    btn._copyTimer = window.setTimeout(function () {
      if (label) label.textContent = t('copy_btn');
      btn.classList.remove('copied');
    }, 2000);
  }

  function selectPixKey(btn) {
    var row = btn.closest('.pix-key-row');
    var code = row ? row.querySelector('.pix-key') : null;
    if (!code) return;
    var range = document.createRange();
    range.selectNodeContents(code);
    var selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  async function copyPix(btn) {
    var pixKey = normalizePixKey(btn.getAttribute('data-copy-key') || '');
    if (!pixKey) return;

    var ok = await copyText(pixKey);
    if (ok) {
      markCopied(btn);
      showToast(t('copy_success'), 'success');
    } else {
      selectPixKey(btn);
      showToast(t('copy_fail'), 'error');
    }
  }

  document.querySelectorAll('[data-copy-key]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyPix(btn);
    });
  });

  // Header shadow on scroll
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Init
  applyTranslations(currentLang);
})();
