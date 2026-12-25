# Character Anchor: Alan (`char_alan`)

Reusable protagonist/anchor character for **SFC English** Shorts and the 12-unit A1 serialized drama (_sfc-style-standards_ branch).

## 1. Role & Usage Rules

- **Not a static talking-head narrator:** Alan MUST ONLY appear when the script explicitly assigns him a scene, action, or dialogue turn. Never insert him as background filler or unprompted monologue commentary.
- **Turn-taking & Lip Sync:** Use `speaker: "alan"` with simple stylized 3-state lip sync (`closed`, `half-open`, `open`) driven by audio energy or `words.json` **only during his active speaking turns**. When listening, reacting, or during `VOZ EN OFF` segments, his mouth stays closed/neutral while posture, eyebrows, and hands react.
- **Continuity:** Other/secondary characters may vary freely per Short, but Alan's face, hairstyle, build, skin tone, and proportions remain locked across all episodes.

## 2. Visual Identity (Locked)

- **Age & Vibe:** Early 20s, Latin American, approachable, expressive, and natural.
- **Hair & Face:** Short dark hair with a modern textured crop and soft side-swept volume, defined dark eyebrows, warm tan skin, friendly confident smile.
- **Style:** Clean 2D flat vector editorial aesthetic (Kurzgesagt-inspired simplicity), matte/satin finish, soft diffused lighting, subtle clean outlines for silhouette clarity, zero neon glow, zero harsh comic ink, film grain OFF.
- **Anti-Monochrome Rule:** On dark backgrounds (`#130D24`, `#1E1235`, `#20264A`), Alan's outfit accents subtly echo the Speak Flow brand palette without saturating the entire frame in uniform purple. Cards and UI highlights remain on a dedicated `NOINK` layer using `#FCF8F2` / `#E9D5FF`, terracotta (`#C9644B` / `✗`), and teal (`#1FA398` / `✓`).

## 3. Reference Outfits (Select per Scene)

All reference PNGs live in this same folder (`references/alan/`):

| File                  | Outfit                                                                                                                                                                           | Best Used For                                                             |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| `alan_base.png`       | Soft lavender overshirt (`#B69AE8`) over warm cream tee (`#FCF8F2`), dark navy trousers (`#20264A`), slate/navy sneakers with teal (`#1FA398`) & terracotta (`#C9644B`) accents. | **Default anchor** — street, travel, general Shorts, everyday scenes.     |
| `alan_polo_short.png` | Short-sleeve lavender polo (`#B69AE8`) with light collar, dark navy walking shorts (`#1C2345`), same sneakers.                                                                   | Warm weather, casual trips, parks, daytime outdoor errands.               |
| `alan_shirt.png`      | Long-sleeve lavender button-down shirt (rolled sleeves), dark navy chinos (`#20264A`), same sneakers.                                                                            | Smart-casual scenes, cafés, visits, workplaces without full suit.         |
| `alan_sweater.png`    | Crew-neck lavender knit sweater (`#B69AE8`) with cream collar peek (`#FCF8F2`), dark navy trousers (`#20264A`), same sneakers.                                                   | Cool weather, indoor apartments, cozy/night scenes.                       |
| `alan_suit.png`       | Dark navy tailored suit (`#20264A`) with crisp light shirt and subtle plum/purple tie.                                                                                           | Formal interviews, big meetings, dramatic confrontations, special events. |

## 4. Voice & Audio Anchor (ElevenLabs)

- **Speaker ID in scripts / `words.json`:** `alan`
- **ElevenLabs Voice ID:** `TwDvT7Iy9phe6BzylUWu`
- **Target Master Level:** `-14.3 LUFS` integrated (peak around `-1.1 dB`).

## 5. How to Invoke in Claude Code Prompts

> Use `references/alan/ALAN.md` as the anchor for **Alan** (`speaker: "alan"`). Load `<archivo_de_variante.png>` as his visual reference for this Short. Keep his face, hairstyle, build, and palette locked, and animate 3-state lip sync only during his speaking turns (mouth closed during `VOZ EN OFF` and reactions). Do not place him in scenes where the script does not assign him.
