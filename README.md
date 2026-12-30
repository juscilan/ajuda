# Ajude Moçambique

Landing page estática para arrecadação de fundos em apoio a crianças em Moçambique, com doação via Pix e QR Code.

**URL:** [https://ajude.juscilan.com](https://ajude.juscilan.com)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111)
![Static Site](https://img.shields.io/badge/site-static-1f6a50?style=flat-square)
![i18n](https://img.shields.io/badge/i18n-PT%20%7C%20EN-d96c5a?style=flat-square)

## Preview

![Preview do site](assets/photo1.jpg)

## Visão geral

O projeto foi criado para facilitar doações rápidas e seguras via Pix. A página apresenta a causa, contexto visual (fotos e vídeo), QR Code para pagamento e chave Pix copiável.

## Funcionalidades

- **Doação via Pix** com QR Code pronto para escaneamento.
- **Chave Pix copiável** com feedback visual.
- **Envio do comprovante via WhatsApp** com botão por recebedor e mensagem pronta no idioma ativo.
- **Bilíngue (PT/EN)** com português como idioma padrão.
- **Seletor de idioma** com persistência local (`localStorage`) e parâmetro `?lang=pt|en`.
- **Layout responsivo** (mobile, tablet e desktop).
- **SEO técnico** configurado (meta tags, Open Graph, Twitter Card, canonical, hreflang, JSON-LD).
- **Arquivos de indexação** (`robots.txt` e `sitemap.xml`).
- **Performance e acessibilidade base**: imagens com `loading="lazy"`, atributos de dimensão, link de pular conteúdo, foco visível e suporte a `prefers-reduced-motion`.

## Stack

- HTML5 puro
- CSS3 puro (sem frameworks)
- JavaScript puro (sem dependências)
- Google Fonts (DM Sans / Fraunces)

## Estrutura do projeto

```text
.
├── index.html          # Página principal
├── styles.css          # Estilos e responsividade
├── script.js           # Bootstrap DOM: i18n, copiar Pix e interações
├── lib/
│   ├── clipboard.mjs   # Cópia compatível (execCommand + Clipboard API)
│   ├── i18n.mjs        # Resolução de idioma e tradução
│   ├── pix.mjs         # BR Code Pix: gerar, parsear, validar
│   ├── seo.mjs         # Canonica e JSON-LD de FAQ
│   └── whatsapp.mjs    # Link wa.me a partir da chave Pix e mensagem
├── test/               # Testes unitários (node:test)
├── docs/SDD.md         # Software Design Document
├── robots.txt          # Regras para crawlers
├── sitemap.xml         # Sitemap com hreflang
├── assets/
│   ├── photo1.jpg      # Imagem principal
│   ├── photo2.jpg      # Imagem de apoio
│   ├── video.mp4       # Vídeo da campanha
│   ├── pix-dain.png    # QR Code Pix — Dain Da silva
│   └── pix-marcos.png  # QR Code Pix — Marcos Manuel João Bocas
├── sessoes-pix/        # Página privada com os dois QRs e payloads
└── README.md
```

## Como executar localmente

Por ser um site estático, basta servir os arquivos com qualquer servidor HTTP simples.

### Opção 1: Python

```bash
python3 -m http.server 8080
```

Acesse: [http://localhost:8080](http://localhost:8080)

### Opção 2: Node (npx)

```bash
npx serve . -l 8080
```

## Testes

```bash
npm test
```

Usa o test runner nativo do Node 20 (`node:test`), sem dependências. O SDD está em [`docs/SDD.md`](docs/SDD.md).

## Configuração

### Pix

A área de doação exibe dois recebedores, cada um com QR Code e botão de copiar chave (com toast de confirmação e fallback para HTTPS/HTTP/iOS):

| Recebedor | Chave Pix | QR Code |
| --- | --- | --- |
| Dain Da silva | `07342140228` | `assets/pix-dain.png` |
| Marcos Manuel João Bocas | `13292597188` | `assets/pix-marcos.png` |

Os payloads BR Code correspondentes são `EXPECTED_PAYLOADS` em `lib/pix.mjs`, gerados a partir de `PIX_RECIPIENTS` (campo 59: `DAIN DA SILVA` e `MARCOS MANUEL JOAO BOCAS`).

**Comprovante:** após doar, o doador deve enviar o comprovante de pagamento para o **mesmo número de telefone da chave Pix escolhida** (`07342140228` ou `13292597188`). O aviso aparece em destaque na área de doação, em cada bloco de recebedor e no FAQ (chaves i18n `receipt_alert`, `receipt_note_dain`, `receipt_note_marcos`, `faq_q5`/`faq_a5`), com botão de WhatsApp (`wa.me/55<chave>`) ao lado de cada aviso de recebedor e mensagem pronta definida por `wa_message` em cada idioma.

Para alterar as chaves ou recebedores:

1. Atualize `PIX_RECIPIENTS` e `PIX_CONFIG` em `lib/pix.mjs` (os payloads `EXPECTED_PAYLOADS` são derivados automaticamente).
2. Atualize as chaves, nomes e `data-copy-key` em `index.html` (área Pix, FAQ e rodapé) e as traduções em `script.js`.
3. Regere os PNGs em `assets/` com `npx qrcode -e M -q 4 -w 420 -o <arquivo> '<payload>'`.
4. Execute `npm test`.

O nome do recebedor exibido no app de pagamento vem do DICT; o campo 59 do BR Code é ignorado pelo pagador.

### Idiomas / textos

As traduções ficam no objeto `translations` em `script.js`.

- `pt`: português (padrão)
- `en`: inglês

Para alterar um texto, edite a chave correspondente nos dois idiomas.

## SEO

O projeto inclui:

- `<title>` e `meta description` dinâmicos por idioma, com palavras-chave da campanha
- Canonical por idioma (`?lang=pt`, `?lang=en`), atualizado junto com `og:url`
- `hreflang` (`pt-BR`, `en`, `x-default`)
- Open Graph e Twitter Card com dimensões e `alt` da imagem
- JSON-LD `@graph` (`WebSite`, `ImageObject`, `CharitableProject`, `WebPage`) + `FAQPage` gerado no idioma ativo a partir do FAQ visível
- Seção de FAQ visível (`#faq`) com conteúdo real sobre a doação via Pix
- Dimensões intrínsecas corretas nas imagens (`1600×900` / `180×180`)
- `robots.txt` com referência ao sitemap e `Disallow: /sessoes-pix/` (evita indexar chaves Pix pessoais)
- `sitemap.xml` com `lastmod` e alternâncias `hreflang`

> Ao publicar em outro domínio, atualize as URLs absolutas em `index.html`, `robots.txt`, `sitemap.xml` e `SITE_URL` em `lib/seo.mjs`.

> SEO técnico e de conteúdo não garante posição na primeira página do Google: para isso são necessários indexação no Search Console, autoridade/backlinks e relevância frente à concorrência da palavra-chave.

## Deploy

Pode ser hospedado em qualquer serviço de arquivos estáticos, como:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Nginx / Apache

### Checklist de publicação

- [ ] Confirmar domínio final (`ajude.juscilan.com`)
- [ ] Validar chave Pix e QR Code
- [ ] Testar compartilhamento (Open Graph)
- [ ] Enviar sitemap no Google Search Console

## Personalização rápida

| Item | Arquivo |
|---|---|
| Textos e traduções | `script.js` |
| Cores e layout | `styles.css` |
| Estrutura/conteúdo | `index.html` |
| Imagens e vídeo | `assets/` |
| SEO/indexação | `index.html`, `robots.txt`, `sitemap.xml` |

## Licença

Este projeto foi criado para uma campanha de arrecadação. Defina uma licença conforme a necessidade do projeto antes de distribuir publicamente.
