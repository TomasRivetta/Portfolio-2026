# Portfolio — Tomas Rivetta

Portfolio personal de Tomas Rivetta, Python Developer orientado a backend, automatización y datos. Tiene estética de terminal, tema claro y oscuro, y versiones en español (`/`) e inglés (`/en`).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) y React 19
- TypeScript
- Tailwind CSS
- Framer Motion y next-themes
- Netlify (hosting y formulario de contacto)

## Cómo correrlo

Necesitás Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

El sitio queda en <http://localhost:3000>. Para generar la versión de producción:

```bash
npm run build
npm start
```

## Estructura

```
app/          Rutas: (es) para / y (en) para /en
components/   Secciones de la página
data/         Proyectos, experiencia, educación, skills y perfil
lib/          Textos en ambos idiomas y metadatos
public/       Imágenes y definición del formulario para Netlify
```

## Cómo editar el contenido

| Qué | Dónde |
| --- | --- |
| Proyectos | `data/projects.ts` |
| Experiencia y educación | `data/experience.ts`, `data/education.ts` |
| Stack | `data/skills.ts` |
| Links de contacto y CV | `data/profile.ts` |
| Textos generales (es/en) | `lib/dictionaries.ts` |

## Deploy

Se publica en Netlify con la configuración de `netlify.toml`.

El formulario de contacto usa Netlify Forms, así que **solo funciona en el sitio publicado**, no en local. Requiere tener activada la detección de formularios en el panel. Si cambiás los campos en `components/contact.tsx`, actualizá también `public/__forms.html`.
