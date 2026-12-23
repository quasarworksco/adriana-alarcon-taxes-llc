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
