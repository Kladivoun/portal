// (c) 2026 KeCl v1.14
// Počítadlo přístupů Kefova portálu. Ukládá jediné číslo, žádné údaje o návštěvnících.

export class Counter {
  constructor(state) { this.db = state.storage; }

  async fetch(request) {
    let count = (await this.db.get('count')) || 0;
    if (request.method === 'POST') await this.db.put('count', ++count);
    return Response.json({ count });
  }
}

export default {
  async fetch(request, env) {
    const headers = { 'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN, 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const reply = (body, status = 200) => Response.json(body, { status, headers });
    const route = `${request.method} ${new URL(request.url).pathname}`;
    if (route !== 'POST /hit' && route !== 'GET /count') return reply({ error: 'Neznámá adresa.' }, 404);
    // Přičítá jen web portálu. Brání náhodnému, ne úmyslnému navyšování.
    if (route === 'POST /hit' && request.headers.get('Origin') !== env.ALLOWED_ORIGIN) return reply({ error: 'Nepovolený zdroj.' }, 403);
    try {
      const stub = env.COUNTER.get(env.COUNTER.idFromName('portal'));
      const r = await stub.fetch('https://counter/', { method: request.method });
      return reply(await r.json());
    } catch (e) {
      console.error(e);
      return reply({ error: 'Neočekávaná chyba služby.' }, 500);
    }
  },
};
