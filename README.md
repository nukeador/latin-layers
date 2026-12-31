# Mezclador de pistas

Reproductor web estático para dos canciones, con pistas completas en MP3. No requiere frameworks, compilación ni dependencias JavaScript.

## Abrir en el ordenador

Desde esta carpeta ejecuta:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000/`. Es necesario servir la carpeta por HTTP: abrir `index.html` directamente como archivo puede bloquear la carga de los audios.

Para abrirla desde un móvil, utiliza el mismo Wi-Fi y abre `http://DIRECCION-IP-DEL-ORDENADOR:8000/`. El servidor debe permanecer activo y el cortafuegos permitir la conexión.

## Publicar

Sube el contenido de esta carpeta, incluidos `archivos/` y los manifiestos, a un servidor estático, como GitHub Pages. Un repositorio público expondrá también los audios incluidos.

## Audio y memoria

Campanas y Complemento están activados al inicio. El complemento es la diferencia entre el original y la mezcla de las otras pistas, no un instrumento aislado. La suma aproxima la mezcla original: los MP3 se han comprimido individualmente y la reconstrucción no es idéntica. La compresión de alta calidad sigue siendo con pérdida.

Cada MP3 contiene la canción completa. El reproductor descarga y decodifica las pistas en memoria, las conserva para evitar recargas y utiliza Web Audio API para sincronizarlas. Los archivos de las dos canciones ocupan unos 61 MiB en disco; una vez decodificados pueden ocupar cerca de 900 MiB, más el consumo del navegador. La memoria disponible y la gestión de pestañas pueden afectar a la reproducción en móviles.

Está orientada a versiones recientes de Safari, Chrome, Edge y Firefox, pero no se ha probado en todos los dispositivos y navegadores. En iOS, el comportamiento al bloquear la pantalla o cambiar de aplicación depende del navegador y del sistema.

### Actividad

La pestaña Actividad muestra una envolvente de intensidad relativa de cada pista
y un cursor común con la reproducción. El primer toque cuando están todas
activadas selecciona sólo esa pista; después se pueden añadir o quitar pistas.
Todas activa todas las pistas no de referencia. Se conservan los volúmenes del
mezclador. La gráfica no es una detección exacta de presencia instrumental: los
resultados de la separación pueden incluir señal de otras pistas.

Para regenerar los datos al cambiar las pistas, con los archivos locales ya
preparados, FFmpeg y NumPy instalados:

`python3 scripts/generate_activity.py`

Cada intervalo de un segundo contiene el máximo RMS de ventanas de 100 ms,
cuantizado a 16 niveles y normalizado independientemente por pista. El JSON
incluye la URL de cada pista y su SHA-256. No contiene audio ni requiere una
segunda decodificación durante la reproducción.
