# BRIEF.md — ¿Alto nivel de inglés?

- **Slug:** `alto-nivel-ingles`
- **Target format:** Vertical 9:16 Short (1080x1920 base, 1440x2560 2K final, 30 fps)
- **Audio master target:** `voz.mp3` -> `words.json` -> `mix.wav` (`48 kHz`, `-14.3 LUFS`, peak ~ `-1.1 dB`, mux `-map 0:v:0 -map 1:a:0`)
- **Closing watermark:** `sfcenglish.com` (`NOINK`, safe zone, ~55–60% opacity con sombra/contorno sutil, fade-in ~0.4 s, últimos ~15–20 s escalados, sin tapar caras ni tarjetas)

## Escenario, vestuario y reglas de personajes
- **Presente (entrevista):** Oficina formal sobria con anti-monocromía (`#130D24`, `#1E1235`, `#20264A` + acentos teal `#1FA398` y terracota `#C9644B`).
  - **Alan** (`speaker: "alan"`): **ÚNICO personaje ancla/recurrente** desde `references/alan/ALAN.md`, vestido **formal** (traje / `alan_suit.png`).
  - **Entrevistador** (`speaker: "interviewer"`): Vestido **formal** (saco/camisa sobria, sin adornos llamativos).
- **Pasado (*flashback* de la profesora):** Aula formal limpia con pizarra y tono de recuerdo suave (ligera transición/viñeta).
  - **Profesora** (`speaker: "teacher"`): Clase formal, **estrictamente SIN aretes ni otros adornos** (sin pendientes, collares, anillos vistosos ni pulseras).
- **Reglas de referencias:** NO revisar, NO usar ni tocar `references/mama/` ni `references/sheets/`.
- **Pensamientos y lip sync:**
  - 3 estados de boca **solo en quien habla** en su turno.
  - **Pensamientos en mente:** Si el entrevistador o Alan tienen un pensamiento interno, **NO debe haber voz hablada ni movimiento de boca en cámara**; la idea se dibuja como viñeta/burbuja mental limpia en la escena.
  - **Viaje al pasado:** Al entrar el turno de la profesora, Alan transiciona a la escena del pasado donde ella explica; mientras ella habla, la boca de Alan permanece cerrada/sin hablar.

## Reglas de tarjetas y subtítulos (`NOINK`)
- **Zona segura:** `X: 80–900 px`, `Y: 300–1420 px` (base 1080x1920).
- **Formato bilingüe:** En las frases clave en inglés, mostrar la **frase completa en inglés en la tarjeta principal** y su **traducción al español debajo en letra más pequeña** (~60–70%, con buena separación vertical).
- **Acentos semánticos:**
  - Corrección `I am friends with three people` → resaltar **friends** con `S` en teal (`#1FA398`).
  - Remate/rechazo educado (*"We'll call you. Don't call us."* / *"nosotros te llamamos, no nos llames"*) → contraste sutil con terracota (`#C9644B`) sin saturar.

## Guion base (para `voz.mp3`, `words.json` y sincronía)

- **ENTREVISTADOR:** [curious] ¿Nivel de inglés?
- **ALAN:** [confident] ¡Alto!
- **ENTREVISTADOR:** [professional] Perfecto. ¿Cómo se dice «amigo» en inglés?
- **ALAN:** [confident] ¡Friend!
- **ENTREVISTADOR:** [encouraging] Muy bien. Úsalo en una oración.
- **ALAN:** [confident] I am friend with three people.
- **ENTREVISTADOR:** [correcting] Casi... Se dice: "I am friends with three people". En esta expresión usamos "friends", con S.
- **ALAN:** [embarrassed] Ah, claro. ¡Friends!
- **ENTREVISTADOR:** [professional] Bien. Ahora dime: What is your favorite TV show or movie?
- **ALAN:** [confident] My favorite TV show is Friends, and my favorite movie is Spider-Man!
- **ENTREVISTADOR:** [thoughtful] *(Pensamiento dibujado en mente, sin hablar)* Bueno... lo hizo bien. Hay que darle una última oportunidad.
- **ENTREVISTADOR:** [curious] Y dime, ¿sabes qué significa "a team player"?
- **ALAN:** [thinking] *(Se queda pensando / transición al flashback)*
- **PROFESORA:** [explaining] "Team" significa equipo y "sports team" significa equipo deportivo.
- **ALAN:** [confident] ¡Claro! ¡Un jugador de equipo! Por cierto, soy muy bueno jugando de delantero. [laughing] ¡Ja, ja, ja!
- **ENTREVISTADOR:** [annoyed][thinking] *(Pensamiento dibujado en mente, sin hablar)* Este no sabe nada de inglés...
- **ENTREVISTADOR:** [polite] Bueno, Alan, nosotros te llamamos. No nos llames. ¡Siguiente!
- **ALAN:** [disappointed] ¡Pero no se olviden de llamarme!
