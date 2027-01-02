# Emberfall asset credits

Everything here is CC0 (public domain) or our own work, except what this box names:
- the two typefaces, SIL Open Font License 1.1 (see Interface).
- three.js, MIT (see Code).

Poly Haven assets: each page is `https://polyhaven.com/a/` followed by the name given here; licence CC0 (https://polyhaven.com/license).
A shorter page for players is `credits.html`; change both together.

## Code
- three.js 0.188, by the three.js authors, MIT licence: https://github.com/mrdoob/three.js. It is loaded from a public address (jsDelivr), not kept in this
  repository. With it come its own extras for models, glow and shading, and meshoptimizer's decoder and simplifier by Arseny Kapoulkine (MIT,
  https://github.com/zeux/meshoptimizer).

## Ground, sky and rock
- Ground (assets/terrain_*.jpg): Poly Haven leafy_grass, aerial_grass_rock, withered_grass, aerial_sand, mud_cracked_dry_03, red_sand, forest_ground_04, snow_02,
  aerial_rocks_02, coast_sand_01, brown_mud, dirt. The sharper set for High and Ultra (assets/terrain_hd_albedo.webp, terrain_hd_nh.jpg) is made from the same
  twelve scans at 2K, with their height maps, by tools/build_terrain_hd.py. The sand
  and snow layers in both sets are our own, made from noise by tools/build_ground_layers.py (they replaced aerial_sand and snow_02).
- Sky (assets/sky.hdr): Poly Haven kloofendal_48d_partly_cloudy_puresky.
- Mountains, ridges, outcrops and sea cliffs are shaped by the game's own code (js/rockforms.js) and shaded with Poly Haven cliff_side (assets/rock_strata_*) and
  rock_face_03 (assets/rock_crag_*), resized to 1024 px.
- Unexplored tiles (js/fogtiles.js): metal, engravings and the Emberfall emblem are drawn by the game's own code.
- Sea foam and light pattern (assets/sea_foam.webp): made by our own code from maths only (tools/build_sea_foam.py). Waves, coral, kelp and drift ice are built by
  js/waves.js and js/shore.js.

## Trees and plants
- assets/leaves.webp: leaf, bough, frond, bark and blossom pictures painted by tools/paint_leaves.py (our own work, no photos or scans).
- js/trees3d.js: all tree, palm, bush and fern models are grown in code (our own work).

## People
- People in assets/units (archers, builder, clubband, missionary, musketeers, riflemen, scout, settler, slinger, spearmen, swordsmen), with their portraits and faces, and
  assets/portrait_villager.png (no longer used): built with MPFB, the MakeHuman plugin for Blender (https://extensions.blender.org/add-ons/mpfb/). Humans made with
  MakeHuman are CC0. The add-on itself (GPL) is a tool and is not shipped with the game. Clothing, helmets, hair, weapons, animations and portraits are made for
  Emberfall by tools/blender/figures.py and units.py.
- Detail maps of units and vehicles (assets/units/tex/grime_*, nor_*): Poly Haven blue_metal_plate, brown_planks_03 and hessian_230 (the cloth), without colour and
  resized to 512 px. The hair maps are streaks drawn by our own code.

## Horse and deer (assets/units/horse.glb, deer.glb, tex/horse_mask.webp, tex/deer_mask.webp)
- Arabian Horse, Grab3D, CC0: https://grab3d.com/models/animals/arabian-horse/
- Red Deer Stag, Grab3D, CC0: https://grab3d.com/models/animals/red-deer-stag/
- **AI-assisted:** both source models began as AI drafts that their makers corrected in Blender. Stores such as Steam ask for this to be declared.
- Our own work on them (tools/blender/animals.py): mane and tail reshaped, lighter meshes, new UVs, pictures and coat colours, new skeletons, every clip
  (idle, graze, walk, run, hit, death and the horse's rearing), the hind, and the saddle, blanket, bridle and straps.

## Machines, boats and harbour pieces
- assets/vehicles (tank, fighter, howitzer, catapult, chariot, four boats): our own models (tools/blender/vehicles.py), with the detail maps named above.
- assets/props: Poly Haven models dutch_ship_medium (ship_medium), dutch_ship_large_01 (ship_large), cannon_01 (cannon), modular_wooden_pier (pier) and wooden_crate_01
  (crate), made lighter by tools/blender/props.py.

## Towns, wonders, mines and roads
- Town houses, landmarks, the world wonders, walls, harbours and town props (assets/town/*.bin): our own designs, built by our own code (tools/blender/town_*.py). No
  outside models.
- Town surfaces (assets/town/atlas*.webp, ground_*.webp): painted and rendered by tools/blender/town_atlas.py, with surface grain from four Poly Haven textures: Worn
  Plaster Wall, Clay Plaster, Weathered Planks, Concrete Wall 008.
- Mines, quarries, wells and resources (assets/works): our own models (tools/blender/works_models.py). Their surfaces (atlas*.webp, tools/build_works_atlas.py) start from
  Poly Haven rock_face_03, rock_boulder_dry, cliff_side, quarry_wall, rock_wall_10, gravel_floor, leafy_grass and bark_brown_02; the ores are painted by our own code.
- Road, rail and bridge surfaces (assets/roads): Poly Haven cobblestone_floor_001, asphalt_02, gravel_floor, weathered_planks, medieval_blocks_02, resized to 512 px.
  Bridges, tunnel mouths and railways are built by the game's own code (js/roads.js).
- Dirt road (assets/road_albedo.jpg, road_normal.jpg): a smaller copy of the dirt layer of the ground pictures above (Poly Haven dirt).
- Swordsman (assets/units/swordsmen.glb, tex/swordsmen_mask*.webp): body and faces made with MPFB (MakeHuman, CC0). Skin picture "middleage_caucasian_male" and
  eyebrows "eyebrow009" from the MakeHuman system assets, CC0: https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html. Clothing, mail,
  helmets, beards, hair, sword, shield, all other textures and all animations are made for Emberfall by tools/blender/soldier*.py, written with AI assistance.

## Sound

Music: original to Emberfall, composed for the game and rendered from recorded instruments in two CC0 libraries by Versilian Studios
(Sam Gossner, Simon Dalzell, Elan Hickler and contributors): VSCO 2 Community Edition (github.com/sgossner/VSCO-2-CE) and the
Versilian Community Sample Library (github.com/sgossner/VCSL). Scores and renderer: tools/sound/.

Effects and places are edited from these recordings. Everything is CC0 1.0 (public domain).

The jungle (assets/audio/ambience/jungle.mp3) is made by tools/sound/jungle.py from three recordings listed below: Park ambiences, the two cricket recordings and
the pond frog.

From OpenGameArt (CC0):
- 10 Book Page Flips, by StarNinjas: https://opengameart.org/content/10-book-page-flips
- 10 Impact/Shield Blocks, by StarNinjas: https://opengameart.org/content/10-impactshield-blocks
- 100 CC0 metal and wood SFX, by rubberduck: https://opengameart.org/content/100-cc0-metal-and-wood-sfx
- 30 CC0 SFX loops, by rubberduck: https://opengameart.org/content/30-cc0-sfx-loops
- 40 CC0 water / splash / slime SFX, by rubberduck: https://opengameart.org/content/40-cc0-water-splash-slime-sfx
- 68 Workshop Sounds, by bart: https://opengameart.org/content/68-workshop-sounds
- 80 CC0 RPG SFX, by rubberduck: https://opengameart.org/content/80-cc0-rpg-sfx
- Baby Animals - Sounds Pack, by Technopeasant: https://opengameart.org/content/baby-animals-sounds-pack
- Battle at sea, by Thimras: https://opengameart.org/content/battle-at-sea
- Beach Ocean Waves, by qubodup: https://opengameart.org/content/beach-ocean-waves
- Blacksmith's Hammer, by VishwaJai: https://opengameart.org/content/blacksmiths-hammer
- Chunky Explosion, by Joth: https://opengameart.org/content/chunky-explosion
- Crowd Shouting/Speaking Ambience, by StarNinjas: https://opengameart.org/content/crowd-shoutingspeaking-ambience
- Death sounds, by Exewin: https://opengameart.org/content/death-sounds-0
- Different steps on wood, stone, leaves, gravel and mud, by TinyWorlds: https://opengameart.org/content/different-steps-on-wood-stone-leaves-gravel-and-mud
- Explosions, by EZduzziteh: https://opengameart.org/content/explosions-4
- Fantasy Sound Effects (Tinysized SFX), by Vehicle: https://opengameart.org/content/fantasy-sound-effects-tinysized-sfx
- Fantasy Weapons and Apparel SFX Library, by Vehicle: https://opengameart.org/content/fantasy-weapons-and-apparel-sfx-library
- Gunshots, by kurt: https://opengameart.org/content/gunshots
- Hammer on Anvil, by themightyglider: https://opengameart.org/content/hammer-on-anvil
- Horse Trotting, by EZduzziteh: https://opengameart.org/content/horse-trotting
- Medieval sound effects - Weapon impacts, by MedicineStorm: https://opengameart.org/content/medieval-sound-effects-weapon-impacts
- Medieval sound effects - Weapon Textures, by MedicineStorm: https://opengameart.org/content/medieval-sound-effects-weapon-textures
- Park ambiences, by Thimras: https://opengameart.org/content/park-ambiences
- Sheep Baa, by AntumDeluge: https://opengameart.org/content/sheep-baa
- Solo Seagull Sound Effects, by Rango Mango: https://opengameart.org/content/solo-seagull-sound-effects
- Sound effects Pack 2, by phoenix1291: https://opengameart.org/content/sound-effects-pack-2
- Steam release sounds, by bart: https://opengameart.org/content/steam-release-sounds
- Steam whistle, by bart: https://opengameart.org/content/steam-whistle
- Steamboat Engine Sound, by Spring Spring: https://opengameart.org/content/steamboat-engine-sound
- Swamp Environment Audio, by LokiF: https://opengameart.org/content/swamp-environment-audio
- Tiny Naval Battle Sounds Set, by qubodup: https://opengameart.org/content/tiny-naval-battle-sounds-set
- tree chop fall thud, by kheetor: https://opengameart.org/content/tree-chop-fall-thud
- Zombie / Skeleton / Monster Voice Effects, by ArcadeParty: https://opengameart.org/content/zombie-skeleton-monster-voice-effects
- The Free Firearm Sound Library, by Ben Jaszczak, Brian Nelson, Kevin Heras and Matthew Nanney: https://opengameart.org/content/the-free-firearm-sound-library

From Freesound, through the ESC-50 collection (github.com/karolpiczak/ESC-50), each CC0 by that collection's own list (the
collection as a whole is offered under CC BY-NC 3.0, which is for non-commercial use):
- crow.wav, by nigelcoop: http://www.freesound.org/people/nigelcoop/sounds/75162/ (CC0)
- WoodSaw2.wav, by Pingel: http://www.freesound.org/people/Pingel/sounds/9887/ (CC0)
- Shanghai Nanjing Road 20100606_02.mp3, by Unice.ys: http://www.freesound.org/people/Unice.ys/sounds/100648/ (CC0)
- Dock,Wood,Creak,Water,Laping.wav, by Filipe Chagas: http://www.freesound.org/people/Filipe%20Chagas/sounds/91912/ (CC0)
- winter wind 01a.aiff, by klangfabrik: http://www.freesound.org/people/klangfabrik/sounds/117504/ (CC0)
- rooster cock-a-doodle-doo, by videog: http://www.freesound.org/people/videog/sounds/149189/ (CC0)
- Cow mooing in south of France (Limousin), by felix.blume: http://www.freesound.org/people/felix.blume/sounds/163727/ (CC0)
- VHCL_S_Airplane_Prop_001.wav, by conleec: http://www.freesound.org/people/conleec/sounds/193767/ (CC0)
- Wood saw.wav, by Ohrwurm: http://www.freesound.org/people/Ohrwurm/sounds/96606/ (CC0)
- Church Bells.wav, by sarson: http://www.freesound.org/people/sarson/sounds/150364/ (CC0)
- Fire.wav, by Adam_N: http://www.freesound.org/people/Adam_N/sounds/164661/ (CC0)
- 120213_01 car horn (3).wav, by toiletrolltube: http://www.freesound.org/people/toiletrolltube/sounds/175846/ (CC0)
- crow 1, by pepv: http://www.freesound.org/people/pepv/sounds/188287/ (CC0)
- descendo_reboucas_dia_sol_130606_01.WAV, by sonoplastico: http://www.freesound.org/people/sonoplastico/sounds/191015/ (CC0)
- chicken_chatter.aif, by jsbarrett: http://www.freesound.org/people/jsbarrett/sounds/200330/ (CC0)
- Soft, Chilled Crickets Field Recording, by rayjensen: http://www.freesound.org/people/rayjensen/sounds/202749/ (CC0)
- car horn 2 - 26.3.11.wav, by toiletrolltube: http://www.freesound.org/people/toiletrolltube/sounds/179865/ (CC0)
- file0306_pond_frog_bird_3.wav, by maphill: http://www.freesound.org/people/maphill/sounds/187201/ (CC0)
- Burning Fire, by Vurca: http://www.freesound.org/people/Vurca/sounds/189212/ (CC0)
- Creaking pier, by morosopher: http://www.freesound.org/people/morosopher/sounds/191497/ (CC0)
- Distressed Mother Cow and Calves.wav, by lolamadeus: http://www.freesound.org/people/lolamadeus/sounds/194899/ (CC0)
- Train moving slowly (recorded between two cars), by avakas: http://www.freesound.org/people/avakas/sounds/197121/ (CC0)
- crickets.wav, by Sclolex: http://www.freesound.org/people/Sclolex/sounds/210540/ (CC0)
- Church Clock Strikes 12.wav, by JarredGibb: http://www.freesound.org/people/JarredGibb/sounds/219044/ (CC0)
- Rooster - Crow 2 - 96kHz.wav, by JarredGibb: http://www.freesound.org/people/JarredGibb/sounds/233160/ (CC0)
- Diesel-drive2.wav, by fastson: http://www.freesound.org/people/fastson/sounds/243773/ (CC0)

## Interface (batch 4)
- Painted scenes, symbols, frames and icons: made for Emberfall. Scenes and symbols are our own Blender scenes painted over in code (tools/art), built from the game's own models, MakeHuman figures (MPFB, CC0) and CC0 skies and props from Poly Haven (polyhaven.com): skies Kloppenheim 06, The Sky Is On Fire, Belfast Sunset, Evening Road 01, Industrial Sunset and Qwantani Dusk 2; props such as Marble Bust 01, Ship Pinnace, Horse Head, Bull Head, Lion Head, Gothic Statue, Treasure Chest, Cannon 01 and the tools and instruments on the discovery cards.
- Type: Vollkorn by Friedrich Althausen and Cinzel by Natanael Gama, both under the SIL Open Font License 1.1 (licences in assets/ui/fonts).

## Spearmen and archers
- assets/units/spearmen.glb, archers.glb, their masks, portraits and faces, and the swordsmen's portrait and face: bodies and faces made with MPFB (MakeHuman, CC0). Skin picture "middleage_caucasian_male" and eyebrows "eyebrow006" and "eyebrow010" from the MakeHuman system assets (CC0): https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html. Clothing, armour, weapons, hair, all other textures and all animations are made for Emberfall by tools/blender/soldier*.py, written with AI assistance.

## Diplomacy
- Leader portraits (assets/leaders): made for Emberfall, five invented people. Our own Blender scenes painted over in code (tools/diplomacy/leaders), on the MakeHuman base figure (MPFB, CC0). No other outside material.
