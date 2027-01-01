# Počítadlo přístupů Kefova portálu

(c) 2026 KeCl v1.14

Služba na Cloudflare Workers drží jediné číslo. Neukládá IP adresy, cookies ani jiné údaje o návštěvnících.

## Nasazení

1. V [Cloudflare](https://dash.cloudflare.com/) otevři **Workers & Pages → Create application → GitHub** a vyber repozitář `portal`.
2. Název musí být přesně `kefa-portal-counter`, kořenový adresář (root directory) `worker`, větev `main`. Pak **Save and Deploy**. Úložiště se založí samo, žádné tajné hodnoty nejsou potřeba.
3. V **Settings → Build → Build watch paths** nastav `worker/*`, aby se služba nesestavovala při každé změně portálu.

Kontrola: `https://kefa-portal-counter.kefalin.workers.dev/count` odpoví `{"count":0}`.

## Testy

`cd worker && npm test`
