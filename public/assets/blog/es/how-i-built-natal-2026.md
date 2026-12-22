## 🎄 Introducción: una felicitación de Navidad cifrada, en producción el primer día

Cada año felicito la Navidad a mi gente con algo hecho a mano. Este año es [natal-2026](https://natal2026.rootdevs.es): una web donde cada persona escribe su código, el salón se ilumina como en Nochebuena y aparece **su** felicitación, escrita solo para ella.

Tenía dos condiciones claras: **coste cero** (es un proyecto entre amigos, sin nada comercial) y **sin backend**. Y una tercera que me puse yo: tenía que ser **más segura que la del año pasado**.

Este post va de cómo la construí con agentes de IA sin renunciar a la calidad. Las cifras, sacadas del repositorio:

- ⏱️ **Unas 23 horas** para el núcleo, del primer commit (9 de diciembre, 10:18) a la mañana siguiente; después, ajustes y felicitaciones nuevas hasta el 16 de diciembre.
- 🚀 **En producción el mismo día 9**, en su propio subdominio.
- 🔀 **79 commits** y **45 pull requests**; cada cambio pasa por `develop` y después por `main`.
- 🧪 **18 archivos de test** con **105 casos**.
- 🔐 **12 felicitaciones cifradas**; ninguna está en claro ni en git ni en la web publicada.
- 🌍 **Tres idiomas**: español, inglés y portugués de Portugal.

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/commits_ES_dark.webp" srcset="/assets/images/blog/natal2026/commits_ES_dark-800.webp 800w, /assets/images/blog/natal2026/commits_ES_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Gráfico de barras de commits por hora del 9 de diciembre de 2026, 57 en total: 1 a las 10, 5 a las 11, 6 a las 12, 5 a las 13, ninguno a las 14 y 15, 7 a las 16, 3 a las 17, ninguno a las 18, 9 a las 19, 3 a las 20, 12 a las 21 (el pico) y 6 a las 22">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/commits_ES_light.webp" srcset="/assets/images/blog/natal2026/commits_ES_light-800.webp 800w, /assets/images/blog/natal2026/commits_ES_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Gráfico de barras de commits por hora del 9 de diciembre de 2026, 57 en total: 1 a las 10, 5 a las 11, 6 a las 12, 5 a las 13, ninguno a las 14 y 15, 7 a las 16, 3 a las 17, ninguno a las 18, 9 a las 19, 3 a las 20, 12 a las 21 (el pico) y 6 a las 22">

---

## 🤖 Cómo lo trabajé: agentes de IA, pero con método

La construí en la terminal con Claude Code configurado con [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai), igual que [Framed by Santi](/blog/how-i-built-framed-by-santi). El reparto fue claro desde el principio: **el agente escribió el código; las felicitaciones las escribí yo**, una por una. La parte técnica se puede delegar; lo que le quiero decir a cada persona, no.

El flujo de trabajo tiene reglas:

- **ODD (Organic-Driven Development):** los cambios pequeños se hacen directamente; los grandes, como el cifrado o la escena, llevan un documento de tareas con mis requisitos copiados literalmente. Cuando dije *"debemos pensar cómo poder hacer algo más seguro que el año pasado, pero sin tener que usar un backend"*, esa frase quedó escrita tal cual y cada tarea se comprobó contra ella.
- **Engram, memoria persistente:** las decisiones y mis correcciones se guardan entre sesiones. Si un día corrijo algo, al día siguiente el agente no repite el error.
- **Tests primero:** cada regla empieza con un test que falla. El cifrado, el guard de la ruta y el script que genera las felicitaciones tienen sus propios tests.
- **Gitflow con pull requests:** nada llega a `main` sin pasar por `develop`. Por eso hay 45 PRs para 34 commits de trabajo.
- **Verificación independiente donde duele:** el cifrado es la parte en la que un error no se ve a simple vista, así que un segundo agente lo revisó contra los requisitos antes de darlo por bueno. Encontró que la clave costaba el doble de calcular de lo necesario, y se corrigió con su test.

---

## 🔐 Felicitaciones cifradas en una web estática

Este es el corazón del proyecto. Una web estática lo sirve todo a cualquiera: si las felicitaciones están en un JSON, cualquiera puede leerlas. La solución es que lo que se publique sea **ilegible sin el código**.

### El código es la llave

Cada persona recibe un código de cinco palabras al azar, del estilo de una frase de contraseña. A partir de ese código, el navegador calcula tres cosas:

1. **El nombre del archivo** donde está su felicitación.
2. **La clave** que la descifra.
3. **Un recibo de apertura**, que sirve para contar visitas sin saber quién las hace (más abajo te cuento cómo).

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/crypto-flow_ES_dark.webp" srcset="/assets/images/blog/natal2026/crypto-flow_ES_dark-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_ES_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagrama: el código se normaliza y pasa por PBKDF2-SHA-256 con 600.000 iteraciones y sal, lento a propósito; el secreto maestro de 256 bits entra en HKDF-SHA-256, rápido, que saca con una etiqueta distinta el id del archivo, la clave AES-GCM y el recibo de apertura. Todo ocurre en el navegador con Web Crypto">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/crypto-flow_ES_light.webp" srcset="/assets/images/blog/natal2026/crypto-flow_ES_light-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_ES_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagrama: el código se normaliza y pasa por PBKDF2-SHA-256 con 600.000 iteraciones y sal, lento a propósito; el secreto maestro de 256 bits entra en HKDF-SHA-256, rápido, que saca con una etiqueta distinta el id del archivo, la clave AES-GCM y el recibo de apertura. Todo ocurre en el navegador con Web Crypto">

```ts
export const deriveGreetingSecrets = async (rawCode: string, { iterations, salt }: KdfParams) => {
  const codeKey = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(normalizeCode(rawCode)), 'PBKDF2', false, ['deriveBits']
  );
  // One slow run: 600,000 iterations of PBKDF2-SHA-256
  const masterBits = await crypto.subtle.deriveBits(
    { hash: 'SHA-256', iterations, name: 'PBKDF2', salt: fromBase64(salt) }, codeKey, 256
  );
  const master = await crypto.subtle.importKey('raw', masterBits, 'HKDF', false, ['deriveBits', 'deriveKey']);
  // Two fast, independent derivations from the same master
  const idBits = await crypto.subtle.deriveBits(hkdfParams('natal-2026/greeting-id'), master, 256);
  const key = await crypto.subtle.deriveKey(
    hkdfParams('natal-2026/greeting-key'), master, { length: 256, name: 'AES-GCM' }, false, ['decrypt']
  );

  return { id: toHex(new Uint8Array(idBits)), key };
};
```

Todo usa la [Web Crypto API](https://developer.mozilla.org/es/docs/Web/API/Web_Crypto_API) del propio navegador: ni una dependencia de criptografía.

### Por qué PBKDF2 y después HKDF

- **PBKDF2 con 600.000 iteraciones** es la recomendación de [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#pbkdf2) para SHA-256. Es lento **a propósito**: a quien tiene el código le cuesta una vez; a quien intenta adivinarlo le cuesta en cada intento.
- **HKDF** reparte ese secreto en tres valores independientes (el nombre del archivo, la clave y el recibo) gracias a una etiqueta distinta para cada uno. Es rápido, porque el trabajo caro ya está hecho.

Hay dos detalles que parecen menores y no lo son:

1. **El nombre del archivo sale de la derivación lenta, no de un hash rápido.** Si el nombre fuera el SHA-256 del código, alguien podría probar códigos a la velocidad de un hash y comprobar qué archivos existen. Así, cada intento cuesta lo mismo que descifrar.
2. **PBKDF2 pide solo 32 bytes.** Si le pides más, repite todo el cálculo por cada bloque de 32 bytes: el visitante pagaría el coste varias veces y un atacante, solo una. Este es el fallo que encontró la verificación.

### Lo que ve quien no tiene el código

- El contenido va cifrado con **AES-GCM de 256 bits**, que además detecta si alguien ha tocado el archivo.
- **Un código incorrecto y un archivo que no existe dan el mismo mensaje.** La web no revela si un código "casi" funciona.
- Los textos en claro viven en un archivo local que **git ignora**. Un script (`npm run greetings:encrypt`) genera los códigos que falten, cifra cada felicitación y reescribe la carpeta pública desde cero.
- El script rechaza los códigos fáciles de adivinar: si escribo uno a mano, tiene que tener cinco palabras distintas y de una longitud mínima.
- Da igual escribir el código con mayúsculas, con tildes o con espacios en vez de guiones: se normaliza (minúsculas, sin tildes, guiones entre palabras) antes de derivar nada.

Y para quien llegue sin código, el enlace «¿No tienes código?» abre la felicitación general por **el mismo flujo cifrado**, con un código público a propósito. Cada felicitación personal conserva su propia clave.

### Saber si la abrieron, sin espiar a nadie

Una vez publicada, quise saber si cada felicitación había llegado a su destino. Eso pedía una pieza de servidor, así que la mantuve mínima y fuera del camino crítico:

- HKDF saca un tercer valor, el **recibo de apertura**, con su propia etiqueta. Solo puede calcularlo quien tiene el código.
- Al abrir la felicitación, el navegador envía el nombre del archivo y el recibo a una función de Vercel. La función solo conoce el **SHA-256 de cada recibo válido**: no puede reconstruir ni el código ni el recibo, y rechaza todo lo que no encaje.
- Por cada felicitación guarda tres datos en Upstash Redis (plan gratuito): cuántas veces se abrió, la primera vez y la última. **Ni IP, ni cookies, ni quién fue.**
- El envío no espera respuesta: si la función falla, la felicitación se abre igual. El servidor de desarrollo no cuenta nada, y una variable de entorno pausa el conteo sin tocar el código.

Para el resto de visitas uso Vercel Web Analytics, que tampoco usa cookies. Las felicitaciones siguen sin backend: la función solo cuenta.

### ¿Y cuánto tarda?

Lo medí: unos **69 ms en un MacBook M1 Pro** y unos **90 ms en mi móvil**. Mientras tanto, la interfaz muestra que está abriendo la felicitación. Es un precio que nadie nota y que hace que adivinar códigos sea caro.

No es la caja fuerte de un banco ni pretende serlo. Es una felicitación entre amigos, pero los textos son personales, y eso merecía algo más que esconderlos en una URL larga.

---

## 🕯️ Nochebuena se enciende: la escena y las View Transitions

La idea visual salió de un lienzo de diseño con varias direcciones. Elegí la que llamé **"Nochebuena se enciende"**:

1. Detrás del formulario hay un salón con el árbol **apagado**.
2. Con un código válido, las luces del árbol se encienden **de abajo arriba**, brillan, destella la estrella y la cámara se acerca.
3. La felicitación aparece sobre un primer plano desenfocado de las luces, con un cambio de foco y las líneas entrando una a una.

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-desktop_ES.webp" srcset="/assets/images/blog/natal2026/scene-desktop_ES-800.webp 800w, /assets/images/blog/natal2026/scene-desktop_ES.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="La escena en escritorio: el salón apagado con el formulario, el árbol encendido y la felicitación general sobre las luces desenfocadas"></a><br><em>En escritorio: apagado, encendido y la felicitación. Haz clic para verla en vivo.</em></p>

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-mobile_ES.webp" srcset="/assets/images/blog/natal2026/scene-mobile_ES-800.webp 800w, /assets/images/blog/natal2026/scene-mobile_ES.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="La misma secuencia en móvil: salón apagado con el formulario, árbol encendido con la estrella brillando y la felicitación general"></a><br><em>Y en móvil.</em></p>

La transición entre páginas usa las **View Transitions** del router de Angular:

```ts
provideRouter(routes, withViewTransitions({ onViewTransitionCreated: skipSamePageTransitions }));
```

`skipSamePageTransitions` omite la animación cuando solo cambian los parámetros de la URL, como al cambiar de idioma: las transiciones son para moverse entre páginas, no para cada pequeño cambio.

Las fotos tienen dos versiones: **vertical** para pantallas verticales y **horizontal** para las horizontales. En escritorio, el texto va en una columna a la izquierda. El navegador elige con `<picture>` y una media query según la orientación, así que nunca descarga una foto que no va a mostrar.

---

## ✨ Los detalles pequeños

Son los que nadie pide y todo el mundo nota:

- **El enlace «¿No tienes código?»:** un halo de luz recorre las letras y, al final, se enciende una estrella fugaz en SVG. Cabe en una línea incluso en pantallas de 360 px.
- **Fuentes propias, sin CDN:** [Lora](https://fontsource.org/fonts/lora) para títulos y firma, [Figtree](https://fontsource.org/fonts/figtree) para el texto, servidas desde la propia web con Fontsource. Ninguna petición a terceros: más privacidad y nada que dependa de otro servidor.
- **AVIF con WebP de respaldo:** las fotos de la escena se sirven en AVIF, que pesa mucho menos, y en WebP para los navegadores que no lo soportan.
- **Movimiento reducido:** cada animación respeta `prefers-reduced-motion`. Con esa preferencia activada, la felicitación se abre sin esperar al encendido de las luces.
- **Tres idiomas** con un menú propio, y un test que comprueba que español, inglés y portugués tienen exactamente las mismas claves.
- **Un favicon a juego** y el logo de RootDevs, discreto, enlazando a mi web en una pestaña nueva con `rel="noopener noreferrer"`.

---

## 🎬 El vídeo para LinkedIn

Para presentarla quería un vídeo corto, en horizontal y en vertical. El problema: los generadores de vídeo no reproducen bien un logo real, lo "reinterpretan". Y un logo casi igual es peor que ningún logo.

La solución fue separar las dos cosas: **la IA genera el movimiento; el logo lo pone `ffmpeg` encima**. Así el logo que se ve es exactamente el de la marca, píxel a píxel.

### 1. Fotogramas de partida sin logo

Partí de dos capturas de la web, una de escritorio y otra de móvil. Con `ffmpeg` borré el logo que aparecía en la escena y las recorté:

```bash
ffmpeg -i desktop.png -vf "delogo=x=2255:y=1310:w=160:h=75,crop=2517:1416:29:0" still-landscape.png
ffmpeg -i phone.png -vf "crop=720:1280:0:116" still-portrait.png
```

### 2. El vídeo, con Grok

Con [Grok](https://x.ai/) (xAI), de imagen a vídeo, generé las dos versiones a partir de esos fotogramas: horizontal (1920×1056) y vertical (1056×1920), las dos con audio. Sin logo, a propósito.

### 3. La tarjeta final, en HTML

El cierre es una tarjeta con las mismas tipografías de la web (Lora y Figtree, desde los archivos de Fontsource, sin CDN). La maqueté en HTML y la capturé como PNG transparente con Chrome sin interfaz, porque el `ffmpeg` de Homebrew no trae `drawtext`:

```bash
chrome --headless=new --screenshot --default-background-color=00000000 \
  --window-size=1920,1080 --virtual-time-budget=3000 card.html
```

### 4. La composición

Un solo comando de `ffmpeg` lo junta todo:

- escala y recorta el vídeo de Grok a 1920×1080;
- congela el último fotograma 2,5 segundos más;
- pone el **logo real** abajo a la derecha, con un 90 % de opacidad, y lo desvanece a los 7,8 segundos;
- oscurece la imagen con un velo negro al 70 %;
- y hace aparecer la tarjeta encima.

```bash
ffmpeg -i grok.mp4 -loop 1 -i logo.webp -loop 1 -i card.png -filter_complex "
[0:v]scale=-2:1080,crop=1920:1080,tpad=stop_mode=clone:stop_duration=2.5,setsar=1,format=yuv420p[base];
[1:v]scale=240:-1,format=rgba,colorchannelmixer=aa=0.9,fade=t=out:st=7.8:d=0.5:alpha=1[lg];
color=c=black:s=1920x1080:d=10.55,format=rgba,colorchannelmixer=aa=0.7,fade=t=in:st=8.0:d=0.7:alpha=1[dim];
[2:v]format=rgba,fade=t=in:st=8.3:d=0.8:alpha=1[card];
[base][lg]overlay=W-w-56:H-h-48:shortest=1[a];[a][dim]overlay=shortest=1[b];
[b][card]overlay=shortest=1,format=yuv420p[v]" \
-map "[v]" -t 10.55 -c:v libx264 -crf 18 -preset slow -movflags +faststart -r 24 out.mp4
```

En el vertical solo cambian el tamaño del logo (230 px) y su posición: arriba a la derecha, con `W-w-48:44`.

### 5. El audio

El sonido es el original de Grok, desvanecido al final y alargado con silencio hasta cubrir la tarjeta:

```bash
ffmpeg -i out.mp4 -i grok.mp4 -filter_complex "[1:a]afade=t=out:st=7.2:d=0.8,apad[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -t 10.55 final.mp4
```

El resultado dura 10,55 segundos: el horizontal pesa 12 MB y el vertical, 7 MB. Para el README de GitHub lo recomprimí con `crf 23` y se quedó en 5,5 MB. Para LinkedIn, el vertical: se ve mucho mejor en el móvil.

<p align="center"><video controls playsinline preload="none" width="1920" height="1080" poster="/assets/images/blog/natal2026/linkedin-video-poster.webp" src="/assets/images/blog/natal2026/linkedin-video.mp4" aria-label="Vídeo de presentación de natal-2026: el salón con el árbol se ilumina y termina con el logo de RootDevs y la dirección natal2026.rootdevs.es"></video><br><em>El vídeo final, en horizontal: 10,55 segundos con sonido.</em></p>

---

## 🎯 Lecciones

1. **Sin backend no significa sin seguridad.** Con la Web Crypto API del navegador, una web estática puede guardar secretos que solo abre quien tiene la llave.
2. **Los detalles de la criptografía importan.** De dónde sale el nombre del archivo o cuántos bytes pides a PBKDF2 cambian cuánto le cuesta a un atacante.
3. **Verificar gana a generar.** Una revisión independiente encontró un fallo que los tests no veían, y ahora hay un test que lo impide.
4. **La IA escribe código; lo personal lo escribo yo.** Cada felicitación es mía, palabra por palabra.
5. **Los detalles hacen la experiencia.** El encendido del árbol, la estrella fugaz o el movimiento reducido no son requisitos, pero son lo que se recuerda.

Si quieres verla, entra en [natal2026.rootdevs.es](https://natal2026.rootdevs.es) y pulsa «¿No tienes código?». 🎄

> ⭐ **gentle-ai en GitHub:** [github.com/Gentleman-Programming/gentle-ai](https://github.com/Gentleman-Programming/gentle-ai). Si te resulta útil, dale una estrella.

<p align="center"><a href="https://github.com/Gentleman-Programming/gentle-ai"><img width="220" height="95" loading="lazy" src="/assets/images/built-with-gentle-ai.webp" alt="Built with Gentle-AI" /></a></p>
