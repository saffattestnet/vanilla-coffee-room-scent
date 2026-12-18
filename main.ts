// Luxury Vanilla Coffee Room Scent Recipe: writes the entry text.
// The gate allows 1 to 800 UTF-8 characters in /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const entry = `Velvet Vanilla Espresso - simmer-pot room scent

You need: 750 ml water; 3 tbsp (27 g) coffee beans, cracked not ground; 1 vanilla pod, split and scraped (or 2 tsp vanilla sugar); 1 tsp cocoa; 1 tsp dark brown sugar; 2 cracked cardamom pods; 1 strip orange peel (5 cm, no pith); 1 cinnamon stick (3 cm); pinch of salt.

1. Put all in a saucepan; stir once.
2. Bring just to a boil, then simmer gently, lid ajar, 25 minutes, topping up with 100 ml hot water if it drops by a third. Never leave unattended.
3. Rest 5 minutes, then set the warm pan in the room, or keep on lowest heat up to 1 hour. Strain and chill to re-simmer once next day.

Scent: plush vanilla cream over dark espresso, warmed by cocoa, cardamom and orange - a hotel lounge, neither bitter nor sweet. Room only; never on skin.
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, 'utf8');
