# Sessões Pix

Página visual com os dois QR Codes e botões de cópia: [`index.html`](index.html).

BR Codes estáticos e QR Codes para dois recebedores, gerados com `buildPixPayload` (`lib/pix.mjs`) usando `merchantCity = SAO PAULO` e `txid = ***` (padrão de `PIX_CONFIG`).

## 1. Dain Da silva

- **Chave Pix:** `07342140228`
- **Recebedor (campo 59):** `DAIN DA SILVA`
- **QR Code:** `dain-da-silva.png`
- **Payload (copia e cola):**

```text
00020126330014br.gov.bcb.pix0111073421402285204000053039865802BR5913DAIN DA SILVA6009SAO PAULO62070503***630458DA
```

## 2. Marcos Manuel João Bocas

- **Chave Pix:** `13292597188`
- **Recebedor (campo 59):** `MARCOS MANUEL JOAO BOCAS`
- **QR Code:** `marcos-manuel-joao-bocas.png`
- **Payload (copia e cola):**

```text
00020126330014br.gov.bcb.pix0111132925971885204000053039865802BR5924MARCOS MANUEL JOAO BOCAS6009SAO PAULO62070503***63047F7C
```

## Regenerar os QR Codes

Os PNGs foram gerados com correção de erro M, quiet zone de 4 módulos e 420×420 px:

```bash
npx qrcode -e M -q 4 -w 420 -o sessoes-pix/dain-da-silva.png '<payload 1>'
npx qrcode -e M -q 4 -w 420 -o sessoes-pix/marcos-manuel-joao-bocas.png '<payload 2>'
```

> O nome exibido no app de pagamento vem do DICT, não do campo 59 do BR Code. Estes mesmos dois QRs também estão na área de doação do site principal (`index.html`, `assets/pix-dain.png` e `assets/pix-marcos.png`); esta pasta permanece bloqueada em `robots.txt` para não indexar os dados pessoais.
