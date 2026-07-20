# Asfalcat — web corporativa

Web de **J.J. ASFALCAT, S.L.**, constructora de obra civil de Santa Perpètua de Mogoda (Barcelona).
Reconstrucción completa del sitio anterior en WordPress, con el contenido reorganizado y traducido.

Construida con [Astro](https://astro.build) 7 + [Tailwind CSS](https://tailwindcss.com) 4.
Salida 100 % estática, sin JavaScript de framework en cliente.

## Puesta en marcha

```bash
npm install
npm run dev      # servidor de desarrollo en localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Qué cambia respecto al sitio anterior

El sitio original tenía **18 apartados planos** en el menú, sin jerarquía, y el contenido
repartido de forma inconsistente entre páginas y entradas de blog. Aquí se ha reorganizado en:

| Área | Servicios |
|---|---|
| Pavimentación y asfalto | Asfalto · Asfaltos coloreados · Fresado · Infrarrojos · Resinas |
| Obra civil | Hormigón · Colectores · Derribos · Madera |
| Movimiento de tierras | Excavación de tierras · Deforestación |
| Señalización y seguridad vial | Pintura vial · Bionda |
| Instalaciones deportivas | Pavimentos e instalaciones deportivas |

Además: página de empresa, catálogo de obras filtrable, página de maquinaria,
contacto con formulario y mapa, y páginas legales.

Todo el texto procede del sitio original, reescrito y ordenado. Las 94 fotografías de obra
se descargaron en su resolución original (179 MB) y se convirtieron a WebP a 1600 px (31 MB).

## Idiomas

Castellano (por defecto, en la raíz), catalán en `/ca/` e inglés en `/en/`.

Las cadenas de interfaz están en `src/i18n/ui.ts`; el contenido de servicios, obras,
maquinaria y textos legales lleva las tres traducciones en los propios ficheros de `src/data/`.

Los *slugs* de ruta son comunes a los tres idiomas (`/servicios/asfalto`,
`/ca/servicios/asfalto`, `/en/servicios/asfalto`). Simplifica el `hreflang` y el mantenimiento,
a costa de que las URL en inglés no estén traducidas.

## Estructura

```
src/
├── data/          Contenido: servicios, obras, maquinaria, empresa, legal
├── i18n/          Configuración de idiomas y cadenas de interfaz
├── components/    Header, Footer, PageHero, Gallery, CtaBanner, Icon…
├── layouts/       Layout.astro — SEO, hreflang, JSON-LD
├── pages/         Rutas [...lang] para los tres idiomas
└── styles/        global.css — tema Tailwind (paleta, tipografía, componentes)
public/img/obras/  94 fotografías de obra en WebP
```

Para añadir o editar un servicio basta con tocar `src/data/services.ts`: la página de detalle,
la tarjeta del listado, el megamenú, el pie y el selector del formulario se generan a partir de ahí.

## Pendiente antes de publicar

1. **Endpoint del formulario de contacto.** En `src/pages/[...lang]/contacto.astro`, la constante
   `FORM_ENDPOINT` está vacía y el formulario recurre a `mailto:`. Conviene sustituirla por un
   servicio real (Formspree, Web3Forms, o una función serverless del hosting).
2. **Datos legales obligatorios.** En `src/data/legal.ts` faltan el **CIF** y los **datos
   registrales**, marcados como `[CIF]` y `[DATOS REGISTRALES]`. Son exigibles por la LSSI-CE.
   Los textos legales son una base estándar y deberían revisarse con un asesor.
3. **Dominio.** `astro.config.mjs` apunta a `https://www.asfalcat.com` para el sitemap y las
   URL canónicas. Ajustar si el dominio final es otro.
4. **Coordenadas del mapa.** Las de `src/data/company.ts` son aproximadas al polígono; conviene
   afinarlas con la ubicación exacta de la nave.
5. **Redirecciones.** Si se conservan las URL antiguas indexadas (`/asfalto`, `/hormigon-2`,
   `/resinas-2`…), conviene añadir redirecciones 301 a las nuevas rutas.

## Despliegue

Salida estática en `dist/`; sirve cualquier hosting de archivos estáticos.
Con Netlify o Vercel: comando `npm run build`, directorio de publicación `dist`.
