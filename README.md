# Sinta and the Last Twin Otter over the Banda Sea

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/oxrhein/best-flight-game-20261219-1200/rank.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/oxrhein/best-flight-game-20261219-1200/reward.svg)](https://make.fun/c/best-flight-game-20261219-1200)

Cyclone Laras makes landfall at dawn. Pilot **Sinta Rahmadani** has one
night, one battered Twin Otter named **Kancil**, and twelve island
villages across the Banda Sea that still need insulin, a midwife, blood
bags, a bride, a lighthouse lamp and one very nervous surgeon.

**12 sorties · 24 stages · 4 monsoon fronts · 18 hangar refits · 24 feats**

Each sortie is two stages: thread the gold approach rings through
gusting crosswinds, storm cells and frigate birds, then turn final and
land slow and gentle on a coral strip — gear down, flaps out, PAPI
lights green, goats permitting. Fuel, hull, icing, stall speed and the
dawn clock all bite. Earn rupiah per delivery and spend it in the Banda
Neira hangar on 18 refits that each change a real flight number, from
re-pitched props and ferry tanks to float sponsons that let you ditch
once and climb away.

Chase and cockpit cameras, lit instruments (altitude, airspeed,
heading), compass tape, Banda Sea minimap with the cyclone creeping in,
WebAudio twin-prop engine, keyboard and mouse, fully offline.

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

- **A/D** or mouse — bank and turn · **↑/↓** — climb and descend
- **W/S** — throttle · **F** flaps · **G** gear · **B** brake
- **C** — chase / cockpit camera · **H** — hangar · **Enter** — fly

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with
the vendored make.fun library.
