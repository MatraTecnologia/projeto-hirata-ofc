# Projeto Hirata

Starter de landing page em **Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript**.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

```
app/
  layout.tsx     # layout raiz, fonte e metadata
  globals.css    # tema (cores) via @theme do Tailwind v4
  page.tsx       # a landing page (Header, Hero, Recursos, CTA, Footer)
public/          # imagens e arquivos estáticos
```

## Personalizar

- **Cores da marca:** edite as variáveis em `app/globals.css` (principalmente `--color-brand`).
- **Conteúdo:** os textos e seções estão no topo de `app/page.tsx` (arrays `NAV`, `FEATURES`).
- **Tema claro/escuro:** automático via `prefers-color-scheme`.

## Scripts

| Comando         | Descrição                       |
| --------------- | ------------------------------- |
| `npm run dev`   | servidor de desenvolvimento     |
| `npm run build` | build de produção               |
| `npm run start` | sobe o build de produção        |
| `npm run lint`  | checagem de lint                |
