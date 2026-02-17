# Prompts — 2026-02-17 — Look & départ (stage 3)

## Prompt (utilisateur)
« Fais que ça ressemble à la référence : long track, menu temps sur le côté, et avant le start : ligne de départ + compte à rebours 3 2 1 + start. »

## Implémentation
- Piste remplacée par une **route longue** (terrain vert + route sombre + ligne centrale jaune).
- Ajout d’une **ligne de départ** (z=0) et d’une **ligne d’arrivée** (z=length).
- Ajout de **pneus** sur les côtés (InstancedMesh) + portiques de checkpoints.
- Refonte HUD en **panneaux** (gauche vitesse/altitude, centre temps, droite checkpoints, bas droite contrôles).
- Ajout d’un **countdown** au centre `3 → 2 → 1 → GO`, puis démarrage du timer.

