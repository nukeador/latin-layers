# Mezclador de pistas

Reproductor web estático para una canción: nueve pistas completas y una referencia original, en diez archivos MP3. No requiere frameworks, compilación ni dependencias JavaScript.

## Abrir en el ordenador

Desde esta carpeta ejecuta:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000/`. Es necesario servir la carpeta por HTTP: abrir `index.html` directamente como archivo puede bloquear la carga de los audios.

Para abrirla desde un móvil, utiliza el mismo Wi-Fi y abre `http://DIRECCION-IP-DEL-ORDENADOR:8000/`. El servidor debe permanecer activo y el cortafuegos permitir la conexión.

## Publicar

Sube el contenido de esta carpeta, incluido `archivos/` y `manifest.json`, a un servidor estático, como GitHub Pages. Un repositorio público expondrá también los audios incluidos.

## Audio y memoria

Campanas y Complemento están activados al inicio. El complemento es la diferencia entre el original y la mezcla de las otras pistas, no un instrumento aislado. La suma aproxima la mezcla original: los MP3 se han comprimido individualmente y la reconstrucción no es idéntica. La compresión de alta calidad sigue siendo con pérdida.

Cada MP3 contiene la canción completa. El navegador reproduce las pistas progresivamente con elementos de audio y Web Audio API para los controles de mezcla y medidores. No hace falta descargar ni preparar los archivos completos antes de empezar. El original se carga al seleccionarlo. La sincronización se supervisa durante la reproducción, aunque puede variar según el navegador y la red.

Está orientada a versiones recientes de Safari, Chrome, Edge y Firefox, pero no se ha probado en todos los dispositivos y navegadores. En iOS, el comportamiento al bloquear la pantalla o cambiar de aplicación depende del navegador y del sistema.
