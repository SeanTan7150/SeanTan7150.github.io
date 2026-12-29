# Game sprites

The game's own art, used by the story pages. Terraria sprites © Re-Logic (from terraria.wiki.gg). Calamity Mod sprites © the Calamity Mod team (from calamitymod.wiki.gg). Open `review.html` to see them all.

- `npcs/` town NPCs; `npcs/captive/` their tied-up or webbed poses before rescue
- `bosses/` one folder per boss, numbered in story order, with its minions (12 is the Wall of Flesh: eye, mouth, the Hungry, leeches)
- `events/` the Goblin Army and the Blood Moon
- `mobs/` everyday monsters, by where they live (`underworld/` and `hallow/` were added for SCRIPT-3)
- `items/` weapons, tools, potions and small objects (sword, bow, arrows, boomerang, spear, pickaxe, fishing pole, potions, bomb, bones, campfire, Shadow Orb, Crimson Heart)
- `Player.png` the hero (yours), drawn at 3x

## Adding a sprite

1. Save the PNG into the right folder, keeping the wiki's file name.
2. Run `node sprites/_tools/png2spr.js sprites <out.js>`. It finds whether the art is drawn at 2x or 3x and shrinks it back to 1x and cuts one piece out of multi-variation sheets.
3. The output replaces the `NIMG` table in `index.html` (the shared engine). The other pages pick it up when they are rebuilt.

Files with a solid black background have the black around the edges cleared. The art faces left, worm heads point up, and the Eye of Cthulhu's pupil points down; the drawing code turns and mirrors them.
