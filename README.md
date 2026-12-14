# Matecito

Sitio de **Matecito**, la marca paraguas de un estudio independiente que crea productos
digitales y proyectos locales desde Pergamino, Argentina. El sitio vive en `www.matecito.dev`.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- TypeScript

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Matecito Studio y proyectos propios |
| `/studio` | Resumen de servicios digitales |
| `/landing-pages` | Servicio, precio, alcance y preguntas frecuentes |
| `/proyectos` | Vivi Pehuajó, Stockcito y Zezen |
| `/privacidad` | Políticas de privacidad de las aplicaciones |

Las rutas anteriores `/productos` y `/commerce` redirigen a `/proyectos`. La ruta `/labs` redirige a la portada.

## Deploy

El sitio está pensado para deploy en **Vercel**. No requiere variables de entorno.

```bash
npm run build
```

## Repo

https://github.com/Matecito-dev/matecito.dev
