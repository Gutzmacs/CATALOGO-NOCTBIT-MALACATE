# NOCTBIT · Vestidor 3D

Prueba independiente del catálogo Astro. Desde labs/vestidor con Node 24 y npm 11, ejecuta `npm ci`, `npm test` y `npm run build`. La prueba verifica las importaciones y exportaciones del paquete.

Para probar una prenda, sirve dist/vestidor.js y un modelo GLB propio desde un servidor local. Usa un contenedor vacío con altura definida. Ejemplo de módulo de navegador, ajustando las rutas a tu servidor:

```js
const { mount } = await import("./dist/vestidor.js");
const cerrar = mount(document.querySelector("#visor"), "./playera.glb");
// Llama a cerrar() al salir del visor.
```

No incluye prendas ni modifica la tienda. Carga el módulo solo al abrir el visor. Pendiente validar el corte, las texturas y el rendimiento en celular con el modelo real.
