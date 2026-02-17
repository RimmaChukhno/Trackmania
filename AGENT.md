# AGENT.md — Trackmania (three.js) “vibe coding” en 1 jour

## Description
Reproduire un mini-jeu type Trackmania jouable dans le navigateur : conduite arcade, piste en boucle, checkpoints, timer, HUD, restart.

## Contraintes
- **three.js obligatoire**
- Doit tourner dans un navigateur (WebGL)
- Architecture modulaire (`scene/`, `game/`, `ui/`, `utils/`)
- DeltaTime correctement géré, physique stable (**pas fixe** recommandé)
- Tous les prompts et décisions doivent être sauvegardés (`prompts/` + `SESSION.md`)
- Git : commits fréquents, messages clairs
- **Aucun fichier personnel** (PDF/photos/raccourcis) ne doit être versionné

## Stack choisi (MVP)
- Frontend : **Vite + TypeScript + three.js**
- UI : HTML/CSS overlay (HUD)
- Records : **localStorage** (pas de backend au MVP)

## Règles de code
- Pas de logique métier dans `src/main.ts` (bootstrap uniquement)
- Une responsabilité par module
- Réduire les allocations dans la boucle de jeu
- Paramètres de gameplay centralisés et faciles à ajuster
- Fonctions pures pour math/collisions quand possible

## Stratégie de travail
1) MVP jouable (voiture cube + piste + collisions + timer)
2) Stabilisation (deltaTime, pas fixe, reset)
3) Polissage (HUD, checkpoints, perf)
4) Extensions (drift/boost/replay/leaderboard)

## Definition of Done (MVP)
- Avancer + tourner
- Caméra “chase”
- Piste + collisions
- Checkpoints + start/finish
- Timer + meilleur temps
- Restart
- Lancement `npm run dev`

