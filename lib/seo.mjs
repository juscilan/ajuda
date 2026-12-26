export const SITE_URL = 'https://ajude.juscilan.com';

export function buildCanonicalUrl(siteUrl, lang) {
  return `${String(siteUrl).replace(/\/$/, '')}/?lang=${encodeURIComponent(lang)}`;
}

export function buildFaqSchema(faqItems, pageUrl = SITE_URL) {
  const mainEntity = faqItems
    .filter((item) => item && item.question && item.answer)
    .map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }));

  if (!mainEntity.length) throw new Error('FAQ sem perguntas validas');

  const base = String(pageUrl).replace(/\/$/, '');
  const id = base.includes('?') ? `${base}#faq` : `${base}/#faq`;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': id,
    mainEntity
  };
}
