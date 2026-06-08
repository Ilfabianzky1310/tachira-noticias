# Arquitectura — Táchira Noticias

## Visión general

Táchira Noticias es una aplicación Next.js con App Router que funciona como una plataforma de noticias tipo red social. La arquitectura sigue un enfoque modular con separación clara entre presentación, lógica de negocio y datos.

## Diagrama de arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    Cliente (Browser)                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │   Feed   │ │  Search  │ │  Videos  │ │Profile │ │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └───┬────┘ │
│       │             │            │            │      │
│  ┌────┴─────────────┴────────────┴────────────┴────┐ │
│  │              Components Layer                   │ │
│  │  NewsCard, StoriesBar, AdCard, VideoCard, etc.  │ │
│  └──────────────────────┬──────────────────────────┘ │
└─────────────────────────┼───────────────────────────┘
                          │
┌─────────────────────────┼───────────────────────────┐
│               Next.js Server (App Router)           │
│  ┌──────────────────────┴──────────────────────────┐ │
│  │               Services Layer                    │ │
│  │  news.ts · ads.ts · ai.ts · utils.ts           │ │
│  └──────────────────────┬──────────────────────────┘ │
│  ┌──────────────────────┴──────────────────────────┐ │
│  │                Data Layer                       │ │
│  │  mock-data.ts (MVP) → Prisma + PostgreSQL       │ │
│  └──────────────────────┬──────────────────────────┘ │
│  ┌──────────────────────┴──────────────────────────┐ │
│  │             External Services                   │ │
│  │  OpenAI API · News APIs · RSS Feeds            │ │
│  └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## Capas

### 1. Presentación (Components)
- **Layout**: Header, MobileNav, Sidebar, RightRail
- **Feed**: StoriesBar, NewsCard, InfiniteScrollFeed
- **UI**: Button, Card, Badge, Skeleton
- **Feature**: SearchBar, VideoCard, InterestSelector, AdCard

### 2. Servicios (Business Logic)
- **news.ts**: Fetch, filter, search, paginate articles
- **ads.ts**: Ad selection, rotation, impression/click tracking
- **ai.ts**: Summary generation, classification, SEO (OpenAI + mock)
- **utils.ts**: Date formatting, slug generation, text utilities

### 3. Datos
- **MVP**: `mock-data.ts` with static data, localStorage for user state
- **Producción**: Prisma ORM + PostgreSQL (schema preparado)

### 4. Externos
- OpenAI API (optional, for AI summaries)
- News APIs / RSS (future, for content import)

## Flujo de datos

1. **Server Components** renderizan páginas con datos mock/DB
2. **Client Components** manejan interactividad (scroll, save, share)
3. **localStorage** persiste estado de usuario (guardados, intereses)
4. **Intersection Observer** dispara carga infinita del feed

## Decisiones técnicas

| Decisión | Razón |
|----------|-------|
| App Router | SSR/SSG para SEO, Server Components |
| Tailwind v4 | CSS-first config, design tokens inline |
| Mock data first | MVP funcional sin dependencias externas |
| localStorage | Persistencia simple sin backend para MVP |
| Intersection Observer | Scroll infinito performante |
| Lucide React | Iconos consistentes, tree-shakeable |
