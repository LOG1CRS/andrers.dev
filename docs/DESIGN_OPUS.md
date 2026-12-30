# Dirección artística: propuesta Opus

- **Fecha:** 30 de diciembre de 2026
- **Rama:** `prototype/opus`
- **Estado:** prototipo terminado, pendiente de evaluación
- **Base:** [CREATIVE_BRIEF.md](CREATIVE_BRIEF.md) y una entrevista creativa con el propietario

## 1. La idea

> **Una sola luz atraviesa una palabra de vidrio y proyecta la siguiente.**

En una sala de hormigón a oscuras, la luz cruza DATA y en el muro aparece PRODUCT. Cruza PRODUCT y aparece IMPACT. «Becomes» deja de ser un verbo del titular y pasa a ser algo que se ve. El visitante sostiene la luz.

**¿Por qué solo funciona para André?** Su mensaje describe una transformación, no una lista de servicios. Su trabajo consiste en hacer que información dispersa apunte en una dirección. Y el motor que lo dibuja está escrito a mano por alguien formado en Computer Graphics.

**¿Qué momento se recordará?** Mover el puntero y ver cómo DATA dice PRODUCT. Cuenta que el valor no está en el objeto, sino en lo que proyecta cuando alguien pone la luz en el sitio correcto.

### Decisiones de la entrevista

| Tema        | Elección del propietario                              |
| ----------- | ----------------------------------------------------- |
| Protagonista | Las palabras como materia, de vidrio grueso          |
| Interacción | Iluminarlas                                            |
| Mundo       | Videojuegos inquietantes, escala y sombra; con más misterio |
| Color       | Azul petróleo claro de la imagen de referencia         |
| Firma       | Monograma AR                                           |
| Titular     | «Get close, or get it wrong.»                          |
| Elementos   | Puntero diseñado, firma propia y detalle oculto        |

El riesgo de leer «AR» como «realidad aumentada» se reduce porque el nombre completo está siempre cerca y las dos letras forman un solo cuerpo con un asta compartida.

## 2. Narrativa y arquitectura

| Tramo                | Qué ocurre                                                                     | Qué cuenta                          |
| -------------------- | ------------------------------------------------------------------------------ | ----------------------------------- |
| Apertura             | DATA proyecta PRODUCT                                                          | Mensaje y quién es                  |
| Transformaciones     | PRODUCT proyecta IMPACT; IMPACT proyecta CHANGE                                | Cómo piensa                         |
| Postura              | El pedestal queda vacío. Las frases están desenfocadas hasta acercar la luz    | Hay que acercarse para entender     |
| Caso protagonista    | Catorce rayos se cruzan sin orden; un bloque de vidrio los alinea; salen tres haces | Manufacturing Data Warehouse   |
| Segundo caso         | GSF proyecta REUSE                                                             | La sigla proyecta su significado    |
| Trayectoria          | Seis años como un cono de luz que se abre y proyecta el siguiente puesto       | Dirección hacia TPM                 |
| Datos a plena luz    | La única sala iluminada                                                        | Habilidades y formación             |
| Cierre               | AR proyecta HELLO                                                              | Invita a escribir                   |

## 3. Sistema visual

**Color.** Salen de `references/example-1.png`, con el tono firma aclarado para que se lea como luz.

| Nombre   | Valor     | Uso                                                          |
| -------- | --------- | ------------------------------------------------------------ |
| Abismo   | `#01060b` | Fondo                                                        |
| Profundo | `#04131f` | Fondo secundario                                             |
| Petróleo | `#2f6f8a` | Detalles. En la imagen mide cerca de `#356d87`               |
| Luz      | `#86c5da` | Firma: proyecciones, enlaces, acción principal               |
| Texto    | `#dcebf1` | Lectura                                                      |
| Arena    | —         | Solo en el borde donde el vidrio separa la luz, y en el detalle oculto |

**Tipografía.** Una sola familia, [Anybody](https://fonts.google.com/specimen/Anybody) (licencia SIL OFL 1.1), con peso y ancho variables. El ancho es expresivo: cada palabra de la escena se ensancha o se condensa hasta ocupar el mismo bloque.

**Composición.** Diagonal: proyección arriba, vidrio abajo a la derecha, texto en la esquina inferior izquierda, la zona más oscura. Todo se alinea a la izquierda sobre un margen de 20 a 72 px. El espacio negativo es la propia sala.

**Lenguaje gráfico.** Luz, vidrio y hormigón. Sin iconos, tarjetas, píldoras ni numeración decorativa. Las esquinas son casi rectas: 3 y 6 px.

**Barra de navegación.** Una pieza ancha de vidrio. Su canto se ilumina donde está el puntero. CV y contacto están siempre visibles, también en el teléfono.

## 4. Movimiento e interacción

- **Luz.** Su posición mueve la proyección con óptica real: si la luz va a la izquierda, la palabra va a la derecha. Lejos del punto justo pierde el foco.
- **Reposo.** Sin puntero, la luz respira despacio. No hay animación de entrada obligatoria.
- **Scroll.** Es el nativo. Solo la escena se suaviza; nada se bloquea. El caso usa una escena fija mientras se recorren unas tres pantallas.
- **Foco.** Las frases de la postura se aclaran al acercar la luz. Si nadie juega, se aclaran solas en unos cuatro segundos.
- **Caso.** Pasar el ratón, tocar o usar las flechas del teclado lleva la luz a cada producto y muestra su detalle.
- **Puntero.** Un punto de luz exacto, sin retraso, con un halo que lo sigue. Solo aparece con ratón.
- **Detalle oculto.** Pulsar el monograma del pie vuelve la luz cálida y proyecta HOLA. Si después se escribe un nombre, la sala lo proyecta. Hace falta teclado para escribir; en el teléfono solo aparece HOLA.

## 5. Adaptación

| Contexto               | Qué queda de la idea                                                                     |
| ---------------------- | ---------------------------------------------------------------------------------------- |
| Teléfono               | Composición vertical: la palabra proyectada se parte en dos pisos y el texto va sobre el suelo. Tocar mueve la luz |
| Teléfono bajo o girado | El caso se compacta, o pasa a una secuencia normal si hay menos de 561 px de alto         |
| Movimiento reducido    | La escena es una imagen fija por tramo, todo enfocado, y el caso se lee en secuencia       |
| Sin JavaScript         | Todo el texto, con una imagen fija de la sala. En el teléfono, el botón Menu se oculta      |
| Sin WebGL2             | La misma imagen fija                                                                      |

## 6. Referencias

Consultadas el 30 de diciembre de 2026.

| Referencia | Cómo se consultó | Qué aporta |
| ---------- | ---------------- | ---------- |
| [Fred Eerdekens, en designboom](https://www.designboom.com/art/shadow-art-by-fred-eerdekens/) | Página parcialmente visible | Precedente directo: materia abstracta que, con la luz correcta, proyecta palabras |
| [Kumi Yamashita, en designboom](https://www.designboom.com/art/kumi-yamashita-interview-03-05-2015/) | Solo resultados de búsqueda | Una única fuente de luz como disciplina |
| [Los edificios reales de Control](https://www.gamedeveloper.com/art/the-real-buildings-that-inspired-i-control-i-s-oldest-house) | Leída en parte | Hormigón, escala e inquietud sin recurrir al terror |
| [Fluid Glass, de Exo Ape](https://www.awwwards.com/fluid-glass-case-study.html) | Caso leído en parte en Awwwards | Contención: el material manda y el diseño se aparta |
| [Format-3](https://format-3.co/) | Vista en el navegador | Un solo volumen luminoso concentra la identidad |
| [Bonanza Studios](https://www.bonanza-studios.com/) | Vista en el navegador | Una forma de luz guía el recorrido |
| [Killian Herzer, en Awwwards](https://www.awwwards.com/inspiration/flashlight-following-the-cursor-on-hero-killian-herzer-1) | Captura vista | La linterna en el puntero ya existe. Aquí la luz no descubre: transforma |
| [Siteinspire](https://www.siteinspire.com/) y [Godly](https://godly.website/) | Solo portada. Godly redirige a recent.design | Contexto general |

No se consultó ninguna ficha de FWA ni de CSS Design Awards: la búsqueda no devolvió páginas útiles. No se copió diseño, código ni recursos de ninguna.

## 7. Tecnología

- Next.js, React y TypeScript, ya presentes. **Ninguna dependencia nueva.**
- Dos shaders WebGL2 propios. La sala se traza por rayos en una sola pasada, con refracción, dispersión, reflejos en el suelo y luz volumétrica. Three.js habría añadido peso sin simplificar esto.
- Las letras de vidrio salen de contornos de Anybody extraídos con `scripts/bake-glyphs.py`. Pesan unos 4 KB comprimidos.
- La resolución de la escena se adapta sola para mantener la fluidez.

| Archivo                             | Contenido                         |
| ----------------------------------- | --------------------------------- |
| `src/prototype/content.ts`          | Todos los textos                  |
| `src/prototype/Page.tsx`            | Estructura                        |
| `src/prototype/gl/hall.glsl.ts`     | La sala                           |
| `src/prototype/gl/bench.glsl.ts`    | Los catorce rayos                 |
| `src/prototype/styles.css`          | Sistema visual y adaptación       |

En esta rama, `src/app/page.tsx` y `src/app/layout.tsx` apuntan al prototipo. Los componentes originales siguen en `src/components/`, sin cambios ni uso.

## 8. Cómo ejecutarlo

```bash
cd ~/Documents/Projects/andrers-dev-opus
npm ci
npm run dev -- -p 3001
```

Dirección: <http://localhost:3001>

## 9. Validación

Sobre la versión compilada, con Chrome sin interfaz en este Mac, salvo donde se indica.

| Medida                                   | Resultado                       | Límite del brief |
| ---------------------------------------- | ------------------------------- | ---------------- |
| Mensaje de apertura legible (LCP)        | 0,8 s                           | 2,5 s            |
| Experiencia lista (interactiva)          | 3,6 y 4,5 s en dos pasadas      | 5 s              |
| CLS                                      | 0                               | 0,1              |
| Peso total                               | 460 KiB                         | 4 MB             |
| Accesibilidad en Lighthouse              | 100                             | 100              |
| Rendimiento en Lighthouse, móvil         | 78 y 96 en dos pasadas          | Se registra      |
| Fluidez media al recorrer la página      | 57–60 fps                       | Sin tirones      |

- **axe:** sin infracciones en 1440 × 900 y 390 × 844. No puede medir el contraste sobre la escena.
- **Contraste sobre la escena y en la trayectoria**, medido en los píxeles, en el peor texto de cada tramo, con la luz en reposo: supera AA. El mínimo es 3,87 en texto grande y 5,28 en texto normal.
- **Interacciones probadas:** luz, foco de la postura, productos con ratón y teclado, menú móvil, ancla de contacto y detalle oculto.
- **Sin errores** de consola ni desbordamiento horizontal en los tamaños probados.
- **Safari en iPhone** (simulador, iPhone 18 Pro Max, iOS 27.3): revisados la apertura y el caso.
- **Capturas:** [evidence/opus](evidence/opus/).

## 10. Limitaciones

- **No se ha probado en un teléfono físico.** Los 60 fps de tamaño móvil se midieron en un Mac. Es la comprobación más importante que falta.
- Hay picos aislados de hasta 100 ms al preparar una palabra nueva.
- Safari de escritorio y Firefox no se han probado.
- El contraste se midió con la luz en reposo. En posiciones extremas, la luz puede pasar por detrás del texto.
- El texto visible ronda las 560 palabras, algo por debajo de las 600 que marca el brief.
- La imagen para compartir y el icono siguen siendo los de la web actual.
- Nada está simulado: correo, LinkedIn y CV funcionan.

## 11. Pendiente de aprobación

### Textos nuevos

- «I’m André Ruiz. I read a problem as a product person, solve it as an engineer, and stay until people use it.»
- «Fourteen plants. One set of rules.» y los tres pasos del caso.
- **«Foundation first […] before any product on top of it.»** Afirma un orden: confirma que el almacén fue antes que los productos.
- «Why the foundation came first»: es opinión, no un hecho del brief.
- «My part» y las descripciones de Red Neuronal, Metrix, DMX y GSF.
- «Solved once. Used again.», «From building software to directing products.», «In plain light.»
- Los nombres de los seis grupos de habilidades.
- «Bring me a problem worth getting close to.»
- Las palabras proyectadas CHANGE, REUSE, HELLO y HOLA.

Las tres frases sobre datos, producto e impacto vienen de la web actual.

### Recursos

- Imagen para compartir e icono con el monograma nuevo.
- CV: sigue titulado «Full Stack & Data Engineer», que contradice la web.

## 12. Qué exploraría en el refinamiento

1. **Fluidez en teléfonos reales**, antes que cualquier otra cosa.
2. **Más tensión en la apertura:** un segundo de oscuridad antes de que la palabra se enfoque.
3. **El paso de una palabra a otra:** que la proyección se despegue del muro y se solidifique en vidrio.
4. **Los catorce rayos:** permitir que el visitante los alinee.
5. **Inclinación del teléfono** para mover la luz. Exige un permiso en iPhone.
6. **La sala iluminada**, hoy la escena más convencional.
