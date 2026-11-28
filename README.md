# Ramo de flores

Ramo de flores en 3D hecho con JavaScript y Three.js.

## Cómo abrirlo

Necesita internet (Three.js y las tipografías se cargan desde la web) y un servidor local:

- **Windows:** doble clic en `iniciar.bat` (requiere Python).
- **VS Code:** con la extensión Live Server, clic derecho en `index.html` y "Open with Live Server".

## Estructura

```
index.html          Página
css/estilos.css     Estilos
js/main.js          Arranque y animación
js/utilidades.js    Funciones compartidas
js/aviso.js         Mensaje si algo no carga
js/datos/           Colores y posición de cada flor
js/escena/          Cámara, fondo y polen
js/flores/          Pétalos, semillas y especies
js/ramo/            Armado del ramo, tallos, hojas y lazo
js/interfaz/        Botones y guardado de imagen
js/shaders/         Programas gráficos (GLSL)
```

## Cambios frecuentes

- Colores: `js/datos/paletas.js`
- Posición y tamaño de las flores: `js/datos/composicion.js`
