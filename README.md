# Brújula — organiza tu día

Brújula es una página web sencilla para organizar tareas. Permite añadir tareas, marcarlas como completadas, filtrarlas y eliminarlas.

## Requisitos

- Un navegador web actualizado.
- Conexión a Internet para cargar la fuente tipográfica externa. La página también funciona sin ella.

No hace falta instalar programas ni dependencias para usar la web.

## Cómo abrir el proyecto

1. Descarga o clona este repositorio.
2. Abre la carpeta del proyecto.
3. Abre el archivo `index.html` con un navegador web.

También puedes abrir la carpeta en Visual Studio Code y usar la extensión Live Server, si la tienes instalada.

## Cómo usar la página

- Escribe una tarea y pulsa **Añadir tarea**.
- Marca la casilla de una tarea para completarla.
- Usa los filtros para ver todas, las pendientes o las completadas.
- Pulsa **Borrar completadas** para quitar las tareas terminadas.
- Pulsa el botón `×` de una tarea para eliminarla.

Las tareas se guardan en el almacenamiento local del navegador. Por eso siguen ahí al volver a abrir la página en el mismo navegador.

## Archivos principales

- `index.html`: estructura y contenido de la página.
- `style.css`: estilos y diseño adaptable a pantallas pequeñas.
- `app.js`: comportamiento de la lista de tareas.

## Pruebas

Por ahora, se puede comprobar manualmente que la página permite añadir, completar, filtrar y eliminar tareas. Las pruebas automáticas se añadirán en una siguiente mejora.

## Documentación

La documentación HTML del código se incorporará en una siguiente mejora.

## Desarrollo, pruebas y documentación

Necesitas Node.js y npm para ejecutar las pruebas y generar la documentación.

Instala las dependencias:

```bash
npm install
```

Ejecuta las pruebas automáticas:

```bash
npm test
```

Genera la documentación HTML:

```bash
npm run docs
```

El archivo de entrada de la documentación generada es `docs/index.html`.