# Software Design Document (SDD) — Ajude Moçambique

## 1. Visão geral

Landing page estática, sem backend, para arrecadação de doações via Pix. O visitante escaneia um QR Code estático ou copia a chave Pix; a página é bilíngue (PT/EN) e não persiste dados doadores.

**Objetivos de design**

- Zero dependências de runtime: HTML, CSS e JavaScript nativos.
- Configuração da doação concentrada em `lib/pix.mjs` (`PIX_CONFIG`).
- Lógica de domínio (BR Code, i18n) isolada em módulos puros e testável com `node:test`.
- Build inexistente: os arquivos publicados são os arquivos do repositório.

## 2. Arquitetura

```
index.html          Estrutura, conteúdo PT, âncoras data-i18n-*
styles.css          Tema, layout responsivo, acessibilidade visual
script.js           Bootstrap DOM: i18n, copiar chave, links de WhatsApp, header, ano
lib/i18n.mjs        Resolução de idioma e tradução (funções puras)
lib/pix.mjs         Geração/parsing/validação do BR Code Pix (funções puras)
lib/seo.mjs         URL canônica e JSON-LD de FAQ (funções puras)
lib/whatsapp.mjs    Link wa.me a partir da chave Pix e mensagem (função pura)
test/*.test.mjs     Testes unitários (node:test)
assets/             QR Code, fotos e vídeo
package.json        Script `npm test`
```

O navegador carrega `script.js` como `type="module"`; ele importa `lib/i18n.mjs`. `lib/pix.mjs` não é carregado pela página — o QR é um PNG estático gerado offline a partir das mesmas regras implementadas nesse módulo.

## 3. Componentes

### 3.1 `lib/pix.mjs`

| Export | Responsabilidade |
| --- | --- |
| `PIX_CONFIG` | Configuração padrão (primeiro recebedor), cidade, txid, moeda, país, GUI do arranjo. |
| `PIX_RECIPIENTS` | Lista dos dois recebedores publicados (id, nome, chave e nome sanitizado). |
| `EXPECTED_PAYLOAD` | Payload do primeiro QR publicado; usado como fixture de regressão. |
| `EXPECTED_PAYLOADS` | Payloads dos dois QRs publicados; usados como fixture de regressão. |
| `tlv(id, value)` | Codifica objeto TLV `ID(2) + Tam(2) + Valor`. |
| `parseTlv(payload)` | Decodifica TLVs; lança erro em comprimento inválido. |
| `crc16Ccitt(data)` | CRC-16/CCITT-FALSE, polínomio `0x1021`, inicial `0xFFFF`. |
| `normalizePixKey(key)` | Converte CPF/CNPJ formatados em dígitos; preserva e-mail, telefone e chave aleatória. |
| `isValidCpf(value)` | Valida os dois dígitos verificadores do CPF. |
| `sanitizeMerchantName(name)` | Remove acentos, converte para ANS maiúsculo e trunca em 25 caracteres. |
| `buildPixPayload(options)` | Monta o BR Code estático e apaga o CRC no campo 63. |
| `parsePixPayload(payload)` | Retorna os campos semânticos do BR Code. |
| `validatePixPayload(payload)` | Valida campos obrigatórios, limites e CRC. |

### 3.2 `lib/clipboard.mjs`

| Export | Responsabilidade |
| --- | --- |
| `legacyCopy(text, env)` | Cópia síncrona via `textarea` oculto + `execCommand('copy')`, com ajustes para iOS; remove o elemento e restaura o foco. |
| `copyText(text, env)` | Tenta `legacyCopy` dentro do gesto do clique e, se falhar, usa `navigator.clipboard.writeText`; retorna `boolean`. |

### 3.3 `lib/i18n.mjs`

| Export | Responsabilidade |
| --- | --- |
| `getInitialLang(search, storage)` | Prioriza `?lang=`, depois `localStorage`, por fim `pt`. |
| `createTranslator(translations, getLang)` | Resolve chave no idioma atual com fallback para PT. |
| `langToHtml` / `langToLocale` | Mapeia `pt → pt-BR/pt_BR` e `en → en/en_US`. |

### 3.4 `lib/seo.mjs`

| Export | Responsabilidade |
| --- | --- |
| `SITE_URL` | URL base de produção usada como padrão do esquema FAQ. |
| `buildCanonicalUrl(siteUrl, lang)` | Monta a URL canônica por idioma (`/?lang=pt`, `/?lang=en`), sem parâmetros de rastreamento. |
| `buildFaqSchema(faqItems, pageUrl)` | Gera o JSON-LD `FAQPage` a partir das perguntas/respostas visíveis no idioma ativo. |

### 3.5 `script.js`

Inicializa o idioma, aplica traduções em `[data-i18n]`, `[data-i18n-alt]` e `[data-i18n-aria]`, atualiza os links `[data-wa-key]` com `lib/whatsapp.mjs` e `wa_message` do idioma ativo, atualiza meta tags, canonical, `og:url` e o JSON-LD de FAQ, alterna `.lang-btn`, implementa a cópia da chave via `lib/clipboard.mjs` com toast moderno (`#toast`), sombra do header e ano do rodapé. Toda a lógica pura foi delegada aos módulos acima.

### 3.6 `lib/whatsapp.mjs`

| Export | Responsabilidade |
| --- | --- |
| `buildWhatsAppUrl(pixKey, message)` | Gera `https://wa.me/<telefone>?text=<mensagem codificada>`; prefixa `55` para chaves de telefone brasileiras de 10/11 dígitos e lança erro para chave sem dígitos. |

## 4. Modelo de dados — BR Code Pix

Payloads vigentes (`EXPECTED_PAYLOADS`):

- **Dain Da silva** (`assets/pix-dain.png`):
  `00020126330014br.gov.bcb.pix0111073421402285204000053039865802BR5913DAIN DA SILVA6009SAO PAULO62070503***630458DA`
- **Marcos Manuel João Bocas** (`assets/pix-marcos.png`):
  `00020126330014br.gov.bcb.pix0111132925971885204000053039865802BR5924MARCOS MANUEL JOAO BOCAS6009SAO PAULO62070503***63047F7C`

| ID | Campo | Valor | Observação |
| --- | --- | --- | --- |
| 00 | Payload Format Indicator | `01` | Fixo. |
| 26 | Merchant Account Information | ver abaixo | Template do arranjo Pix. |
| 52 | Merchant Category Code | `0000` | Não informado. |
| 53 | Moeda | `986` | BRL. |
| 58 | País | `BR` | ISO 3166-1. |
| 59 | Nome do recebedor | `DAIN DA SILVA` / `MARCOS MANUEL JOAO BOCAS` | ANS, máx. 25 caracteres. |
| 60 | Cidade | `SAO PAULO` | Máx. 15 caracteres. |
| 62 | Additional Data | `0503***` | `txid` fixo. |
| 63 | CRC16 | `58DA` / `7F7C` | Calculado sobre o payload até `6304` inclusive. |

Dentro de ID 26: sub-ID `00 = br.gov.bcb.pix` (GUI) e sub-ID `01 = 07342140228` ou `13292597188` (chaves de 11 dígitos).

## 5. Fluxos principais

1. **Bootstrap:** `getInitialLang(window.location.search, localStorage)` → `applyTranslations` → atualiza DOM, `<html lang>`, meta tags, canonical, FAQ JSON-LD e URL (`?lang=`).
2. **Troca de idioma:** clique em `.lang-btn` → `applyTranslations` → persistência em `localStorage`.
3. **Cópia da chave:** clique em um botão `[data-copy-key]` → `normalizePixKey` → `copyText` (`execCommand('copy')` síncrono no gesto do clique, depois `navigator.clipboard.writeText`) → toast de sucesso por ~3,4 s com barra de progresso; se ambas falharem, seleciona a chave na tela e exibe toast de erro.
4. **Doação:** leitura de um dos PNGs (`assets/pix-dain.png`, `assets/pix-marcos.png`) pelo app bancário → consulta ao DICT pela chave → confirmação com o nome cadastrado no DICT → envio obrigatório do comprovante de pagamento para o mesmo número de telefone da chave Pix escolhida (`07342140228` ou `13292597188`), instrução exibida em `receipt_alert`, `receipt_note_*`, `step3_*` e `faq_q5`/`faq_a5`; o botão `.btn-whatsapp` no bloco do recebedor abre `wa.me` para esse mesmo número com mensagem pronta no idioma ativo.

## 6. Decisões de design

- **QR estático, gerado offline:** evita dependência de biblioteca de QR no navegador. Dois PNGs 420×420, correção de erro M, 4 módulos de quiet zone; a pasta `sessoes-pix/` mantém cópias privadas (bloqueada em `robots.txt`).
- **Dois recebedores lado a lado:** a área de doação exibe os dois QRs e suas chaves simultaneamente, sem backend ou seletor de estado.
- **Chaves sem pontuação:** os 11 dígitos são exibidos e copiados sem formatação, iguais ao subcampo `01` do BR Code.
- **Nome do recebedor sanitizado:** campo 59 é ANS/25; `Marcos Manuel João Bocas` perde o acento (`MARCOS MANUEL JOAO BOCAS`).
- **Campo 59 é informativo:** o nome mostrado ao pagador vem do DICT; alterá-lo no QR não altera o nome exibido no app.
- **Testes sem frameworks:** `node:test` e `node:assert` já vêm no Node 20, mantendo o projeto sem `node_modules`.

## 7. Estratégia de testes

```bash
npm test
```

Cobertura atual (29 testes):

- TLV: codificação, decodificação e rejeição de payload malformado.
- CRC16: vetor conhecido `123456789 → 29B1` e validação do payload publicado.
- Chave: normalização de CPF/CNPJ, validade de dígitos verificadores, limites.
- Nome: remoção de acentos, filtro ANS, truncamento e obrigatoriedade.
- BR Code: reprodução exata dos dois payloads publicados, parsing completo e detecção de CRC/GUI corrompidos.
- i18n: precedência URL > storage > padrão, idiomas inválidos, fallback de tradução e mapeamentos de locale.
- SEO: URL canônica por idioma e geração/validação do `FAQPage`.
- Clipboard: cópia síncrona com limpeza do DOM, fallback para a Clipboard API e falha controlada.
- WhatsApp: geração de `wa.me` com DDI 55, mensagem codificada e rejeição de chave vazia.

**Fora de escopo dos testes unitários:** comportamento de DOM (eventos reais do navegador), renderização CSS, validação do PNG por um leitor real e a existência/ativação da chave no DICT.

## 8. Limitações e riscos

- A funcionalidade do pagamento depende de as chaves `07342140228` e `13292597188` estarem cadastradas e ativas no DICT.
- O nome exibido na tela de confirmação do banco é o do DICT, não o campo 59 do QR.
- Se uma chave ou recebedor mudar, atualize `PIX_RECIPIENTS`/`PIX_CONFIG` em `lib/pix.mjs`, regenere o PNG correspondente em `assets/` e atualize `index.html` e `script.js`.
