# Táchira Noticias 📰

<p align="center">
  <strong>Plataforma digital de noticias regionales con experiencia tipo Instagram</strong>
</p>

<p align="center">
  Next.js · TypeScript · Tailwind CSS · Prisma · OpenAI
</p>

---

## 🎯 Descripción

**Táchira Noticias** es una plataforma web moderna de noticias regionales del estado Táchira, Venezuela. Diseñada con una experiencia visual tipo Instagram/TikTok: scroll infinito, historias de noticias, videos, recomendaciones personalizadas, resúmenes con IA y anuncios sutiles.

## ✨ Características

- 📱 **Mobile-first** — Diseño responsivo con navegación tipo app
- 📜 **Feed infinito** — Scroll continuo con tarjetas de noticias
- 🔵 **Historias** — Barra de historias tipo Instagram con noticias recientes
- 🎬 **Videos** — Sección de noticias en formato video (reels)
- 🔍 **Buscador** — Búsqueda por texto, categoría y filtros
- 👤 **Perfil** — Intereses personalizables, noticias guardadas
- 📢 **Publicidad** — Anuncios sutiles cada 5 noticias, claramente etiquetados
- 🤖 **IA** — Servicio preparado para resumir noticias (OpenAI)
- 📊 **Admin** — Panel de administración scaffolded
- 🔒 **SEO** — Sitemap, robots.txt, Open Graph, metadata por página

## 🎨 Paleta de colores

| Color | Hex | Uso |
|-------|-----|-----|
| 🟡 Amarillo | `#FFC100` | Color de marca, botones, CTAs |
| 🔴 Rojo | `#A60E00` | Urgentes, alertas, acento secundario |
| ⚫ Negro | `#091026` | Textos, navegación, contraste |
| ⚪ Blanco | `#F9F7F4` | Fondo principal |

## 🚀 Inicio rápido

### Requisitos previos

- Node.js 18+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/tachira-noticias.git
cd tachira-noticias

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local

# Iniciar desarrollo
npm run dev
```

La app estará disponible en `http://localhost:3000`.

### Variables de entorno

```env
OPENAI_API_KEY=           # Opcional: para resúmenes con IA
DATABASE_URL=             # Opcional: PostgreSQL para producción
NEWS_API_KEY=             # Opcional: para importar noticias
NEXT_PUBLIC_SITE_URL=     # URL del sitio
```

> **Nota:** El MVP funciona completamente con datos mock. No necesitas API keys ni base de datos para desarrollo.

## 📂 Estructura del proyecto

```
tachira-noticias/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Inicio (feed + stories)
│   │   ├── article/[slug]/page.tsx     # Artículo individual
│   │   ├── category/[slug]/page.tsx    # Noticias por categoría
│   │   ├── search/page.tsx             # Buscador
│   │   ├── videos/page.tsx             # Noticias en video
│   │   ├── profile/page.tsx            # Perfil y preferencias
│   │   ├── saved/page.tsx              # Noticias guardadas
│   │   ├── admin/page.tsx              # Panel de administración
│   │   ├── sitemap.ts                  # Sitemap dinámico
│   │   └── robots.ts                   # Robots.txt
│   ├── components/
│   │   ├── layout/                     # Header, MobileNav, Sidebar, RightRail
│   │   ├── feed/                       # StoriesBar, NewsCard, InfiniteScrollFeed
│   │   ├── ads/                        # AdCard
│   │   ├── search/                     # SearchBar
│   │   ├── videos/                     # VideoCard
│   │   ├── profile/                    # InterestSelector
│   │   └── ui/                         # Button, Card, Badge, Skeleton
│   ├── lib/
│   │   ├── mock-data.ts                # 15 noticias, 5 videos, 6 historias, 4 anuncios
│   │   ├── ai.ts                       # Servicio IA (mock + OpenAI)
│   │   ├── ads.ts                      # Servicio de publicidad
│   │   ├── news.ts                     # Servicio de noticias
│   │   └── utils.ts                    # Utilidades
│   └── types/
│       ├── article.ts                  # Tipos de artículos
│       ├── ad.ts                       # Tipos de anuncios
│       └── user.ts                     # Tipos de usuario
├── prisma/
│   └── schema.prisma                   # Esquema de base de datos
├── docs/
│   ├── architecture.md                 # Arquitectura del sistema
│   ├── roadmap.md                      # Hoja de ruta
│   └── deployment.md                   # Guía de despliegue
├── .env.example
└── README.md
```

## 📱 Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Feed principal con historias y scroll infinito |
| `/article/[slug]` | Vista completa del artículo |
| `/category/[slug]` | Noticias filtradas por categoría |
| `/search` | Buscador con filtros |
| `/videos` | Noticias en formato video |
| `/profile` | Perfil, intereses y guardados |
| `/saved` | Noticias guardadas |
| `/admin` | Panel de administración |

## 🤖 Servicio de IA

El servicio de IA está preparado para:

- **Resumir noticias** — `generateArticleSummary(content)`
- **Clasificar artículos** — `classifyArticle(content)`
- **Generar descripciones SEO** — `generateSEODescription(title, content)`

Sin `OPENAI_API_KEY`, usa respuestas mock inteligentes.

## ⚖️ Legalidad y ética

- ✅ Se muestra la fuente original de cada noticia
- ✅ Enlace directo a la noticia original
- ✅ Solo resúmenes y extractos, no contenido completo
- ✅ Anuncios claramente etiquetados como "Patrocinado"
- ✅ Separación entre contenido editorial y publicidad
- ✅ No se exponen claves API
- ✅ No se guardan datos personales sin consentimiento

## 📄 Licencia

MIT — Hecho con ❤️ para el Táchira.
