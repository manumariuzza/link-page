# 🚴 Pinamar Bike Store — Link in Bio

Página de links profissional construída com **Next.js 14 + TypeScript + Tailwind CSS**.

## Stack

| Tecnología | Versión |
|---|---|
| Next.js | 14.2.5 |
| React | 18.3 |
| TypeScript | 5.4 |
| Tailwind CSS | 3.4 |

---

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx       # Root layout, fonts, metadata
│   ├── page.tsx         # Página principal (Server Component)
│   ├── not-found.tsx    # Página 404
│   └── globals.css      # Tailwind base + reset
├── components/
│   ├── BackgroundLayers.tsx  # Grain + glow + speed lines
│   ├── Icons.tsx             # SVG icons como componentes React
│   ├── LinkButton.tsx        # Botão de link reutilizável
│   ├── ProfileCard.tsx       # Card com logo + badge
│   ├── SectionDivider.tsx    # Divisor de seção
│   └── SecurityProvider.tsx  # Proteções client-side
├── config/
│   ├── types.ts         # Interfaces TypeScript
│   ├── store.ts         # Config da loja (edite aqui!)
│   ├── links.tsx        # Array de links (edite aqui!)
│   └── logo.ts          # Logo em base64 (auto-gerado)
└── lib/
    └── security.ts      # Módulo de segurança (anti-inspect)
```

---

## Desenvolvimento local

```bash
# Instalar dependências
npm install

# Rodar em modo dev
npm run dev
# → http://localhost:3000

# Type check
npm run type-check

# Lint
npm run lint

# Build de produção
npm run build
npm run start
```

---

## Como personalizar

### Trocar links ou textos

Edite **`src/config/store.ts`** para dados da loja e **`src/config/links.tsx`** para os botões.
Nunca edite links diretamente nos componentes.

### Trocar o logo

1. Substitua a imagem
2. Converta para base64: `base64 -w 0 logo.png`
3. Cole o resultado em `src/config/logo.ts`

### Adicionar um novo link

Em `src/config/links.tsx`, adicione um novo item ao array `LINKS`:

```tsx
{
  id:        'tiktok',
  href:      'https://www.tiktok.com/@suaconta',
  title:     'TikTok',
  desc:      'Mirá nuestros videos',
  ariaLabel: 'Ver TikTok de Pinamar Bike Store',
  accent:    'wa',          // wa | ig | yt | loc
  icon:      <TikTokIcon />,
},
```

---

## Deploy na Netlify

### Opção 1 — Via GitHub (recomendado)

1. Suba o projeto para um repositório GitHub
2. Acesse [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
4. Adicione o plugin: **`@netlify/plugin-nextjs`** (já está no `netlify.toml`)
5. Clique em **Deploy**

### Opção 2 — Via Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## Segurança implementada

- ✅ HTTP security headers (CSP, X-Frame-Options, X-Content-Type-Options)
- ✅ Bloqueio de botão direito
- ✅ Bloqueio de F12 / Ctrl+Shift+I / Ctrl+U
- ✅ Detecção de DevTools (window delta + timing)
- ✅ IIFE isolada — zero poluição de escopo global
- ✅ `poweredByHeader: false` — oculta "X-Powered-By: Next.js"

---

## Licença

Privado — Pinamar Bike Store © 2025
