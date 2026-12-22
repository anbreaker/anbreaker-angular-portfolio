## 🎄 Introduction: an encrypted Christmas greeting, in production on day one

Every year I send my people a Christmas greeting made by hand. This year it is [natal-2026](https://natal2026.rootdevs.es): a website where each person types their code, the living room lights up like on Christmas Eve, and **their** greeting appears, written just for them.

I had two clear conditions: **zero cost** (it is a project among friends, nothing commercial) and **no backend**. And a third one I set myself: it had to be **more secure than last year's**.

This post is about how I built it with AI agents without giving up on quality. The numbers, taken from the repository:

- ⏱️ **About 23 hours** for the core, from the first commit (9 December, 10:18) to the next morning; then tweaks and new greetings until 16 December.
- 🚀 **In production on the same day, the 9th**, on its own subdomain.
- 🔀 **79 commits** and **45 pull requests**; every change goes through `develop` and then `main`.
- 🧪 **18 test files** with **105 cases**.
- 🔐 **12 encrypted greetings**; none of them is in plain text, either in git or on the published site.
- 🌍 **Three languages**: Spanish, English and European Portuguese.

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/commits_EN_dark.webp" srcset="/assets/images/blog/natal2026/commits_EN_dark-800.webp 800w, /assets/images/blog/natal2026/commits_EN_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Bar chart of commits per hour on 9 December 2026, 57 in total: 1 at 10:00, 5 at 11:00, 6 at 12:00, 5 at 13:00, none at 14:00 and 15:00, 7 at 16:00, 3 at 17:00, none at 18:00, 9 at 19:00, 3 at 20:00, 12 at 21:00 (the busiest hour) and 6 at 22:00">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/commits_EN_light.webp" srcset="/assets/images/blog/natal2026/commits_EN_light-800.webp 800w, /assets/images/blog/natal2026/commits_EN_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Bar chart of commits per hour on 9 December 2026, 57 in total: 1 at 10:00, 5 at 11:00, 6 at 12:00, 5 at 13:00, none at 14:00 and 15:00, 7 at 16:00, 3 at 17:00, none at 18:00, 9 at 19:00, 3 at 20:00, 12 at 21:00 (the busiest hour) and 6 at 22:00">

---

## 🤖 How I worked: AI agents, but with a method

I built it in the terminal with Claude Code set up with [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai), just like [Framed by Santi](/blog/how-i-built-framed-by-santi). The split was clear from the start: **the agent wrote the code; I wrote the greetings**, one by one. The technical part can be delegated; what I want to say to each person cannot.

The workflow has rules:

- **ODD (Organic-Driven Development):** small changes are made directly; big ones, like the encryption or the scene, get a task document with my requirements copied word for word. When I said *"we must think about how to make something more secure than last year, but without having to use a backend"*, that sentence was written down as is, and every task was checked against it.
- **Engram, persistent memory:** decisions and my corrections are kept between sessions. If I correct something one day, the agent does not repeat the mistake the next day.
- **Tests first:** every rule starts with a failing test. The encryption, the route guard and the script that builds the greetings all have their own tests.
- **Gitflow with pull requests:** nothing reaches `main` without going through `develop`. That is why there are 45 PRs for 34 work commits.
- **Independent verification where it hurts:** encryption is the part where a mistake is invisible at first sight, so a second agent checked it against the requirements before signing it off. It found that the key cost twice as much to compute as it needed to, and that was fixed with its own test.

---

## 🔐 Encrypted greetings on a static site

This is the heart of the project. A static site serves everything to anyone: if the greetings sit in a JSON file, anyone can read them. The answer is to publish only what is **unreadable without the code**.

### The code is the key

Each person gets a code of five random words, like a passphrase. From that code, the browser computes three things:

1. **The name of the file** that holds their greeting.
2. **The key** that decrypts it.
3. **An open receipt**, used to count visits without knowing who makes them (more on that below).

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/crypto-flow_EN_dark.webp" srcset="/assets/images/blog/natal2026/crypto-flow_EN_dark-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_EN_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagram: the code is normalized and goes through PBKDF2-SHA-256 with 600,000 iterations and a salt, slow on purpose; the 256-bit master secret goes into HKDF-SHA-256, which is fast and uses a different label to produce the file id, the AES-GCM key and the open receipt. Everything happens in the browser with Web Crypto">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/crypto-flow_EN_light.webp" srcset="/assets/images/blog/natal2026/crypto-flow_EN_light-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_EN_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagram: the code is normalized and goes through PBKDF2-SHA-256 with 600,000 iterations and a salt, slow on purpose; the 256-bit master secret goes into HKDF-SHA-256, which is fast and uses a different label to produce the file id, the AES-GCM key and the open receipt. Everything happens in the browser with Web Crypto">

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

Everything uses the browser's own [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API): not a single cryptography dependency.

### Why PBKDF2 and then HKDF

- **PBKDF2 with 600,000 iterations** is the [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#pbkdf2) recommendation for SHA-256. It is slow **on purpose**: whoever has the code pays once; whoever tries to guess it pays on every attempt.
- **HKDF** splits that secret into three independent values (the file name, the key and the receipt) with a different label for each. It is fast, because the expensive work is already done.

Two details look minor and are not:

1. **The file name comes from the slow derivation, not from a fast hash.** If the name were the SHA-256 of the code, someone could try codes at hash speed and check which files exist. This way, every attempt costs as much as decrypting.
2. **PBKDF2 asks for only 32 bytes.** Ask for more and it repeats the whole computation for each 32-byte block: visitors would pay the cost several times, and an attacker only once. This is the flaw the verification found.

### What someone without the code sees

- The content is encrypted with **256-bit AES-GCM**, which also detects whether anyone has tampered with the file.
- **A wrong code and a missing file show the same message.** The site never reveals whether a code "almost" works.
- The plain texts live in a local file that **git ignores**. A script (`npm run greetings:encrypt`) generates any missing codes, encrypts each greeting and rewrites the public folder from scratch.
- The script rejects codes that are easy to guess: if I write one by hand, it must have five different words of a minimum length.
- It does not matter whether the code is typed with capitals, accents or spaces instead of hyphens: it is normalized (lowercase, no accents, hyphens between words) before anything is derived.

And for anyone who arrives without a code, the "No code? See the greeting" link opens the general greeting through **the same encrypted flow**, with a code that is public on purpose. Every personal greeting keeps its own key.

### Knowing it was opened, without spying on anyone

Once it was live, I wanted to know whether each greeting had reached its person. That needed a piece of server, so I kept it minimal and off the critical path:

- HKDF produces a third value, the **open receipt**, with its own label. Only someone with the code can compute it.
- When the greeting opens, the browser sends the file name and the receipt to a Vercel function. The function only knows the **SHA-256 of each valid receipt**: it cannot rebuild either the code or the receipt, and it rejects anything that does not match.
- For each greeting it stores three things in Upstash Redis (free plan): how many times it was opened, the first time and the last. **No IP, no cookies, no names.**
- The browser does not wait for an answer: if the function fails, the greeting opens anyway. The dev server counts nothing, and an environment variable pauses counting without touching the code.

For everything else I use Vercel Web Analytics, which does not use cookies either. The greetings still have no backend: the function only counts.

### How long does it take?

I measured it: about **69 ms on a MacBook M1 Pro** and about **90 ms on my phone**. Meanwhile, the interface shows that the greeting is opening. Nobody notices that price, and it makes guessing codes expensive.

It is not a bank vault and it does not try to be one. It is a greeting among friends, but the texts are personal, and they deserved more than being hidden behind a long URL.

---

## 🕯️ Christmas Eve lights up: the scene and View Transitions

The visual idea came out of a design canvas with several directions. I picked the one I called **"Christmas Eve lights up"**:

1. Behind the form there is a living room with the tree **switched off**.
2. With a valid code, the tree lights switch on **from the bottom up**, glow, the star flashes and the camera moves in.
3. The greeting appears over a blurred close-up of the lights, with a focus pull and the lines coming in one by one.

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-desktop_EN.webp" srcset="/assets/images/blog/natal2026/scene-desktop_EN-800.webp 800w, /assets/images/blog/natal2026/scene-desktop_EN.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="The scene on desktop: the living room with the lights off and the form, the lit tree, and the general greeting over the blurred lights"></a><br><em>On desktop: lights off, lights on and the greeting. Click to see it live.</em></p>

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-mobile_EN.webp" srcset="/assets/images/blog/natal2026/scene-mobile_EN-800.webp 800w, /assets/images/blog/natal2026/scene-mobile_EN.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="The same sequence on mobile: the living room off with the form, the lit tree with its star glowing, and the general greeting"></a><br><em>And on mobile.</em></p>

The transition between pages uses the Angular router's **View Transitions**:

```ts
provideRouter(routes, withViewTransitions({ onViewTransitionCreated: skipSamePageTransitions }));
```

`skipSamePageTransitions` skips the animation when only the URL parameters change, such as when switching language: transitions are for moving between pages, not for every small change.

The photos come in two versions: **portrait** for portrait screens and **landscape** for landscape ones. On desktop, the text sits in a column on the left. The browser picks with `<picture>` and an orientation media query, so it never downloads a photo it is not going to show.

---

## ✨ The small details

The ones nobody asks for and everybody notices:

- **The "No code?" link:** a halo of light runs through the letters and, at the end, an SVG shooting star flares up. It fits on one line even on 360 px screens.
- **Self-hosted fonts, no CDN:** [Lora](https://fontsource.org/fonts/lora) for titles and the signature, [Figtree](https://fontsource.org/fonts/figtree) for the text, served from the site itself with Fontsource. No third-party requests: more privacy and nothing that depends on someone else's server.
- **AVIF with a WebP fallback:** the scene photos are served as AVIF, which is much lighter, and as WebP for browsers that do not support it.
- **Reduced motion:** every animation respects `prefers-reduced-motion`. With that preference on, the greeting opens without waiting for the lights.
- **Three languages** with their own menu, and a test that checks that Spanish, English and Portuguese have exactly the same keys.
- **A matching favicon** and the RootDevs logo, kept discreet, linking to my website in a new tab with `rel="noopener noreferrer"`.

---

## 🎬 The LinkedIn video

To present it, I wanted a short video, in landscape and in portrait. The problem: video generators do not reproduce a real logo well, they "reinterpret" it. And an almost-right logo is worse than no logo.

The answer was to keep the two apart: **the AI generates the motion; `ffmpeg` puts the logo on top**. That way, the logo you see is exactly the brand's, pixel for pixel.

### 1. Starting frames without the logo

I started from two screenshots of the site, one on desktop and one on mobile. With `ffmpeg` I removed the logo shown in the scene and cropped them:

```bash
ffmpeg -i desktop.png -vf "delogo=x=2255:y=1310:w=160:h=75,crop=2517:1416:29:0" still-landscape.png
ffmpeg -i phone.png -vf "crop=720:1280:0:116" still-portrait.png
```

### 2. The video, with Grok

With [Grok](https://x.ai/) (xAI), image to video, I generated both versions from those frames: landscape (1920×1056) and portrait (1056×1920), both with audio. Without the logo, on purpose.

### 3. The end card, in HTML

The ending is a card with the same fonts as the site (Lora and Figtree, from the Fontsource files, no CDN). I laid it out in HTML and captured it as a transparent PNG with headless Chrome, because Homebrew's `ffmpeg` does not ship `drawtext`:

```bash
chrome --headless=new --screenshot --default-background-color=00000000 \
  --window-size=1920,1080 --virtual-time-budget=3000 card.html
```

### 4. The composition

A single `ffmpeg` command puts it all together:

- it scales and crops the Grok video to 1920×1080;
- it freezes the last frame for 2.5 more seconds;
- it places the **real logo** at the bottom right, at 90% opacity, and fades it out at 7.8 seconds;
- it darkens the image with a black veil at 70%;
- and it fades the card in on top.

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

In the portrait version only the logo size (230 px) and its position change: top right, with `W-w-48:44`.

### 5. The audio

The sound is Grok's original, faded out at the end and padded with silence to cover the card:

```bash
ffmpeg -i out.mp4 -i grok.mp4 -filter_complex "[1:a]afade=t=out:st=7.2:d=0.8,apad[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -t 10.55 final.mp4
```

The result lasts 10.55 seconds: the landscape version weighs 12 MB and the portrait one 7 MB. For the GitHub README I recompressed it with `crf 23` and it came down to 5.5 MB. For LinkedIn, the portrait one: it looks much better on a phone.

<p align="center"><video controls playsinline preload="none" width="1920" height="1080" poster="/assets/images/blog/natal2026/linkedin-video-poster.webp" src="/assets/images/blog/natal2026/linkedin-video.mp4" aria-label="natal-2026 launch video: the living room with the tree lights up and it ends with the RootDevs logo and the address natal2026.rootdevs.es"></video><br><em>The final video, in landscape: 10.55 seconds with sound.</em></p>

---

## 🎯 Lessons

1. **No backend does not mean no security.** With the browser's Web Crypto API, a static site can keep secrets that only open for whoever holds the key.
2. **Cryptography details matter.** Where the file name comes from, or how many bytes you ask PBKDF2 for, changes how much an attacker has to pay.
3. **Verifying beats generating.** An independent review found a flaw the tests could not see, and now a test prevents it.
4. **AI writes code; I write what is personal.** Every greeting is mine, word for word.
5. **Details make the experience.** The tree lighting up, the shooting star or reduced motion are not requirements, but they are what people remember.

If you want to see it, go to [natal2026.rootdevs.es](https://natal2026.rootdevs.es) and tap "No code? See the greeting". 🎄

> ⭐ **gentle-ai on GitHub:** [github.com/Gentleman-Programming/gentle-ai](https://github.com/Gentleman-Programming/gentle-ai). If you find it useful, give it a star.

<p align="center"><a href="https://github.com/Gentleman-Programming/gentle-ai"><img width="220" height="95" loading="lazy" src="/assets/images/built-with-gentle-ai.webp" alt="Built with Gentle-AI" /></a></p>
