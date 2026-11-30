# Brief 11 — Video «Un día en la pelu» en Quiénes somos

Commit: `c5ae032` (`development`) — `feat: video «Un día en el salón» en Quiénes somos`

## Qué se hizo

### 1. Compresión

| Archivo | Detalle | Tamaño |
|---|---|---|
| Original (`material-nico/un-dia-en-la-pelu.mp4`, no se commitea) | 1080×1920, 80,7 s, 25 fps, con audio | 204 MB |
| `src/Components/Videos/un-dia-en-la-pelu.mp4` | 720×1280, H.264 High CRF 30, AAC 96 kbps, `+faststart` (comando del brief, sin cambios) | **9,8 MB** (9 812 840 bytes; ~870 kbps de video) |
| `src/Components/Videos/un-dia-en-la-pelu.webp` (poster) | 720×1280, WebP calidad 80, cuadro del **segundo 55,5** (Nico de frente lavándole el pelo a una clienta en el lavacabezas) | **36,9 KB** |

Quedó debajo de 14 MB con CRF 30, así que no hizo falta subir a CRF 31. El brief estimaba ~12,5 MB; da menos, con el mismo comando.

El poster del segundo 50 que sugería el brief es un primer plano de una clienta en el balcón. Del 52 al 54 hay planos de producto (Olaplex) y de manos. El 55,5 es el primer cuadro nítido con personas bien encuadradas.

### 2. Sección en Quiénes somos

- Componente nuevo `src/Components/HIstoria/VideoSalon.tsx` + `VideoSalon.css`, al final de `Historia.tsx`, después de «Confianza y evolución». El resto de la página no se tocó.
- Título `• UN DÍA EN EL SALÓN •` con `historia-titulo` y `punto-dorado`, igual que las demás secciones.
- Recuadro 9:16 (`aspect-ratio: 9 / 16`), centrado, con radio `0.75rem`, sombra `0 10px 30px rgba(0,0,0,.12)` y fondo `#e9e4dc`, igual que los recuadros de la portada del inicio. Ancho: `min(100%, 360px)` hasta 768 px y `min(100%, 420px)` desde 769 px. El video va con `object-fit: contain` y se ve entero.
- `<video>` con `preload="none"`, `playsInline`, `poster`, `aria-label="Video: un día en el salón de Nicolás Sanetti"`, sin `autoplay`, sin `muted` y sin `loop`. No se usó `VideoLazy`.
- Botón de play propio: círculo de 72 px `rgba(0,0,0,.55)` con el ícono `Play` de `lucide-react` en blanco, centrado. Al tocarlo arranca el video y el botón desaparece. Si se pausa, el botón no vuelve; quedan los controles nativos.

#### Dos diferencias con el brief (a propósito)

1. **El `src` del video se asigna recién al tocar play** (no va en el JSX). Con solo `preload="none"`, el WebKit de Playwright pedía el mp4 al cargar la página y bajó **3,4 MB antes de tocar nada** (medido con un proxy del lado del servidor). `preload` es solo una sugerencia para el navegador. Con el `src` asignado en el clic, ningún navegador lo puede bajar antes. Se asigna dentro del mismo handler del clic, así iOS lo cuenta como gesto del usuario y reproduce con sonido. `preload="none"` quedó igual.
2. **Los controles nativos aparecen desde que arranca** (`controls` pasa a `true` en ese momento). Antes de arrancar no tendrían ningún video cargado. Para compensarlo, **todo el poster es el botón** (no solo el círculo de 72 px), así que un toque en cualquier parte del recuadro arranca el video. El círculo marca que es un video.

## Verificación

`npm run build` OK. `npm run lint`: 0 errores, los mismos 9 warnings de antes (ninguno en archivos nuevos). `npm test`: 7/7.

Pruebas con Playwright sobre `vite preview` (Playwright instalado aparte, **no** se agregó como dependencia). Chrome de escritorio real (`channel: 'chrome'`, porque el Chromium de Playwright no trae H.264) y WebKit con el perfil `iPhone 13`:

| | Recuadro | mp4 al cargar | Al tocar play |
|---|---|---|---|
| Chrome 390×844 (móvil) | 358×636 (9:16) | 0 pedidos; poster sí | 1 pedido, reproduce, `muted=false`, audio decodificado (48 KB a los 4 s), sin pantalla completa, botón oculto |
| Chrome 768×1024 | 360×640 (9:16) | 0 | — |
| Chrome 1440×900 | 420×747 (9:16) | 0 | 1 pedido, reproduce, `muted=false`, audio decodificado, sin pantalla completa |
| Chrome 1920×1080 | 420×747 (9:16) | 0 | — |
| WebKit iPhone 13 | 358×636 (9:16) | **0 bytes** (proxy) | 1 pedido (9,8 MB), reproduce (`currentTime` avanza), `muted=false`, `volume=1`, `playsInline`, **sin pantalla completa** |

En ningún ancho hay scroll horizontal. A 1440×900 el recuadro entero (747 px) entra debajo de la navbar.

**Sonido en WebKit:** el WebKit de Playwright en Windows no expone `audioTracks` ni `AudioContext`, así que no se pudo medir el audio ahí. El video no está silenciado (`muted=false`, `volume=1`) y el archivo tiene la pista AAC, que Chrome decodifica. Vale probarlo una vez en un iPhone real, con el volumen alto y el interruptor de silencio apagado.

## Material (`docs/avances/11-material/`)

- `01-seccion-video-390.jpg`: sección a 390×844 con poster y botón de play.
- `01-seccion-video-1440.jpg`: lo mismo a 1440×900.
- `02-video-reproduciendo-390.jpg`: reproduciendo a 390, unos 7 s en Chrome. Los controles nativos se ocultan solos mientras corre el video.
- `03-video-reproduciendo-iphone-webkit.jpg`: reproduciendo en WebKit iPhone (placa «Un día en la Pelu» del inicio).

## Cómo probar

1. Abrir `/quienes-somos` con DevTools → Network filtrado por «media» o «un-dia».
2. Bajar hasta el final: tiene que aparecer solo `un-dia-en-la-pelu-*.webp` y ningún `.mp4`.
3. Tocar el poster o el círculo: recién ahí aparece el `.mp4` y el video arranca con sonido. El círculo desaparece y quedan los controles nativos (pausa, volumen, pantalla completa).
4. En iPhone: el video se reproduce dentro de la página, sin abrirse solo en pantalla completa.
