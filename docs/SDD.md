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
script.js           Bootstrap DOM: i18n, copiar chave, header, ano
lib/i18n.mjs        Resolução de idioma e tradução (funções puras)
lib/pix.mjs         Geração/parsing/validação do BR Code Pix (funções puras)
test/*.test.mjs     Testes unitários (node:test)
assets/             QR Code, fotos e vídeo
package.json        Script `npm test`
```

O navegador carrega `script.js` como `type="module"`; ele importa `lib/i18n.mjs`. `lib/pix.mjs` não é carregado pela página — o QR é um PNG estático gerado offline a partir das mesmas regras implementadas nesse módulo.

## 3. Componentes

### 3.1 `lib/pix.mjs`

| Export | Responsabilidade |
| --- | --- |
| `PIX_CONFIG` | Chave, recebedor, cidade, txid, moeda, país, GUI do arranjo. |
| `EXPECTED_PAYLOAD` | Payload do QR publicado; usado como fixture de regressão. |
| `tlv(id, value)` | Codifica objeto TLV `ID(2) + Tam(2) + Valor`. |
| `parseTlv(payload)` | Decodifica TLVs; lança erro em comprimento inválido. |
| `crc16Ccitt(data)` | CRC-16/CCITT-FALSE, polínomio `0x1021`, inicial `0xFFFF`. |
| `normalizePixKey(key)` | Converte CPF/CNPJ formatados em dígitos; preserva e-mail, telefone e chave aleatória. |
| `isValidCpf(value)` | Valida os dois dígitos verificadores do CPF. |
| `sanitizeMerchantName(name)` | Remove acentos, converte para ANS maiúsculo e trunca em 25 caracteres. |
| `buildPixPayload(options)` | Monta o BR Code estático e apaga o CRC no campo 63. |
| `parsePixPayload(payload)` | Retorna os campos semânticos do BR Code. |
| `validatePixPayload(payload)` | Valida campos obrigatórios, limites e CRC. |

### 3.2 `lib/i18n.mjs`

| Export | Responsabilidade |
| --- | --- |
| `getInitialLang(search, storage)` | Prioriza `?lang=`, depois `localStorage`, por fim `pt`. |
| `createTranslator(translations, getLang)` | Resolve chave no idioma atual com fallback para PT. |
| `langToHtml` / `langToLocale` | Mapeia `pt → pt-BR/pt_BR` e `en → en/en_US`. |

### 3.3 `script.js`

Inicializa o idioma, aplica traduções em `[data-i18n]`, `[data-i18n-alt]` e `[data-i18n-aria]`, atualiza meta tags, alterna `.lang-btn`, implementa a cópia da chave (Clipboard API com fallback `execCommand`), sombra do header e ano do rodapé. Toda a lógica pura foi delegada aos módulos acima.

## 4. Modelo de dados — BR Code Pix

Payload vigente:

```
00020126330014br.gov.bcb.pix0111132584221415204000053039865802BR5920MISSIONARIO FERNANDO6009SAO PAULO62070503***6304DA9A
```

| ID | Campo | Valor | Observação |
| --- | --- | --- | --- |
| 00 | Payload Format Indicator | `01` | Fixo. |
| 26 | Merchant Account Information | ver abaixo | Template do arranjo Pix. |
| 52 | Merchant Category Code | `0000` | Não informado. |
| 53 | Moeda | `986` | BRL. |
| 58 | País | `BR` | ISO 3166-1. |
| 59 | Nome do recebedor | `MISSIONARIO FERNANDO` | ANS, máx. 25 caracteres. |
| 60 | Cidade | `SAO PAULO` | Máx. 15 caracteres. |
| 62 | Additional Data | `0503***` | `txid` fixo. |
| 63 | CRC16 | `DA9A` | Calculado sobre o payload até `6304` inclusive. |

Dentro de ID 26: sub-ID `00 = br.gov.bcb.pix` (GUI) e sub-ID `01 = 13258422141` (chave CPF sem pontuação, 11 dígitos).

## 5. Fluxos principais

1. **Bootstrap:** `getInitialLang(window.location.search, localStorage)` → `applyTranslations` → atualiza DOM, `<html lang>`, meta tags e URL (`?lang=`).
2. **Troca de idioma:** clique em `.lang-btn` → `applyTranslations` → persistência em `localStorage`.
3. **Cópia da chave:** clique em `#copyBtn` → `normalizePixKey(#pixKey)` → `navigator.clipboard.writeText` → feedback por 5 s; se falhar, fallback via `textarea` focado + `execCommand('copy')`; se ainda falhar, seleciona a chave na tela para cópia manual.
4. **Doação:** leitura do PNG `assets/pix-qrcode.png` pelo app bancário → consulta ao DICT pela chave → confirmação com o nome cadastrado no DICT.

## 6. Decisões de design

- **QR estático, gerado offline:** evita dependência de biblioteca de QR no navegador. PNG 180×180, versão 5, correção de erro L, 4 módulos de quiet zone.
- **CPF normalizado:** o manual do Pix exige CPF com 11 dígitos sem pontuação no BR Code; a interface exibe `132.584.221-41` e a cópia usa `13258422141`.
- **Nome do recebedor sanitizado:** campo 59 é ANS/25; `Missionário - Fernando Luis Fernando` foi convertido para `MISSIONARIO FERNANDO` (grafia corrigida com aprovação do usuário). O nome completo é exibido na seção "Ou copie a chave Pix" via chave i18n `pix_receiver_label`.
- **Campo 59 é informativo:** o nome mostrado ao pagador vem do DICT; alterá-lo no QR não altera o nome exibido no app.
- **Testes sem frameworks:** `node:test` e `node:assert` já vêm no Node 20, mantendo o projeto sem `node_modules`.

## 7. Estratégia de testes

```bash
npm test
```

Cobertura atual (19 testes):

- TLV: codificação, decodificação e rejeição de payload malformado.
- CRC16: vetor conhecido `123456789 → 29B1` e validação do payload publicado.
- Chave: normalização de CPF/CNPJ, validade de dígitos verificadores, limites.
- Nome: remoção de acentos, filtro ANS, truncamento e obrigatoriedade.
- BR Code: reprodução exata do payload publicado, parsing completo e detecção de CRC/GUI corrompidos.
- i18n: precedência URL > storage > padrão, idiomas inválidos, fallback de tradução e mapeamentos de locale.

**Fora de escopo dos testes unitários:** comportamento de DOM (eventos, Clipboard API), renderização CSS, validação do PNG por um leitor real e a existência/ativação da chave no DICT.

## 8. Limitações e riscos

- A funcionalidade do pagamento depende de a chave `13258422141` estar cadastrada e ativa no DICT.
- O nome exibido na tela de confirmação do banco é o do DICT, não o campo 59 do QR.
- Se a chave ou o recebedor mudar, atualize `PIX_CONFIG` e `EXPECTED_PAYLOAD`, regenere o PNG e atualize a chave visível em `index.html` e `script.js`.
