## 🎄 Introdução: uma mensagem de Natal cifrada, em produção no primeiro dia

Todos os anos envio aos meus uma mensagem de Natal feita à mão. Este ano é o [natal-2026](https://natal2026.rootdevs.es): um site onde cada pessoa escreve o seu código, a sala acende-se como na Consoada e aparece a **sua** mensagem, escrita só para ela.

Tinha duas condições claras: **custo zero** (é um projeto entre amigos, sem nada de comercial) e **sem backend**. E uma terceira que impus a mim próprio: tinha de ser **mais seguro do que o do ano passado**.

Este post é sobre como o construí com agentes de IA sem abdicar da qualidade. Os números, tirados do repositório:

- ⏱️ **Cerca de 23 horas** para o núcleo, do primeiro commit (9 de dezembro, 10:18) à manhã seguinte; depois, ajustes e mensagens novas até 16 de dezembro.
- 🚀 **Em produção no próprio dia 9**, no seu próprio subdomínio.
- 🔀 **79 commits** e **45 pull requests**; cada alteração passa por `develop` e depois por `main`.
- 🧪 **18 ficheiros de teste** com **105 casos**.
- 🔐 **12 mensagens cifradas**; nenhuma está em claro, nem no git nem no site publicado.
- 🌍 **Três idiomas**: espanhol, inglês e português europeu.

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/commits_PT_dark.webp" srcset="/assets/images/blog/natal2026/commits_PT_dark-800.webp 800w, /assets/images/blog/natal2026/commits_PT_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Gráfico de barras de commits por hora a 9 de dezembro de 2026, 57 no total: 1 às 10h, 5 às 11h, 6 às 12h, 5 às 13h, nenhum às 14h e 15h, 7 às 16h, 3 às 17h, nenhum às 18h, 9 às 19h, 3 às 20h, 12 às 21h (o pico) e 6 às 22h">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/commits_PT_light.webp" srcset="/assets/images/blog/natal2026/commits_PT_light-800.webp 800w, /assets/images/blog/natal2026/commits_PT_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Gráfico de barras de commits por hora a 9 de dezembro de 2026, 57 no total: 1 às 10h, 5 às 11h, 6 às 12h, 5 às 13h, nenhum às 14h e 15h, 7 às 16h, 3 às 17h, nenhum às 18h, 9 às 19h, 3 às 20h, 12 às 21h (o pico) e 6 às 22h">

---

## 🤖 Como trabalhei: agentes de IA, mas com método

Construí-o no terminal com o Claude Code configurado com o [gentle-ai](https://github.com/Gentleman-Programming/gentle-ai), tal como o [Framed by Santi](/blog/how-i-built-framed-by-santi). A divisão foi clara desde o início: **o agente escreveu o código; as mensagens escrevi-as eu**, uma a uma. A parte técnica pode delegar-se; o que quero dizer a cada pessoa, não.

O fluxo de trabalho tem regras:

- **ODD (Organic-Driven Development):** as alterações pequenas fazem-se diretamente; as grandes, como a cifra ou a cena, têm um documento de tarefas com os meus requisitos copiados literalmente. Quando disse *"temos de pensar em como fazer algo mais seguro do que no ano passado, mas sem ter de usar um backend"*, essa frase ficou escrita tal e qual e cada tarefa foi verificada contra ela.
- **Engram, memória persistente:** as decisões e as minhas correções ficam guardadas entre sessões. Se um dia corrijo alguma coisa, no dia seguinte o agente não repete o erro.
- **Testes primeiro:** cada regra começa com um teste que falha. A cifra, o guard da rota e o script que gera as mensagens têm os seus próprios testes.
- **Gitflow com pull requests:** nada chega a `main` sem passar por `develop`. É por isso que há 45 PRs para 34 commits de trabalho.
- **Verificação independente onde dói:** a cifra é a parte em que um erro não se vê à primeira, por isso um segundo agente reviu-a contra os requisitos antes de a dar por boa. Descobriu que a chave custava o dobro do necessário a calcular, e isso foi corrigido com o respetivo teste.

---

## 🔐 Mensagens cifradas num site estático

Este é o coração do projeto. Um site estático serve tudo a qualquer pessoa: se as mensagens estiverem num JSON, qualquer pessoa as pode ler. A solução é publicar apenas o que é **ilegível sem o código**.

### O código é a chave

Cada pessoa recebe um código de cinco palavras aleatórias, ao estilo de uma frase-passe. A partir desse código, o navegador calcula três coisas:

1. **O nome do ficheiro** onde está a sua mensagem.
2. **A chave** que a decifra.
3. **Um recibo de abertura**, que serve para contar visitas sem saber quem as faz (conto-te como mais abaixo).

<img class="theme-img theme-img--dark" src="/assets/images/blog/natal2026/crypto-flow_PT_dark.webp" srcset="/assets/images/blog/natal2026/crypto-flow_PT_dark-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_PT_dark.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagrama: o código é normalizado e passa por PBKDF2-SHA-256 com 600.000 iterações e sal, lento de propósito; o segredo mestre de 256 bits entra no HKDF-SHA-256, rápido, que obtém com uma etiqueta diferente o id do ficheiro, a chave AES-GCM e o recibo de abertura. Tudo acontece no navegador com Web Crypto">
<img class="theme-img theme-img--light" src="/assets/images/blog/natal2026/crypto-flow_PT_light.webp" srcset="/assets/images/blog/natal2026/crypto-flow_PT_light-800.webp 800w, /assets/images/blog/natal2026/crypto-flow_PT_light.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="Diagrama: o código é normalizado e passa por PBKDF2-SHA-256 com 600.000 iterações e sal, lento de propósito; o segredo mestre de 256 bits entra no HKDF-SHA-256, rápido, que obtém com uma etiqueta diferente o id do ficheiro, a chave AES-GCM e o recibo de abertura. Tudo acontece no navegador com Web Crypto">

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

Tudo usa a [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API) do próprio navegador: nem uma dependência de criptografia.

### Porquê PBKDF2 e depois HKDF

- **PBKDF2 com 600 000 iterações** é a recomendação da [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#pbkdf2) para SHA-256. É lento **de propósito**: a quem tem o código custa uma vez; a quem tenta adivinhá-lo custa em cada tentativa.
- **HKDF** divide esse segredo em três valores independentes (o nome do ficheiro, a chave e o recibo) graças a uma etiqueta diferente para cada um. É rápido, porque o trabalho caro já está feito.

Há dois pormenores que parecem menores e não são:

1. **O nome do ficheiro sai da derivação lenta, não de um hash rápido.** Se o nome fosse o SHA-256 do código, alguém poderia testar códigos à velocidade de um hash e verificar que ficheiros existem. Assim, cada tentativa custa o mesmo que decifrar.
2. **O PBKDF2 pede só 32 bytes.** Se lhe pedires mais, repete todo o cálculo por cada bloco de 32 bytes: o visitante pagaria o custo várias vezes e um atacante, só uma. Foi esta a falha que a verificação encontrou.

### O que vê quem não tem o código

- O conteúdo vai cifrado com **AES-GCM de 256 bits**, que além disso deteta se alguém mexeu no ficheiro.
- **Um código errado e um ficheiro que não existe dão a mesma mensagem.** O site não revela se um código "quase" funciona.
- Os textos em claro ficam num ficheiro local que o **git ignora**. Um script (`npm run greetings:encrypt`) gera os códigos que faltem, cifra cada mensagem e reescreve a pasta pública de raiz.
- O script rejeita códigos fáceis de adivinhar: se escrever um à mão, tem de ter cinco palavras diferentes e com um comprimento mínimo.
- Tanto faz escrever o código com maiúsculas, acentos ou espaços em vez de hífenes: é normalizado (minúsculas, sem acentos, hífenes entre palavras) antes de se derivar o que quer que seja.

E para quem chega sem código, a ligação «Não tens código? Ver a mensagem» abre a mensagem geral pelo **mesmo fluxo cifrado**, com um código público de propósito. Cada mensagem pessoal mantém a sua própria chave.

### Saber se a abriram, sem espiar ninguém

Depois de a publicar, quis saber se cada mensagem tinha chegado ao destino. Isso pedia uma peça de servidor, por isso mantive-a mínima e fora do caminho crítico:

- O HKDF obtém um terceiro valor, o **recibo de abertura**, com a sua própria etiqueta. Só o consegue calcular quem tem o código.
- Ao abrir a mensagem, o navegador envia o nome do ficheiro e o recibo a uma função da Vercel. A função só conhece o **SHA-256 de cada recibo válido**: não consegue reconstruir nem o código nem o recibo, e rejeita tudo o que não bate certo.
- Por cada mensagem guarda três dados no Upstash Redis (plano gratuito): quantas vezes foi aberta, a primeira vez e a última. **Nem IP, nem cookies, nem quem foi.**
- O navegador não espera pela resposta: se a função falhar, a mensagem abre na mesma. O servidor de desenvolvimento não conta nada, e uma variável de ambiente pausa a contagem sem mexer no código.

Para o resto das visitas uso o Vercel Web Analytics, que também não usa cookies. As mensagens continuam sem backend: a função só conta.

### E quanto tempo demora?

Medi: cerca de **69 ms num MacBook M1 Pro** e cerca de **90 ms no meu telemóvel**. Entretanto, a interface mostra que está a abrir a mensagem. É um preço que ninguém nota e que torna caro adivinhar códigos.

Não é o cofre de um banco nem pretende sê-lo. É uma mensagem entre amigos, mas os textos são pessoais, e isso merecia mais do que escondê-los num URL comprido.

---

## 🕯️ A Consoada acende-se: a cena e as View Transitions

A ideia visual saiu de um quadro de design com várias direções. Escolhi a que chamei **"A Consoada acende-se"**:

1. Atrás do formulário há uma sala com a árvore **apagada**.
2. Com um código válido, as luzes da árvore acendem-se **de baixo para cima**, brilham, a estrela cintila e a câmara aproxima-se.
3. A mensagem aparece sobre um grande plano desfocado das luzes, com uma mudança de foco e as linhas a entrar uma a uma.

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-desktop_PT.webp" srcset="/assets/images/blog/natal2026/scene-desktop_PT-800.webp 800w, /assets/images/blog/natal2026/scene-desktop_PT.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="A cena no computador: a sala apagada com o formulário, a árvore acesa e a mensagem geral sobre as luzes desfocadas"></a><br><em>No computador: apagada, acesa e a mensagem. Clica para a veres ao vivo.</em></p>

<p align="center"><a href="https://natal2026.rootdevs.es/" target="_blank" rel="noopener"><img src="/assets/images/blog/natal2026/scene-mobile_PT.webp" srcset="/assets/images/blog/natal2026/scene-mobile_PT-800.webp 800w, /assets/images/blog/natal2026/scene-mobile_PT.webp 1600w" sizes="(min-width: 1100px) 920px, min(100vw - 3rem, 752px)" alt="A mesma sequência no telemóvel: a sala apagada com o formulário, a árvore acesa com a estrela a brilhar e a mensagem geral"></a><br><em>E no telemóvel.</em></p>

A transição entre páginas usa as **View Transitions** do router do Angular:

```ts
provideRouter(routes, withViewTransitions({ onViewTransitionCreated: skipSamePageTransitions }));
```

`skipSamePageTransitions` omite a animação quando só mudam os parâmetros do URL, como ao mudar de idioma: as transições servem para mudar de página, não para cada pequena alteração.

As fotografias têm duas versões: **vertical** para ecrãs verticais e **horizontal** para os horizontais. No computador, o texto fica numa coluna à esquerda. O navegador escolhe com `<picture>` e uma media query de orientação, por isso nunca descarrega uma fotografia que não vai mostrar.

---

## ✨ Os pequenos pormenores

São os que ninguém pede e toda a gente nota:

- **A ligação «Não tens código?»:** um halo de luz percorre as letras e, no fim, acende-se uma estrela cadente em SVG. Cabe numa linha mesmo em ecrãs de 360 px.
- **Tipos de letra próprios, sem CDN:** [Lora](https://fontsource.org/fonts/lora) para títulos e assinatura, [Figtree](https://fontsource.org/fonts/figtree) para o texto, servidos a partir do próprio site com o Fontsource. Nenhum pedido a terceiros: mais privacidade e nada que dependa de outro servidor.
- **AVIF com WebP de recurso:** as fotografias da cena são servidas em AVIF, que pesa muito menos, e em WebP para os navegadores que não o suportam.
- **Movimento reduzido:** cada animação respeita `prefers-reduced-motion`. Com essa preferência ativa, a mensagem abre sem esperar que as luzes se acendam.
- **Três idiomas** com um menu próprio, e um teste que verifica que espanhol, inglês e português têm exatamente as mesmas chaves.
- **Um favicon a condizer** e o logótipo da RootDevs, discreto, com ligação para o meu site num separador novo com `rel="noopener noreferrer"`.

---

## 🎬 O vídeo para o LinkedIn

Para o apresentar queria um vídeo curto, na horizontal e na vertical. O problema: os geradores de vídeo não reproduzem bem um logótipo real, "reinterpretam-no". E um logótipo quase igual é pior do que nenhum.

A solução foi separar as duas coisas: **a IA gera o movimento; o logótipo é o `ffmpeg` que o coloca por cima**. Assim, o logótipo que se vê é exatamente o da marca, píxel a píxel.

### 1. Fotogramas de partida sem logótipo

Parti de duas capturas do site, uma de computador e outra de telemóvel. Com o `ffmpeg` apaguei o logótipo que aparecia na cena e recortei-as:

```bash
ffmpeg -i desktop.png -vf "delogo=x=2255:y=1310:w=160:h=75,crop=2517:1416:29:0" still-landscape.png
ffmpeg -i phone.png -vf "crop=720:1280:0:116" still-portrait.png
```

### 2. O vídeo, com o Grok

Com o [Grok](https://x.ai/) (xAI), de imagem para vídeo, gerei as duas versões a partir desses fotogramas: horizontal (1920×1056) e vertical (1056×1920), ambas com áudio. Sem logótipo, de propósito.

### 3. O cartão final, em HTML

O fecho é um cartão com os mesmos tipos de letra do site (Lora e Figtree, a partir dos ficheiros do Fontsource, sem CDN). Paginei-o em HTML e capturei-o como PNG transparente com o Chrome sem interface, porque o `ffmpeg` do Homebrew não traz `drawtext`:

```bash
chrome --headless=new --screenshot --default-background-color=00000000 \
  --window-size=1920,1080 --virtual-time-budget=3000 card.html
```

### 4. A composição

Um único comando do `ffmpeg` junta tudo:

- escala e recorta o vídeo do Grok para 1920×1080;
- congela o último fotograma durante mais 2,5 segundos;
- coloca o **logótipo real** em baixo à direita, com 90 % de opacidade, e fá-lo desaparecer aos 7,8 segundos;
- escurece a imagem com um véu preto a 70 %;
- e faz aparecer o cartão por cima.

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

Na versão vertical só mudam o tamanho do logótipo (230 px) e a sua posição: em cima à direita, com `W-w-48:44`.

### 5. O áudio

O som é o original do Grok, a desvanecer no fim e prolongado com silêncio até cobrir o cartão:

```bash
ffmpeg -i out.mp4 -i grok.mp4 -filter_complex "[1:a]afade=t=out:st=7.2:d=0.8,apad[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -t 10.55 final.mp4
```

O resultado dura 10,55 segundos: a versão horizontal pesa 12 MB e a vertical, 7 MB. Para o README do GitHub recomprimi-a com `crf 23` e ficou com 5,5 MB. Para o LinkedIn, a vertical: vê-se muito melhor no telemóvel.

<p align="center"><video controls playsinline preload="none" width="1920" height="1080" poster="/assets/images/blog/natal2026/linkedin-video-poster.webp" src="/assets/images/blog/natal2026/linkedin-video.mp4" aria-label="Vídeo de apresentação do natal-2026: a sala com a árvore acende-se e termina com o logótipo da RootDevs e o endereço natal2026.rootdevs.es"></video><br><em>O vídeo final, na horizontal: 10,55 segundos com som.</em></p>

---

## 🎯 Lições

1. **Sem backend não quer dizer sem segurança.** Com a Web Crypto API do navegador, um site estático pode guardar segredos que só abre quem tem a chave.
2. **Os pormenores da criptografia importam.** De onde vem o nome do ficheiro ou quantos bytes pedes ao PBKDF2 muda quanto custa a um atacante.
3. **Verificar vale mais do que gerar.** Uma revisão independente encontrou uma falha que os testes não viam, e agora há um teste que a impede.
4. **A IA escreve código; o que é pessoal escrevo eu.** Cada mensagem é minha, palavra a palavra.
5. **Os pormenores fazem a experiência.** O acender da árvore, a estrela cadente ou o movimento reduzido não são requisitos, mas são o que se recorda.

Se a quiseres ver, entra em [natal2026.rootdevs.es](https://natal2026.rootdevs.es) e carrega em «Não tens código? Ver a mensagem». 🎄

> ⭐ **gentle-ai no GitHub:** [github.com/Gentleman-Programming/gentle-ai](https://github.com/Gentleman-Programming/gentle-ai). Se te for útil, dá-lhe uma estrela.

<p align="center"><a href="https://github.com/Gentleman-Programming/gentle-ai"><img width="220" height="95" loading="lazy" src="/assets/images/built-with-gentle-ai.webp" alt="Built with Gentle-AI" /></a></p>
