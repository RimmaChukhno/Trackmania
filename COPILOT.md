# COPILOT.md — Conventions du projet

## Objectif
Maintenir un code clair, modulaire et stable sous contrainte “1 jour”.

## Conventions
- **TypeScript strict** (ne pas désactiver les règles du `tsconfig`).
- **Un module = une responsabilité**.
- Boucle de jeu : séparation claire **input → physics(step) → game rules → render**.
- Pas de variables globales implicites.
- Éviter les allocations dans la boucle (réutiliser vecteurs si besoin).

## Dossiers (frontend)
- `src/scene/` : setup three.js (renderer/camera/lights)
- `src/game/` : logique du jeu (engine, physique, track, collisions)
- `src/ui/` : HUD et styles
- `src/utils/` : helpers purs (clamp, formatTime, storage)

## Interdits
- “Code spaghetti” dans `main.ts`
- Coupler l’UI et la physique (l’UI lit un modèle, pas l’inverse)
- Mélanger les unités (ms vs s) sans conversion explicite

