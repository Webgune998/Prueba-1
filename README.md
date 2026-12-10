# Anprovilla

Hábitos, racha y un pueblo que crece con tu constancia.

## Cómo subirla a GitHub Pages

Sube **todo el contenido de esta carpeta** a la raíz del repositorio: `index.html` y las carpetas `css`, `js` e `img`. Sustituye a lo que había antes.

Los datos de los usuarios no cambian: la web usa las mismas claves del navegador y las mismas rutas de Firebase (`users`, `bk`, `premium`, `retos`).

## El vídeo de la zapatilla

La web lo carga desde Creative Claw. Si quieres que no dependa de nadie, descárgalo, guárdalo como `img/habitos.mp4` y súbelo con lo demás: la web usará primero el tuyo.

## Estructura

```
index.html              Solo marcado
img/                    Logo y fotos de cada apartado
css/
  base.css              Colores, tipografía y componentes
  shell.css             Carga, barra superior, menú, transiciones y banners
  home.css              Fotos animadas y portada
  pages.css             Hoy, Hábitos, Racha, Tienda y Extensiones
  pueblo.css            El juego del pueblo
js/
  core/                 Datos y reglas (no tocan la pantalla)
    util.js  store.js  rules.js  cloud.js
  ui/ui.js              Avisos, ventanas, celebración, Plus (PayPal) y cuenta
  fx/
    background.js       Fondo animado en WebGL
    photos.js           Efectos de las fotos: niebla, vapor, llama, luces, reflejo y vídeo
    motion.js           Títulos letra a letra, aparición al hacer scroll y scroll suave
  app/app.js            Navegación y transiciones
  features/             Un archivo por apartado
    home.js  hoy.js  habitos.js  racha.js  tienda.js  extensiones.js
    pueblo-data.js  pueblo-engine.js  pueblo.js
  main.js               Arranque
```

## Configuración

- **Enlace de PayPal:** en `js/ui/ui.js`, `var PAYPAL_LINK = '';`
- **Firebase:** en `js/core/cloud.js`, `var FBCFG = {…}`
- **Hábitos gratis:** en `js/core/rules.js`, `var FREE_HABITS = 2;`
