/**
 * Ajude Moçambique - i18n + interactions
 * Default language: Portuguese (pt)
 */
(function () {
  'use strict';

  const PIX_KEY = '12752844182';

  const translations = {
    pt: {
      meta_title: 'Ajude Crianças em Moçambique | Doação via Pix',
      meta_description: 'Ajude crianças em Moçambique com sua doação via Pix. Cada contribuição leva alimento, cuidado e esperança. Doe agora em ajude.juscilan.com.',
      og_title: 'Ajude Crianças em Moçambique | Doação via Pix',
      og_description: 'Sua doação via Pix transforma a vida de crianças em Moçambique. Participe dessa corrente de amor.',
      skip: 'Ir para a doação',
      nav_cta: 'Doar agora',
      hero_eyebrow: 'Uma corrente de amor que atravessa fronteiras',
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
      step3_title: 'Confirme sua doação',
      step3_desc: 'Qualquer valor é bem-vindo e faz a diferença.',
      donate_note: 'Obrigado por fazer parte dessa corrente. Sua generosidade transforma vidas.',
      pix_label: 'Pix • Doação direta',
      pix_title: 'Escaneie para doar',
      qr_alt: 'QR Code Pix para doação',
      pix_key_label: 'Ou copie a chave Pix',
      copy_btn: 'Copiar',
      copy_aria: 'Copiar chave Pix',
      copied: 'Copiado!',
      copy_success: 'Chave Pix copiada com sucesso.',
      copy_fail: 'Não foi possível copiar. Selecione a chave manualmente.',
      safe_note: 'Pagamento seguro pelo seu banco',
      receipt_title: 'IMPORTANTE: É obrigatório enviar o comprovante',
      receipt_text: 'Sem o comprovante, as crianças não receberão o dinheiro. Envie o comprovante do Pix para',
      receipt_btn: 'Enviar comprovante no WhatsApp',
      wa_link: 'https://wa.me/258863099615?text=Ol%C3%A1%2C%20fiz%20uma%20doa%C3%A7%C3%A3o%20para%20Ajude%20Mo%C3%A7ambique%20e%20segue%20o%20comprovante.',
      cta_title: 'Um pequeno gesto seu muda o dia de uma criança.',
      cta_btn: 'Doar com Pix',
      footer_tag: 'Feito com amor por quem acredita em um mundo mais gentil.',
      footer_pix_label: 'Chave Pix:',
      footer_rights: 'Ajude Moçambique. Todos os direitos reservados.'
    },
    en: {
      meta_title: 'Help Children in Mozambique | Donate via Pix',
      meta_description: 'Help children in Mozambique with your Pix donation. Every contribution brings food, care, and hope. Donate now at ajude.juscilan.com.',
      og_title: 'Help Children in Mozambique | Donate via Pix',
      og_description: 'Your Pix donation transforms the lives of children in Mozambique. Join this chain of love.',
      skip: 'Skip to donation',
      nav_cta: 'Donate now',
      hero_eyebrow: 'A chain of love that crosses borders',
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
      step3_title: 'Confirm your donation',
      step3_desc: 'Any amount is welcome and makes a difference.',
      donate_note: 'Thank you for being part of this chain. Your generosity transforms lives.',
      pix_label: 'Pix • Direct donation',
      pix_title: 'Scan to donate',
      qr_alt: 'Pix QR Code for donation',
      pix_key_label: 'Or copy the Pix key',
      copy_btn: 'Copy',
      copy_aria: 'Copy Pix key',
      copied: 'Copied!',
      copy_success: 'Pix key copied successfully.',
      copy_fail: 'Could not copy. Please select the key manually.',
      safe_note: 'Secure payment through your bank',
      receipt_title: 'IMPORTANT: Sending the proof of payment is mandatory',
      receipt_text: 'Without the proof of payment, the children will not receive the money. Send your Pix receipt to',
      receipt_btn: 'Send receipt on WhatsApp',
      wa_link: 'https://wa.me/258863099615?text=Hello%2C%20I%20made%20a%20donation%20to%20Help%20Mozambique%20and%20here%20is%20the%20receipt.',
      cta_title: 'Your small gesture changes a child\'s day.',
      cta_btn: 'Donate with Pix',
      footer_tag: 'Made with love by those who believe in a kinder world.',
      footer_pix_label: 'Pix key:',
      footer_rights: 'Ajude Moçambique. All rights reserved.'
    }
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'pt') return urlLang;
    const stored = localStorage.getItem('lang');
    if (stored === 'en' || stored === 'pt') return stored;
    return 'pt'; // default Portuguese
  }

  let currentLang = getInitialLang();

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.pt[key] || '';
  }

  function applyTranslations(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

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

    // Href attributes (e.g. WhatsApp link per language)
    document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-href');
      var value = t(key);
      if (value) el.setAttribute('href', value);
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
    if (ogLocale) ogLocale.setAttribute('content', lang === 'pt' ? 'pt_BR' : 'en_US');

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

  // Copy Pix key
  var copyBtn = document.getElementById('copyBtn');
  var copyFeedback = document.getElementById('copyFeedback');
  var copyText = copyBtn ? copyBtn.querySelector('.copy-text') : null;

  function showFeedback(msg, success) {
    if (!copyFeedback) return;
    copyFeedback.textContent = msg;
    copyFeedback.style.color = success ? '#1f6a50' : '#b84a3a';
    window.clearTimeout(showFeedback._t);
    showFeedback._t = window.setTimeout(function () {
      copyFeedback.textContent = '';
    }, 3200);
  }

  async function copyPix() {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      if (copyText) copyText.textContent = t('copied');
      copyBtn.classList.add('copied');
      showFeedback(t('copy_success'), true);
      setTimeout(function () {
        if (copyText) copyText.textContent = t('copy_btn');
        copyBtn.classList.remove('copied');
      }, 2000);
    } catch (e) {
      // Fallback
      var ta = document.createElement('textarea');
      ta.value = PIX_KEY;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand('copy');
        if (ok) {
          if (copyText) copyText.textContent = t('copied');
          copyBtn.classList.add('copied');
          showFeedback(t('copy_success'), true);
          setTimeout(function () {
            if (copyText) copyText.textContent = t('copy_btn');
            copyBtn.classList.remove('copied');
          }, 2000);
        } else {
          showFeedback(t('copy_fail'), false);
        }
      } catch (err) {
        showFeedback(t('copy_fail'), false);
      }
      document.body.removeChild(ta);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', copyPix);
  }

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
