# Cerne

Landing page de demonstração para o Cerne — a central de operações do planejador financeiro.

Construída com Next.js 16 (App Router), TypeScript, Tailwind CSS v4.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## Variável de ambiente (opcional)

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL base do site, usada em metadados OG e canonical (ex: `https://cerne.app`). Se omitida em produção, usa `VERCEL_PROJECT_PRODUCTION_URL` automaticamente. Em desenvolvimento, cai para `http://localhost:3000`. |

---

## Deploy na Vercel (via integração GitHub)

1. Faça push do repositório para o GitHub (`git push origin main`).
2. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.
3. **Framework Preset**: Next.js (detectado automaticamente).
4. Clique em **Deploy**.

A cada novo push para `main`, a Vercel faz o redeploy automaticamente.

---

## Pendências antes do lançamento

- [ ] Implementar backend para coleta real de cadastros e substituir o formulário de protótipo
- [ ] Adicionar depoimento real na seção 7 (bloco `TODO` em `OriginSection.tsx`)
- [ ] Configurar domínio próprio e definir `NEXT_PUBLIC_SITE_URL` na Vercel
