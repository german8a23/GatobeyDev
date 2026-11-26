# Message Cookey

Aplicación Next.js con App Router, TypeScript y Tailwind CSS.

## Requisitos

- Node.js 20.9 o posterior
- Un gestor de paquetes (`npm`, `pnpm` o `bun`)

## Inicio local

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Comandos de calidad

```bash
npm run lint
npm run typecheck
npm run build
```

Ejecuta los tres comandos antes de publicar. El build descarga y optimiza las fuentes configuradas con `next/font`, por lo que requiere acceso a internet la primera vez.

## Organización

- `src/app`: rutas, layouts y límites de UI del App Router.
- `src/features`: lógica agrupada por dominio de negocio.
- `src/lib`: entorno, cliente HTTP y utilidades compartidas.
- `src/app/fonts.ts`: definición única de fuentes para evitar duplicados.
- `public`: archivos estáticos.

Las páginas y layouts son Server Components por defecto. Añade `"use client"` sólo a componentes que necesiten estado, eventos o APIs del navegador.

## Variables de entorno

Consulta `.env.example`. Nunca subas `.env`, `.env.local` ni secretos al repositorio. Las variables con prefijo `NEXT_PUBLIC_` se exponen al navegador; no las uses para credenciales.
