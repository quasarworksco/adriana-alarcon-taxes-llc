# Sistema de diseño · Adriana Alarcon Taxes LLC

## Idea
El logo es un punto y dos barras que suben en diagonal. Esas barras son la ventana del sitio: por ellas se ve Austin en la portada, y su misma inclinación (20.5°, `--k: .374`) corta las fotos y levanta la sección "Por qué elegirnos". El punto lleva la cuenta regresiva a la próxima fecha del IRS.
La audacia está ahí. Lo demás es blanco, líneas finas y texto claro.

## Color (sacado del logo)
| Variable | Valor | Uso |
|---|---|---|
| `--azul` | #0B0B9A | barras del logo: botones, enlaces, acentos |
| `--marino` | #001F4B | punto y letras del logo: títulos, texto, fondos oscuros |
| `--blanco` | #FFFFFF | fondo principal |
| `--niebla` | #EEF2FA | fondo alterno |
| `--linea` | #CFD8E8 | líneas finas |
| `--pizarra` | #4A5B7A | texto secundario |
| `--cielo` | #B4C4FF | acentos sobre marino |

## Tipografía
- **Belleza** 400: títulos, cifras grandes. Tiene trazos gruesos y finos como las letras del logo. Nunca en negrita.
- **Hanken Grotesk** variable: textos, botones, formularios.

## Composición
Alineado a la izquierda, columnas asimétricas, líneas finas en vez de tarjetas. Esquinas rectas en fotos y botones; el círculo se reserva para el punto y el botón de WhatsApp. Sin numerar lo que no es una secuencia, sin etiquetas encima de los títulos.

## Fotografía
Real, de Austin y del trabajo con documentos y personas. Las fotos cálidas se acercan a la paleta con una mezcla suave de marino. Nunca presentar a una modelo de archivo como si fuera Adriana.

## Movimiento
- `--sale: cubic-bezier(.23,1,.32,1)`. Interfaz por debajo de 300 ms; los botones se hunden a .97 al presionar.
- Portada: las barras crecen desde abajo y el título sube por líneas (una sola vez).
- Por qué elegirnos: las cuatro barras crecen con el scroll.
- Fotos grandes: cortina con la inclinación del logo y parallax suave.
- Lenis para el scroll. Con `prefers-reduced-motion` todo se ve completo y quieto.

## Cómo editar
Los textos y páginas están en `src/build.mjs` (español e inglés juntos). Después de cambiar algo: `node src/build.mjs`. No edites a mano los `index.html`: se generan.

## Página de entrega
`/entrega/` y `/en/entrega/` salen de `src/build.mjs` (noindex, fuera del menú y del sitemap). El kit (PDF, PNG, QR y capturas) se genera con `src/kit.mjs`: si cambian teléfono, correo o servicios, hay que correrlo de nuevo antes de `src/build.mjs`.

## Versión con más movimiento y fotografía
- **Portada (`.hero`, clase `cine`):** escena fija de 120svh de recorrido. `--g` hace crecer las barras al cargar; `--e` las abre con el scroll hasta llenar la pantalla. Sin movimiento o en pantallas bajas queda quieta y el título pasa debajo.
- **Servicios en celular:** tarjetas con foto (`position:sticky`) que se apilan; panel con el corte del logo, alternando azul y marino. En computadora, la lista cambia la foto al pasar el cursor y al bajar.
- **Por qué elegirnos:** cada barra es una ventana con foto y la proporción exacta de la barra del logo.
- **A quién ayudamos (`.quien`):** se desliza con el dedo en celular; anclada en computadora. Fotos de Pexels 4:5.
- **LLC / S-Corp / C-Corp:** pestañas en celular, tabla en computadora.
- **`.rapida`:** barra inferior de WhatsApp y llamada, solo en celular; se esconde en la portada y al llegar al cierre.
- **Títulos:** se revelan por palabra una sola vez. Cortinas de foto con puntos en px para conservar la inclinación.

## Colección de flyers 3D (`/entrega`)

Seis piezas tamaño carta en cada idioma. Los fondos se modelan con el logo (dos barras y punto) en Blender: `python src/escenas.py <escena> <salida.png> .7 56` con el paquete `bpy`, y se guardan en `assets/entrega/arte/`. Escenas: abril (con `MES=APRIL` para inglés), familia, itin, mil, carta y torres. `src/escenas.py` busca Hanken Grotesk 900 en `src/fuentes/h900.ttf`, que se saca de `assets/fonts/hanken-grotesk.woff2` con fonttools. Las personas son fotos de Pexels recortadas, sin retocar. El texto y el QR se montan en `src/flyers.mjs` y `src/kit.mjs` genera PDF y PNG (`SOLO=<texto>` limita las piezas).

Reglas: un solo mensaje por flyer, título en Hanken Grotesk 900 (solo aquí; en el sitio los títulos siguen en Belleza), solo azules, marino y blanco en el decorado, y nada detrás del texto pequeño.
