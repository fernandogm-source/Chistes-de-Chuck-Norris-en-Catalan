# Acudits de Chuck Norris

Web de chistes de Chuck Norris traducidos al catalán, con una imagen de meme para cada uno. Proyecto del segundo curso de DAW (Desenvolupament d'Aplicacions Web), módulo de React.

## Funcionalidades

- Carrusel de chistes con [Swiper](https://swiperjs.com/), con las tarjetas laterales visibles.
- Cada chiste se traduce del inglés al catalán.
- Botón para ver el texto original en inglés.
- Filtro por categoría, con la opción "Totes".
- Botón "Més acudits" para cargar más chistes sin repetir los que ya están en pantalla.
- Imagen de meme para cada chiste, generada con [memegen.link](https://memegen.link) con una plantilla elegida al azar.
- Si una imagen no carga, se muestra la imagen oficial de Chuck Norris.
- Las traducciones se guardan en `localStorage` para no repetir peticiones.

## Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Swiper](https://swiperjs.com/) 11

## APIs utilizadas

| Uso | API | Clave |
|---|---|---|
| Chistes y categorías | [api.chucknorris.io](https://api.chucknorris.io/) | No |
| Traducción (principal) | [MyMemory](https://mymemory.translated.net/) | No (opcional: email) |
| Traducción (respaldo) | Google Translate (endpoint `gtx`, no oficial) | No |
| Imágenes de meme | [memegen.link](https://memegen.link) | No |

La traducción prueba primero MyMemory y, si falla o se queda sin cupo, usa Google. Si los dos fallan, el chiste se omite.

## Instalación

Requisitos: [Node.js](https://nodejs.org/) (versión 18 o superior) y npm.

```bash
npm install
```

### Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (al lado de `package.json`):

```
VITE_MYMEMORY_EMAIL=tu_email@ejemplo.com
```

La variable es opcional, pero MyMemory da más cupo diario si se incluye un email. El archivo `.env` no se sube al repositorio (está en `.gitignore`).

Después de crear o cambiar el `.env`, hay que reiniciar el servidor de desarrollo.

## Uso

```bash
npm run dev       # servidor de desarrollo
npm run build     # compilar para producción
npm run preview   # previsualizar la compilación
```

## Estructura del proyecto

```
src/
  api/
    chuckNorris.js   → chistes aleatorios y categorías
    translate.js     → traducción con MyMemory y Google (respaldo)
    memegen.js       → URL de la imagen del meme
  components/
    CategoryFilter.jsx  → desplegable de categorías
    JokeCarousel.jsx    → carrusel y tarjetas de chistes
  App.jsx            → estado principal y carga de chistes
  main.jsx
  index.css
```

## Notas

- Los nombres de las categorías están traducidos a mano en `CategoryFilter.jsx`. Las categorías nuevas que añada la API aparecen en inglés.
- La traducción de Google usa un endpoint no oficial. Puede dejar de funcionar sin aviso.
- Las plantillas de memegen están en la lista `TEMPLATES` de `src/api/memegen.js`.
- Si el cupo de traducción se agota, la página muestra un aviso y se puede volver a intentar más tarde.
