# Auditoría del proyecto

Estado de andrers.dev antes del rediseño.

- **Fecha:** 23 de diciembre de 2026
- **Versión auditada:** código de `1500f9a`. El texto publicado en andrers.dev es idéntico al de esa versión compilada.
- **Alcance:** código, contenido, aplicación renderizada y sitio publicado. No se modificó código fuente.

Cada conclusión se apoya en una de estas bases:

- **[Hecho]** comprobado en el código, en el navegador o con una medición.
- **[Juicio]** valoración profesional de diseño o comunicación, discutible.
- **[Hipótesis]** requiere validación del propietario.

## 1. Resumen ejecutivo

La web está bien construida y se olvida pronto. Su ingeniería es un punto fuerte: Lighthouse da 100 en rendimiento en las cinco pasadas, no hay errores de consola ni desbordamientos y funciona sin JavaScript. Su diseño, en cambio, usa un lenguaje muy extendido (fondo casi negro, acento dorado, manchas difuminadas, Inter, píldoras) y no muestra nada que solo pueda ser de André.

Los cinco hallazgos que más pesan:

1. **No hay ninguna prueba visual del trabajo.** Cero imágenes, diagramas o demostraciones en una página que afirma crear productos y plataformas de datos.
2. **La evidencia más fuerte está enterrada.** Los cuatro proyectos de PiSA comparten una sola frase de 77 palabras, a más de cinco pantallas del inicio en escritorio y seis en móvil.
3. **La identidad no es propia.** La referencia original tenía un gesto reconocible, un filo de luz curvo; la implementación solo conservó la neblina.
4. **El ritmo es plano.** Todas las secciones repiten la misma cabecera y la misma animación de entrada, durante 13 pantallas en escritorio y 16 en móvil.
5. **El CV contradice a la web.** La web orienta a producto; el CV descargable se titula «Full Stack & Data Engineer».

**Recomendación:** reconstruir la dirección visual y la narrativa, y conservar el stack, la estrategia de carga y la base de contenido. No hace falta migrar de tecnología.

## 2. Diagnóstico estratégico

### Propósito, público y propuesta de valor

| Aspecto            | Conclusión                                                                                            | Base                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Propósito          | Sitio profesional que complementa LinkedIn y el CV                                                    | [Hecho] `CLAUDE.md`                   |
| Público            | Reclutadores, responsables de contratación y líderes de tecnología en México, EE. UU. y otros mercados | [Hecho] `CLAUDE.md`                   |
| Público real       | No se conoce: no se consultaron datos de tráfico                                                      | [Hipótesis]                           |
| Propuesta de valor | Perfil que une producto, software y datos, con criterio técnico para dirigir                          | [Hecho] hero y About                  |
| Dirección          | Technical Product Management y liderazgo tecnológico                                                  | [Hecho] About                         |
| Acción principal   | Escribir a `contact@andrers.dev`                                                                      | [Hecho] tres accesos llevan a Contact |
| Acción secundaria  | Abrir LinkedIn o el CV                                                                                | [Hecho] solo al final de la página    |

### Mensajes

- **Funciona [Juicio]:** el titular «Where data becomes product, and product becomes impact» resume los tres ejes y se recuerda. «It is finished when something changes» es la frase con más carácter del sitio.
- **No funciona [Juicio]:** el subtítulo del hero («technically complex digital products that solve meaningful problems and move the business forward») podría firmarlo cualquiera. El hero no dice cargo, sector ni ubicación.

### Contenido

El contenido principal suma unas 1.290 palabras [Hecho].

| Sección        | Palabras | Observación                                                         |
| -------------- | -------: | ------------------------------------------------------------------- |
| Skills         |      409 | La más larga, con el 32 % del texto; describe capacidades, no pruebas |
| Experience     |      323 | La más valiosa, en formato de CV                                    |
| Principles     |      204 | Buena síntesis; se alarga en 2.540 px                               |
| About          |      193 | Dos párrafos densos con ideas que se repiten después                |
| Education      |       60 | Correcta                                                            |
| Scale          |      ~41 | Cinco cifras sin jerarquía entre ellas                              |
| Certifications |       37 | Cuatro filas ocupan 812 px                                          |
| Contact        |       15 | Clara                                                               |
| Languages      |        7 | Dos datos ocupan 358 px                                             |

### Inconsistencias

1. **CV frente a web [Hecho]:** el CV se presenta como «Full Stack & Data Engineer» y no menciona Technical Product Management. Quien lee ambos recibe dos perfiles.
2. **«7 supply chain domains» [Hecho]:** no vuelve a aparecer en la web ni en el CV.
3. **«4 industries» [Juicio]:** «Supply chain» es más una función que una industria, y además cuenta también como los siete dominios.
4. **«1,000+ employees supported» [Hecho]:** Experience cita una plataforma usada por más de 2.000 personas. La cifra destacada se queda corta o necesita otra definición.
5. **«Red Neuronal» [Juicio]:** significa «red neuronal», pero describe una métrica en Power BI. Un lector técnico puede esperar inteligencia artificial.
6. **Titulares [Hecho]:** «Where the Foundation Began.» y «What I Bring.» usan mayúsculas de título; el resto no.
7. **Fuente de contenido [Hecho]:** `content.ts` dice reflejar `CONTENT.md`, pero About, los proyectos de PiSA y Contact ya difieren.

### Oportunidades de comunicación

- Convertir los proyectos en casos breves: problema, decisión, resultado.
- Contar la progresión de software a producto como un recorrido, no como cuatro puestos.
- Poner cargo, contexto y disponibilidad en el primer pantallazo.
- Usar la formación en **Computer Graphics**, que hoy solo aparece como título académico. Da motivo real para una experiencia visual ambiciosa.

## 3. Diagnóstico visual

| Criterio           | Valoración | Motivo                                                                                       |
| ------------------ | ---------- | -------------------------------------------------------------------------------------------- |
| Identidad          | Débil      | Nombre en Inter; sin marca, símbolo ni gesto propio                                          |
| Originalidad       | Débil      | Combina recursos habituales en portafolios y webs SaaS oscuras                               |
| Dirección          | Incompleta | Hay atmósfera, pero no idea visual                                                           |
| Composición        | Media      | Limpia y repetitiva; mitad derecha vacía sin intención clara                                 |
| Jerarquía          | Media      | Buena dentro de cada bloque; débil entre secciones, todas pesan igual                        |
| Tipografía         | Correcta   | Titulares firmes; una sola familia sin contraste de voz                                      |
| Color              | Correcta   | Paleta contenida y legible; el azul petróleo casi no se percibe                              |
| Espacio negativo   | Media      | Generoso, pero uniforme: no crea pausas, solo distancia                                      |
| Consistencia       | Buena      | Lenguaje homogéneo, con fallos de alineación                                                 |
| Recursos gráficos  | Ausentes   | Cuatro iconos de línea; ninguna imagen                                                       |
| Calidad percibida  | Media      | Pulida y correcta, sin momento memorable                                                     |

### Lo que se percibe como genérico [Juicio]

- Antetítulo dorado en mayúsculas espaciadas, titular grande y nota gris, repetido en cinco secciones.
- Números 01, 02, 03 en Principles y 01 a 06 en Skills. No hay secuencia que justifique numerar.
- Degradados difuminados como único recurso atmosférico.
- Barra de navegación en píldora de cristal y 46 etiquetas en píldora en Skills.
- Fila de cifras con contador rodante.
- Resplandor en las palabras doradas del titular.

### Defectos concretos [Hecho]

1. **Ejes distintos por sección.** A 1440 px, la columna de contenido empieza en 440 px (Experience), 406 (Education), 269 (Certifications) y 568 (Skills).
2. **La cita de Education está desplazada 40 px.** `.quote` no anula el margen lateral que el navegador da a `blockquote`. También estrecha el texto en móvil.
3. **Saltos de línea forzados en Principles.** Un `<br>` fijo corta los párrafos antes de tiempo y deja líneas cortas.
4. **En 1920 px la composición no crece.** El contenido se detiene en 1440 px y el titular en 80 px, con mucho espacio sin usar.
5. **En 768 px se muestra el diseño de teléfono.** Scale queda en una columna estrecha con unas tres cuartas partes del ancho vacías.
6. **33 tamaños de letra y 19 espaciados distintos** en la hoja de estilos: no hay escala tipográfica real.

### Referencia frente a resultado

`references/example-1.png` tiene un borde de luz curvo, azul con presencia y grano visible. La web conserva la paleta y pierde la forma. Es la pérdida de identidad más clara del proyecto [Juicio].

## 4. Experiencia de usuario

### Narrativa y estructura

- El orden es el de un CV: datos, bio, principios, puestos, estudios, certificados, habilidades [Hecho].
- Las afirmaciones (Principles) llegan antes que las pruebas (Experience). Un reclutador con poco tiempo ve primero lo menos verificable [Juicio].
- Skills aparece después de Certifications y repite ideas de Principles y Experience [Juicio].
- La página mide 11.866 px a 1440 × 900 y 13.427 px a 390 × 844 [Hecho].

### Navegación

- Los enlaces funcionan y las cuatro anclas probadas (About, Education, Skills y Contact) quedan bien situadas bajo la barra [Hecho].
- **Fallo [Hecho]:** a 1920 × 1080 y 768 × 1024, al llegar a Education no se marca ningún enlace y la pestaña dice «Languages». `Nav.tsx` elige la sección con mayor proporción visible, y las secciones cortas ganan a las altas.
- El título de la pestaña cambia al hacer scroll [Hecho]. Aporta poco y ensucia historial y marcadores [Juicio].
- El CV no está en la navegación ni en el hero: solo al final [Hecho].
- «Get to know me» y «Skip to content» llevan a About y saltan Scale [Hecho].

### Movimiento y scroll

- Hay una única entrada por scroll: subir 34 px y aparecer en 0,95 s [Hecho]. Repetida en casi todos los bloques, no comunica nada [Juicio].
- No existe ningún momento ligado al scroll ni interacción con contenido; solo estados hover en botones, enlaces y tabla [Hecho].
- **Riesgo [Hecho]:** el titular parte de opacidad 0 y depende de que la animación avance. En contextos sin render activo se vio el hero vacío, tanto en un panel oculto como en una vista WebKit fuera de pantalla.
- El contador rodante muestra valores falsos mientras gira: en iPhone asoma un «0» bajo el hero y se leen cifras a medias durante unos dos segundos [Hecho].
- La opción de movimiento reducido se respeta: ningún contenido oculto ni animación activa [Hecho].

### Responsive

- Sin desbordamiento horizontal en los seis tamaños, ni a 320 px [Hecho].
- Solo hay dos puntos de cambio, 1180 y 900 px. Tableta y teléfono comparten diseño [Hecho].
- A 1366 × 768 el hero mide 828 px, algo más que la pantalla, pero los botones quedan visibles [Hecho].

### Accesibilidad

| Hallazgo                                                                                                              | Gravedad | Base                          |
| --------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------- |
| Las cinco cifras usan `aria-label` en un `div` sin rol, con los dígitos ocultos. Chrome y Safari exponen el valor, pero ARIA no lo permite y otros lectores pueden omitirlo | Media | [Hecho] axe, Lighthouse y árbol de accesibilidad |
| Con el menú abierto, la página tapada sigue disponible para lectores de pantalla | Alta | [Hecho] árbol de accesibilidad de iOS |
| Con el menú móvil abierto, el foco sale a la página tapada                                                            | Alta     | [Hecho] prueba de teclado     |
| Escape cierra el menú, pero no devuelve el foco al botón                                                              | Media    | [Hecho] prueba y código       |
| Languages no tiene encabezado, y casi ninguna sección tiene nombre accesible                                          | Media    | [Hecho] árbol de accesibilidad |
| Certifications y Languages parecen tablas, pero son `div` sin semántica                                               | Media    | [Hecho] código                |
| Las etiquetas de Skills no forman una lista                                                                           | Baja     | [Hecho] código                |
| Hay textos de 10,5 a 12,5 px, varios en gris                                                                          | Baja     | [Hecho] medición              |

El contraste calculado de la paleta sobre el fondo base cumple 4,5:1: texto 11,3, gris 4,75, dorado 12,3. axe no pudo decidir el contraste de 185 elementos por los fondos superpuestos, y su único fallo fue un número decorativo.

**Bien resuelto [Hecho]:** foco visible, enlace para saltar contenido, un solo `h1`, orden de encabezados, objetivos táctiles de al menos 44 px y versión sin JavaScript.

### Fricciones por recorrido

| Recorrido                   | Fricción                                                                        |
| --------------------------- | ------------------------------------------------------------------------------- |
| Reclutador, vista rápida    | No encuentra cargo, sector ni CV en el primer pantallazo                        |
| Líder técnico, profundizar  | No hay arquitectura, decisiones ni casos que abrir                              |
| Contactar                   | Un clic hasta Contact; el correo depende de `mailto:` y no hay opción de copiar |

## 5. Diagnóstico técnico

### Stack y arquitectura

- Next.js 15.5.23 con App Router y exportación estática, React 19.2.8, TypeScript estricto y CSS propio [Hecho].
- Se publica como recursos estáticos de Cloudflare Workers. No hay backend, formularios ni datos externos [Hecho].
- 15 archivos de componentes, casi todos de servidor. Solo `Nav`, `Scale`, `Reveal` y `Beams` usan cliente [Hecho].
- El contenido está separado en `content.ts` y tipado por inferencia [Hecho].
- El estado es local y mínimo: menú, sección activa y visibilidad [Hecho].

### Calidad del código

**A favor:** archivos pequeños, un único observador compartido para las entradas y comentarios que explican decisiones. No encontré clases CSS sin uso.

**Deuda técnica [Hecho]:**

- `globals.css` concentra 1.823 líneas y todas las secciones.
- El contenido incluye decisiones de maquetación: saltos de línea partidos en arrays y alineación en `principles`.
- Hay estilos en línea para la atmósfera de cada sección.
- `.amb` aplica un difuminado de 130 px a degradados que ya son suaves.
- `--petrol-7` no se usa.
- `npm run lint` falla porque ESLint no está instalado. No hay pruebas automáticas.

### Rendimiento

Lighthouse 13.9.1 contra andrers.dev, tres pasadas móviles y dos de escritorio [Hecho]:

| Métrica                  | Móvil         | Escritorio    |
| ------------------------ | ------------- | ------------- |
| Rendimiento              | 100           | 100           |
| Accesibilidad            | 96            | 96            |
| Buenas prácticas y SEO   | 100 y 100     | 100 y 100     |
| LCP                      | 1,1 s         | 0,5 s         |
| CLS                      | 0             | 0             |
| Tiempo total de bloqueo  | 0 ms          | 0 ms          |
| Peso total               | 189 KiB       | 189 KiB       |

Son datos de laboratorio. No se midieron datos de usuarios reales, INP ni fluidez del scroll en dispositivos físicos.

### SEO

- **Correcto [Hecho]:** URL canónica, Open Graph, imagen para compartir, redirecciones de `www` y `http`, e idioma declarado.
- **Título pobre [Hecho]:** es solo «André Ruiz», sin rol.
- **Descripción larga [Hecho]:** 188 caracteres; es probable que los buscadores la corten.
- **Ausente [Hecho]:** `sitemap.xml` y datos estructurados de tipo `Person`.
- **Rastreadores de IA [Hecho]:** Cloudflare gestiona `robots.txt` y bloquea a varios, entre ellos GPTBot, ClaudeBot y Google-Extended. Puede ser deseado o un valor heredado.

### Compatibilidad

- **Chrome 159:** comprobado en todos los tamaños.
- **WebKit de macOS:** la composición del hero a 1440 px es correcta, con animaciones desactivadas.
- **Safari en iPhone (simulador, iPhone 18 Pro Max con iOS 27.3):** hero, menú, Experience y Contact se ven y funcionan bien. Al terminar el contador queda una línea residual junto al 4 y al 7, que Chrome no muestra. Causa probable, sin confirmar: el recorte de cada dígito combinado con el espaciado negativo.
- **Firefox y dispositivos físicos:** no comprobados.

### Imágenes, fuentes y multimedia

- La página no contiene imágenes ni vídeo. Inter se sirve localmente en un archivo precargado de 48 KB [Hecho].
- La imagen para compartir pesa 103 KB. Es correcta y tan genérica como el sitio [Juicio].
- La exportación estática no incluye la optimización de imágenes de Next.js. Si el rediseño usa imágenes, habrá que generarlas ya optimizadas [Hecho].

### Seguridad

- **Correcto [Hecho]:** `nosniff`, `X-Frame-Options`, política de referencia y de permisos.
- **Sin política CSP [Hecho].** Riesgo bajo hoy, porque no hay entradas de usuario ni sesión.
- **Dependencias [Hecho]:** `npm audit` señala 9 paquetes vulnerables, 5 en producción y uno crítico (Next.js). La exposición parece baja al publicarse solo archivos estáticos. Next.js 15.5.31 está dentro del rango permitido.
- **Analítica [Hecho]:** Cloudflare inserta su script de medición; el código del repositorio no lo menciona.
- **CV público [Hecho]:** el PDF incluye un número de teléfono personal.

### Página 404

Es la predeterminada de Next.js: sin marca ni enlace para volver [Hecho].

### ¿Hay que cambiar de stack?

**No.** Next.js con exportación estática ya da resultados máximos y admite experiencias avanzadas. Lo que sí conviene:

- **Movimiento y WebGL:** pueden añadirse como componentes de cliente cargados bajo demanda. La librería se elige cuando el diseño lo exija, no antes.
- **Estilos:** repartir la hoja única por componente. El CSS actual no necesita sustituirse por un framework.
- **Límite real:** el presupuesto de carga, no la tecnología. El JavaScript inicial ya es de 105 kB, sobre todo React y Next.js.

## 6. Funcionalidades esenciales

El rediseño debe mantener:

1. Contacto por correo a `contact@andrers.dev`.
2. Enlace a LinkedIn.
3. CV en `/andre-ruiz-cv.pdf`, con la misma URL.
4. Navegación por secciones y sus anclas.
5. Menú móvil operable con teclado.
6. Todo el contenido legible sin JavaScript.
7. Respeto a movimiento reducido.
8. Metadatos, URL canónica e imagen para compartir.
9. Exportación estática, cabeceras y despliegue en Cloudflare.
10. Hechos verificables: puestos, fechas, proyectos, cifras, estudios y certificaciones.

## 7. Clasificación

### Conservar

| Elemento                             | Motivo                                              |
| ------------------------------------ | --------------------------------------------------- |
| Next.js estático, React y TypeScript | Resultado máximo sin limitar el diseño              |
| Contenido separado del código        | Permite que ambos prototipos usen los mismos hechos |
| Titular del hero                     | Mensaje propio, claro y alineado con los tres ejes  |
| Data, Product e Impact como hilo     | Es la mejor base para la narrativa                  |
| Carga, versión sin JS y accesos      | Ventaja real que un rediseño suele perder           |
| Cabeceras y despliegue               | Funcionan                                           |

### Mejorar

| Elemento             | Motivo                                                    |
| -------------------- | --------------------------------------------------------- |
| Subtítulo del hero   | Genérico; falta rol y contexto                            |
| About                | Denso; puede decir lo mismo en la mitad                   |
| Cifras               | Necesitan origen, jerarquía y marcado accesible           |
| Navegación           | Fallo de sección activa, foco del menú y CV ausente       |
| Contact              | Buen cierre; falta copiar el correo y dar contexto        |
| Paleta               | Base válida; el azul necesita presencia y función         |
| SEO                  | Título, datos estructurados y mapa del sitio              |

### Reconstruir

| Elemento               | Motivo                                                        |
| ---------------------- | ------------------------------------------------------------- |
| Dirección visual       | No distingue a André de otros portafolios                     |
| Experience             | Contiene las mejores pruebas en el formato menos visible      |
| Skills                 | Un tercio del texto para una lista de capacidades             |
| Sistema de movimiento  | Un solo gesto repetido                                        |
| Retícula y tipografía  | Ejes distintos y 33 tamaños                                   |
| Tableta y pantallas grandes | Hoy son versiones estiradas de otros tamaños             |
| Página 404             | Sin marca ni salida                                           |

### Eliminar

| Elemento                                     | Motivo                                        |
| -------------------------------------------- | --------------------------------------------- |
| Numeración 01 a 06                           | No hay secuencia                              |
| Resplandor del titular y capas difuminadas   | Decoración sin función                        |
| Cambio de título de la pestaña al hacer scroll | Falla y no aporta                           |
| Languages como sección propia                | Dos datos; caben en otra sección              |
| Saltos de línea dentro del contenido         | Rompen el texto al cambiar de ancho           |

Quitar o fusionar secciones cambia las nueve que fija `CLAUDE.md`, así que necesita aprobación.

## 8. Restricciones

- Los hechos no se inventan ni se amplían sin confirmación.
- El tono debe ser personal y creíble, no corporativo ni promocional.
- El sitio está en inglés y es de una sola página.
- Debe seguir siendo exportable como archivos estáticos.
- Los proyectos pertenecen a empresas: no hay material visual en el repositorio ni constancia de permiso para mostrarlo.
- `design/` y `references/` no están en Git.
- Commits, push y despliegue requieren autorización expresa.

## 9. Riesgos

| Riesgo                                                           | Impacto | Mitigación propuesta                                              |
| ---------------------------------------------------------------- | ------- | ----------------------------------------------------------------- |
| Perder rendimiento por efectos visuales                          | Alto    | Acordar un presupuesto en el brief y medir cada prototipo         |
| Mostrar información confidencial de PiSA o Genpact               | Alto    | Usar representaciones abstractas y validar nombres y cifras       |
| Que el espectáculo tape el mensaje para reclutadores             | Alto    | Rol, prueba y contacto visibles antes de cualquier efecto         |
| Que cada agente interprete hechos distintos                      | Medio   | Cerrar una única fuente de contenido antes de prototipar          |
| Repositorio público: documentación y evidencias serán visibles   | Medio   | Decidir antes de cualquier push                                   |
| Que un push publique el sitio sin querer                         | Medio   | Comprobar en Cloudflare qué ramas despliegan                      |
| No haber probado Firefox ni móviles físicos                      | Medio   | Incluirlo en la validación de los prototipos                      |

## 10. Evidencia visual

Capturas en [`docs/evidence/audit/`](evidence/audit/), fuera de `src/` y `public/`, así que no se publican con la web. Muestran solo contenido ya público. Los datos completos están en [`metrics.json`](evidence/audit/metrics.json).

| Resolución  | Hero                                                | Otras capturas                                                                                                                                                                                                                                                                                                                                                                      |
| ----------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1920 × 1080 | [hero](evidence/audit/1920x1080-hero.webp)          | [Education, con el fallo de navegación](evidence/audit/1920x1080-education.webp)                                                                                                                                                                                                                                                                                                    |
| 1440 × 900  | [hero](evidence/audit/1440x900-hero.webp)           | [página completa](evidence/audit/1440x900-full.webp), [Principles](evidence/audit/1440x900-principles.webp), [Experience](evidence/audit/1440x900-experience.webp), [Certifications](evidence/audit/1440x900-certifications.webp), [Skills](evidence/audit/1440x900-skills.webp), [Contact](evidence/audit/1440x900-contact.webp), [404](evidence/audit/1440x900-404.webp) |
| 1366 × 768  | [hero](evidence/audit/1366x768-hero.webp)           |                                                                                                                                                                                                                                                                                                                                                                                     |
| 768 × 1024  | [hero](evidence/audit/768x1024-hero.webp)           | [Scale](evidence/audit/768x1024-scale.webp)                                                                                                                                                                                                                                                                                                                                         |
| 390 × 844   | [hero](evidence/audit/390x844-hero.webp)            | [página completa](evidence/audit/390x844-full.webp), [Experience](evidence/audit/390x844-experience.webp), [menú abierto](evidence/audit/390x844-menu.webp)                                                                                                                                                                                                                          |
| 375 × 812   | [hero](evidence/audit/375x812-hero.webp)            |                                                                                                                                                                                                                                                                                                                                                                                     |
| Safari iOS  | [hero](evidence/audit/ios-safari-hero.jpg) | [Scale](evidence/audit/ios-safari-scale.jpg), [Contact](evidence/audit/ios-safari-contact.jpg) |
| WebKit      | [hero a 1440 × 900](evidence/audit/webkit-1440x900-hero.jpg) |                                                                                                                                                                                                                                                                                                                                                                            |

### Qué se comprobó

| Comprobación                                                   | Resultado                       |
| -------------------------------------------------------------- | ------------------------------- |
| Carga, recorrido completo y consola en los seis tamaños        | Correcto, sin errores           |
| Desbordamiento horizontal, también a 320 px                    | Ninguno                         |
| Sección activa en los seis tamaños                             | Falla en 1920 × 1080 y 768 × 1024 |
| Orden de tabulación en escritorio                              | Correcto                        |
| Menú móvil con teclado                                         | Abre y cierra; el foco se escapa |
| Movimiento reducido y versión sin JavaScript                   | Correctos                       |
| Accesibilidad automática (axe y Lighthouse)                    | Un fallo real, en las cifras    |
| Safari en simulador de iPhone: hero, menú, anclas y cifras     | Correcto, salvo restos visuales en las cifras |
| CV publicado                                                   | Responde correctamente          |

### Qué no se comprobó

Lectores de pantalla reales, dispositivos físicos, Firefox, fluidez del scroll, datos de usuarios reales, estados hover y destino del enlace a LinkedIn.

**Método:** el código se compiló en una copia temporal y se inspeccionó con Chrome sin interfaz. Lighthouse y axe se instalaron solo en esa carpeta temporal, no en el proyecto. Las capturas de página completa desactivan la animación del hero para que aparezca entero.

## 11. Oportunidades

1. **Una idea visual nacida del mensaje.** «Data → Product → Impact» describe una transformación: puede ser el sistema gráfico y de movimiento, no solo un titular.
2. **Casos como protagonistas.** El almacén de datos de 14 plantas, entregado en 8 meses, puede explicarse con un diagrama propio sin mostrar datos internos.
3. **Recuperar el filo de luz** de la referencia como gesto de marca, con función en la navegación o las transiciones.
4. **Dos velocidades de lectura.** Un resumen en segundos para reclutadores y profundidad para líderes técnicos.
5. **Demostrar en lugar de declarar.** La propia web puede probar criterio de producto, dominio técnico y formación gráfica.

## 12. Recomendaciones priorizadas

### Antes del brief

1. Responder las preguntas de la sección 13, sobre todo confidencialidad y cifras.
2. Fijar una única fuente de contenido, versionada y accesible para ambos agentes.
3. Decidir si las nueve secciones pueden reorganizarse.

### En el brief y los prototipos

4. Exigir una idea visual propia y un momento memorable con propósito.
5. Adelantar las pruebas: proyectos antes que principios extensos y habilidades.
6. Reducir el texto; referencia propuesta, entre 700 y 850 palabras.
7. Diseñar de forma específica teléfono, tableta, portátil y pantalla grande.
8. Acordar un presupuesto. Propuesta en laboratorio móvil: rendimiento de 90 o más, LCP inferior a 2,5 s, CLS inferior a 0,1 y contenido visible sin esperar a efectos.

### En producción

9. Corregir cifras accesibles, foco del menú y sección activa.
10. Actualizar Next.js e instalar ESLint y pruebas de navegador.
11. Añadir título con rol, datos estructurados, mapa del sitio y página 404 propia.
12. Alinear el CV con el posicionamiento de la web.

Los defectos actuales no se corrigen ahora: la mayoría desaparece al reconstruir. Si el rediseño fuera a tardar, convendría arreglar antes las cifras y el menú en la versión publicada.

## 13. Preguntas para el propietario

**Bloquean el brief**

1. ¿Qué puede mostrarse de PiSA y Genpact: nombres de proyectos, cifras, capturas o solo diagramas abstractos?
2. ¿Cuál es el objetivo principal: conseguir entrevistas para Technical Product Manager, contactos de consultoría o reputación general?
3. ¿Pueden fusionarse, reordenarse o eliminarse secciones?

**Importantes**

4. ¿De dónde salen los siete dominios de cadena de suministro? ¿Se mantiene la cifra?
5. ¿Qué cifra de usuarios es la correcta para destacar: 1.000 o 2.000?
6. ¿«Red Neuronal» debe conservar su nombre o explicarse de otra forma en inglés?
7. ¿Hay fotografía, marca o material gráfico que quieras usar? ¿Quieres aparecer en la web?
8. ¿La paleta negra, dorada y azul es obligatoria o solo un punto de partida?
9. ¿Se actualizará el CV al perfil de producto? ¿Debe seguir mostrando el teléfono?

**Pueden esperar**

10. ¿Se necesita versión en español?
11. ¿Es intencionado bloquear los rastreadores de inteligencia artificial?
12. ¿Hay datos de Cloudflare sobre visitas y dispositivos que puedas compartir?
13. ¿Hay sitios que admires o que quieras evitar?
