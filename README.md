# us-semana-lista

Página de vendas do ebook **Semana Lista** (Latam, espanhol) — https://us-semana-lista.vercel.app/

Site estático, sem build. Publicado pela Vercel (projeto `us-semana-lista`): cada push na `main` vira deploy de produção.

- `_src/index.tpl.html` — modelo da página; `python3 render.py` gera `index.html` (troca `{{media:…}}` pelos vídeos de `loops/`).
- `style.css` — estilos (bloco `body.sl2` é o redesign de 30/11/2026).
- `config.js` — link do checkout Cakto, pixel e UTMs. Mexer só com cuidado.
- `gracias/`, `upsell-*`, `downsell-*`, páginas legais — subpáginas do funil.
- `.vercelignore` tira `_src/` e `render.py` do que vai ao ar.

Regras: sem preço nem moeda na página (a Cakto adapta ao país do comprador); sem depoimentos inventados.
