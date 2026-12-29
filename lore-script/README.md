# What the World Remembers — Script Bible

This folder holds the scroll-cutscene scripts, one file per phase of the story. Development goes in order: **SCRIPT-1 → SCRIPT-10**, each reviewed before the next is built.

The story follows the **unified continuity** chosen in [the Detailed Reference](../Terraria-Calamity-Lore-Detailed-Reference.md). All lore is paraphrased from it; every line of dialogue is written for this project, and all characters, creatures and places are drawn as **original pixel-art designs** (own silhouettes, colours and details), not copies of the games' sprites.

---

## The files

| Script | Phase | Mood arc | Ends on |
|---|---|---|---|
| [SCRIPT-1](SCRIPT-1.md) | **Day One** — waking up, the first night, the Eye, the Dryad's tale, the Sea King, the spreading rot | cozy → curious → uneasy | The Stranger: "I made that rot." |
| [SCRIPT-2](SCRIPT-2.md) | **The Dungeon** — the Old Man, the cult, the Mechanic, the Goblin Army, the jungle, a town forming | spooky → hopeful | A doll in the Arms Dealer's story, and where it leads |
| [SCRIPT-3](SCRIPT-3.md) | **The Wall** — the Underworld, the sacrifice, the Guardian's fall, the Hallow | lowest point → awe | A golden eggshell glinting in the lava |
| [SCRIPT-4](SCRIPT-4.md) | **Machines** — Draedon's arrival, the mechanical horrors, Permafrost in the ice | intrigue → suspicion | "Ask her about Azafure." |
| [SCRIPT-5](SCRIPT-5.md) | **The Burning** — poisoned seas, the Brimstone Witch, the fall of Azafure and Ilmeris, the lie | tragedy → betrayal | Calamitas's memory exposes the Stranger |
| [SCRIPT-6](SCRIPT-6.md) | **The Wounded World** — Plantera, the Abyss, the stars falling sick, Golem, the plague, the Empress | grief → dread | The Lunatic Cult begins its final ritual |
| [SCRIPT-7](SCRIPT-7.md) | **The Moon** — the cult, the four locks, the Draconic Era, the first god, the Moon Lord | epic → revelation | "Something is still watching." |
| [SCRIPT-8](SCRIPT-8.md) | **The Gods** — Providence, the portal, the Devourer of Gods, the neglected dead | dread → guilt | The Stranger: "That was where I began to fall." |
| [SCRIPT-9](SCRIPT-9.md) | **The Last Dragon** — Yharon, the name of the Stranger, Draedon's confession, the Witch, the invitation | bittersweet → open | The Dragon Aerie, and silence |
| [SCRIPT-10](SCRIPT-10.md) | **Epilogue** — the town at peace, what remains unknown, the "Other Worlds" door, credits | warm → wondering | The cat on the roof, looking at the Moon |

**[DIRECTING.md](DIRECTING.md)**: how to make a scene land (pacing, framing, point of view, body language, light and sound, restraint). Check it before building or changing any scene.

Built so far: SCRIPT-1 is index.html (8,480 units), SCRIPT-2 is the-dungeon.html (8,255) and SCRIPT-3 is the-wall.html (6,750), each linked to the next by a Continue button. 100 units = one screen height of scrolling. Later scripts are written but not built yet. Every script has its own progress-bar labels, and the left progress bar shows the current act.

---

## Voices on screen

The reader **is the player**. Present-day scenes talk to "you". Scenes the player could never witness are **told** from outside, in a different look.

| Tag | Who | How it looks and sounds |
|---|---|---|
| `NARRATION` | Second person, the present | White subtitles, bottom centre, Andika bold with a dark outline |
| `NAME:` | A character speaking | Subtitle with a coloured name tag above the line |
| `STRANGER` | The unnamed voice of the old notes, gold | Gold italic, centred mid-screen; the world dims 20%; a low drone under the music. **Never shown, never named until SCRIPT-9** |
| `TOLD` | Ancient history the player never saw | Warm gold-sepia film look, soft grain and vignette, third person; music drops to the "Tale" theme |
| `LOG` | Draedon's transmissions | Green terminal text typing over a thin scanline overlay, top-left corner; dry and clinical |
| `EMBER` | Calamitas's memories | Red-orange text that flickers like heat haze, with ash drifting across the screen |
| `SYSTEM` | World event messages | A banner at the top centre, below the boss bar: large text in the event's colour on a dark box with a border in that colour, at most two at once, fading after about 5 seconds; text is original |

**The Stranger's identity.** Other characters refer to the same man by titles before anyone says his name: the **Godseeker** (Sea King, Draedon), the **Golden Heretic** (Sea King), **the Tyrant** (Calamitas's memories), **"him"** (the Dryad). In SCRIPT-9 the three titles and the gold voice collapse into one name: **Yharim**.

---

## Character looks (every script)

Town NPCs, monsters and bosses are drawn with **the game's own sprites**: Terraria © Re-Logic (terraria.wiki.gg) and the Calamity Mod © the Calamity Mod team (calamitymod.wiki.gg). The PNGs live in `sprites/`, sorted into `npcs/`, `bosses/`, `events/` and `mobs/`. `sprites/review.html` shows them all, and `sprites/README.md` says how to add one. They are built into the engine as one shared table (`NIMG` in `web/index.html`), so every script shows the same creature. Never hand-draw a character or monster the game has art for, and never give a script its own copy.

- **No walk frames yet:** characters keep a still pose and float along with a small bob.
- **Captive poses** use the game's own captive sprites: Bound Goblin, Bound Mechanic, Bound Wizard, Webbed Stylist, Sleeping Angler.
- **Bosses keep their moves:** the game sprite is turned, mirrored, squashed or darkened to act out each beat (worm segments follow their path, the Eye turns to look at you).
- **The hero is the reader's own player sprite** (`sprites/Player.png`, drawn at 3x and shrunk to 15x24); it faces right, unlike the wiki art.
- **The Sea King** is `sprites/npcs/Sea_King.png` (added by you), drawn at true 1x size.
- **Items** are the wiki item sprites too (`sprites/items/`). Weapons and tools are held at the front hand of the player sprite.
- **Still hand-drawn:** the Draedon drone, placed torches and their flames, the Fallen Star (the wiki only has it as an animated GIF), magic projectiles and effects, and any pose the game has no sprite for (for example the Zoologist's full-moon fox form).

## Key words (every script)

Key names, places and lore words glow gold in the subtitles, in English and Chinese. Each script lists them (`KEYS`) next to its subtitles. No icons over people's heads.

## Getting there (every script)

Never cut straight to a new place. Show the trip: walking out of town, digging or falling down, the biome changing on the way. Every trip needs a reason someone gave on screen just before it.

## Character intros

Three tiers. The full legend intro is rare on purpose; it stops meaning anything if it happens every few scenes.

**Tier S — Legend intro** (Smash/Tekken trailer energy, scroll-scrubbed so the reader can freeze on any frame):
1. The world freezes and drains to grey; the music cuts to a single held note.
2. **Colour slam:** the screen floods with the character's signature colour, with diagonal speed lines.
3. **Three hard cuts:** silhouette → one signature detail (a hand, a weapon, an eye) → the eyes.
4. **Name card:** the name slams in from the side in huge pixel letters, the epithet types underneath, and a short music sting plays.
5. The world snaps back to colour and the scene continues.

**Tier A — Short card:** half-screen freeze, the name slides in with the epithet, no colour slam.
**Tier B — Dialogue intro:** first line spoken with the name tag; a small name ribbon slides in once.
**Boss title (every boss, even with no legend intro):** the boss's in-game name and a short epithet appear at the top with a health bar that drains as the fight goes on. Every boss fight runs in several beats using that boss's signature moves, shows a hotbar where you switch weapons, and ends with a clear death and a SYSTEM line ("… has fallen!"). Never rush a fight: it should feel intense.

| Character | Tier | Where | Notes |
|---|---|---|---|
| **The cat** | S (parody) | SCRIPT-1 | Teaches the reader the legend-intro format as a joke: "THE CAT — Destroyer of Furniture". Every later S-tier lands harder because of it |
| The Guide | A | SCRIPT-1 | Same card as the Dryad and Sea King: he is the first face you meet and part of the old order. |
| The Dryad | A | SCRIPT-1 | |
| The Sea King | A | SCRIPT-1 | |
| The Old Man / Clothier | B | SCRIPT-2 | |
| The Mechanic | B | SCRIPT-2 | |
| Goblin Tinkerer, Witch Doctor, other townsfolk | B | SCRIPT-2+ | |
| The Bandit, Steampunker, Cyborg, Pirate | B | SCRIPT-4 | |
| Tax Collector | B | SCRIPT-5 | |
| Santa Claus, Shady Salesman | B | SCRIPT-6 | |
| The Princess | B | SCRIPT-10 | The last arrival |
| **The Wall of Flesh** | S | SCRIPT-3 | The first serious legend intro; played for horror |
| **Draedon** | S | SCRIPT-4 | Delivered through a camera lens: the intro is "rendered" by his own scoutbot, with glitch cuts |
| **Permafrost** | A | SCRIPT-4 | Frozen in ice; the card frosts over |
| **Calamitas, the Brimstone Witch** | S | SCRIPT-5 | Inside an EMBER memory: the intro of a frightened child, then the same intro as the war's weapon. In SCRIPT-9 she gets a short Tier A echo, "Supreme Witch", when you meet her in person |
| **Zeratros** | S | SCRIPT-7 | TOLD look; gold, enormous, dignified |
| **Xeroc** | S (inverted) | SCRIPT-7 | Zeratros's intro replays and is *hijacked*: the colour slam turns blinding white, the ZERATROS card cracks, and XEROC burns through behind it. It reuses Zeratros's sequence, so SCRIPT-7 stays within two S intros |
| **The Moon Lord** | S | SCRIPT-7 | No name card at first; the card appears only after the reader scrolls through a full screen of silence |
| **Providence** | S | SCRIPT-8 | Gold and white fire; the card burns away to ash |
| **The Devourer of Gods** | S | SCRIPT-8 | The name card is *eaten* letter by letter |
| **Yharon** | S | SCRIPT-9 | Phoenix fire; the music swells into the one full orchestral-style chiptune piece in the site |
| **Yharim** | S (ultimate) | SCRIPT-9 | The only intro with no colour slam: just gold light on black, and the Stranger's voice finally given a face |

---

## Music and colour

**The game's own music, locally.** Opened from this folder, the pages play the Terraria tracks in [music/](../music/) (your own copy of the soundtrack; it is not uploaded with the online page). Each scene names its track and a start second in `MFILE` and the `MUSIC` lists: a track starts there (past a quiet intro, or at a stronger part) and jumps back to it when it ends, so it loops if the reader stays. Volumes are evened out from each file's measured loudness. Quiet moments (`hush`, `silent`) are real silence. Where the folder is missing, as on the online page, the original chiptune below plays instead.

The chiptune fallback: **one theme per act, plus stings.** Changes happen only at act turns and big moments.

| Theme | Used for |
|---|---|
| Still | Title, silences |
| Day | Surface daylight (SCRIPT-1, 2, 10) |
| Night | Surface night, dread building |
| Deep | Caves, Dungeon, Underworld |
| Boss | Fights (short loops; always ends with a held chord when the boss falls) |
| Tale | All TOLD scenes |
| Machine | Draedon scenes (SCRIPT-4, 9) |
| Ember | Calamitas scenes (SCRIPT-5, 9) |
| Hallow | After the Wall falls (SCRIPT-3 end) |
| Lunar | SCRIPT-7 |
| Heresy | The gods' war (SCRIPT-8) |
| Phoenix | Yharon and the finale (SCRIPT-9) |

**Effect budget.** Effects are scarce on purpose, so each one stays a surprise:

| Effect | Allowed per script |
|---|---|
| Screen shake | 1–2 (boss impacts only) |
| White or gold flash | 1 |
| Full colour regrade | 2–3 (time of day, act turn) |
| Legend intro (Tier S) | max 2 |
| Silence (music stops) | 1 |
| New glowing toy | 2–4 |

**Toys** (optional, never labelled, they only glow): drag, fling, pull, click. Each toy appears once and never repeats elsewhere in the site.

| Script | Toys |
|---|---|
| 1 | slime (fling) · fallen star (drag, release to sky) · Moon scar (hover) · cat (adopt; cursor companion for the whole site) · campfire (wave, click) |
| 2 | bones (collapse and reassemble) · party balloons (pop) · torches (place; optional Torch God) |
| 3 | Light and Dark orbs (pull apart) · lava bubbles (pop) |
| 4 | scoutbot (click to glitch away) · gears (spin) · frost (wipe clear) |
| 5 | prisms (lightning hops) · clam (hover still to open) |
| 6 | Plantera bulb (stretch) · pumpkins (carve) · song ripples (play notes) |
| 7 | lunar fragments (orbit the cursor) |
| 8 | braziers (light in a chain) · void pull (resist the drift) · ghost-lights (release) |
| 9 | phoenix feather (carry, let fall) · Codebreaker dials (turn) |
| 10 | lanterns (release) · town pets (fetch, hop, slime wave) · town gossip · "Other worlds" door |

**Callbacks** that the build must keep wired together: the Moon scar (1 → 6 → 7) · "who sealed the Moon first" (1 → 7) · the fallen star (1 → 4 → 6, only if the reader released it) · the Sea King's "Godseeker" (1 → 5 → 9) · the rot (1 → 8) · the Mechanic's unfinished brain (2 → 4) · the Clothier's voices (2 → 7 → 8) · "mother is angry" (2 → 6) · the Arms Dealer's doll (2 → 3) · the Traveling Merchant's other worlds (2 → 6 → 10) · the Guide's "someone I care about" (3 → 5 → 9) · the golden eggshell (3 → 9) · "I ate what they left behind" (3 → 8) · the Wizard's "space feels too close" (3 → 7) · "Continue observation" (4 → 9) · "Ask her about Azafure" (4 → 9) · Primordial Light (6 → 7 → 8) · the Shady Salesman's stick (6 → 9) · Awakening's "I was a hero once" (1 → 9).

---

## Coverage map

Every section of the Detailed Reference is assigned to at least one script. Developers check this table before marking a script done.

| Detailed Reference | Covered in |
|---|---|
| Unified continuity 1–6 | 1–9 (whole arc) |
| **Part I.1** Living worlds, fairness experiment, Crimson / Corruption / Hallow as defences | 1 (Dryad's tale), 3 (Hallow) |
| **Part I.2** Cthulhu, the Dryads' war, one surviving Dryad | 1 |
| **Part I.3** Lunatic Cult, Mechanic, Dungeon curse, Old Man, the developer-comment conflict | 2, 4, 7 |
| **Part I.4** The Guide, Order of the Guide, the Voodoo Doll | 1, 2, 3 |
| **Part I.5** Wall as Guardian, spirits released, Lunar Events, the Moon Lord inference | 3, 7 |
| **Part I.6** Bestiary, achievements ("Still Hungry", "It's Hard!" paraphrased), NPC clues | 3, throughout |
| **Part II.1–2** Draconic Era, Zeratros, Xeroc, auric souls, the purges, the Deific Era | 7 (seeded in 1, 4, 6) |
| **Part II.3** Yharim and Yharon, the God-King plan, magma, rebirth, the Crusade (1781) | 9 |
| **Part II.4** Permafrost, Calamitas, Draedon (1227), Godseeker Knights, Dragon Cult | 4, 5, 2, 8, 9 |
| **Part II.5** Draedon's agenda, 1803, the Plaguebringer break, Codebreaker topics 1–7 | 4, 6, 9 |
| **Part II.6** Azafure, Ilmeris, the Sunken Sea, the Sulphurous Sea, Silva, the Abyss, Anahita, Vernal Pass, the Jungle plague, the Astral Infection, the Dungeon portal | 3, 5, 6, 8 |
| **Part II.7** Slime God, Queen Bee, Lihzahrds and Golem, Empress, Ravager, Providence, Profaned Guardians, Dragonfolly, Old Duke, Skeletron Prime | 2, 4, 6, 8 |
| **Part II.8** Devourer of Gods, Storm Weaver, Signus, Braelor and Statis, Dragon Cult | 8 |
| **Part II.9** Yharon's defeat, Exo Mechs, Calamitas, Cynosure, the open end | 9 |
| **Part III** Every Lore item (Awakening → Cynosure) | Listed per scene under "Lore" |
| **Part IV** Exhumed memories (Cinders of Lament, Rancor, Gruesome Eminence, Metastasis) | 5, 8 |
| **Part IV** Wulfrum, Ilmeris, Underworld / Oathblades, Draedon's Arsenal, Profaned relics | 1, 5, 3, 4, 8 |
| **Part IV** Legendary items (archived) | 10 (archive note only) |
| **Part V** Draedon's five Logs | Underworld 3 · Ice 4 · Sunken Sea 5 · Jungle 6 · Space 8 |
| **Part VI** NPC dialogue clues | 2–10 |
| **Part VII** Bridges (Moon creature, Corruption/Crimson, Wall, mechs, cults, Hallow, exclusions) | 1, 3, 4, 7, 10 |
| **Part VIII** Uncertainties | 10 (and in-scene doubts) |
| **Part IX** Data fields and spoiler gates | Build-time metadata; spoiler gates = script boundaries |
| **X.1** Pillars | 7 |
| **X.2** Great Sand Shark | 5 |
| **X.3** Acid Rain creatures | 5 (Tier 1–2), 8 (Tier 3) |
| **X.4** Primordial Wyrm | 8 |
| **X.5–X.6** Town NPCs, likes and dislikes, biome map | 2, 3, 4, 6, 10 (town interludes) |
| **X.7** Sea King, Bandit, Shady Salesman, expanded NPC lines | 1, 4, 5, 6, 7, 8, 9, 10 |
| **X.8** Seasonal and invasion bosses, Santa | 4, 6 |
| **X.9** Events | spread across 1–8 |
| **X.10** Alternate worlds | 10 (side door) |
| **X.11** Excluded content, town pets | 10 (pets as site companions throughout) |
| **X.12** Flags | 10 (and labelled in scenes) |

---

## Scene format used in every script

```
### 1.3 · Scene title
Scroll ≈ share of the script · Music · Palette
CAMERA   what the frame does as you scroll
SCREEN   what is visible
LINES    the subtitles, tagged by voice
MOMENT   the one-time effect, if any
TOY      the optional glowing interaction, if any
LORE     what this scene covers in the Detailed Reference
```

Lines marked **(bridge)** are this project's own connections between the two games' lore; the site can show that label in an optional "canon" toggle in a settings menu, never in the main view.
