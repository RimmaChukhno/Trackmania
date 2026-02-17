# SESSION.md — Journal de session

## 2026-02-17
- **Objectif** : MVP Trackmania en 1 jour (navigateur, three.js).
- **Décisions MVP** :
  - Vite + TypeScript + three.js
  - Pas de backend (records en localStorage)
  - Physique arcade “custom” avec pas fixe (1/120s)
- **Livrables** : `AGENT.md`, `SESSION.md`, `prompts/`, README, structure propre, HUD + timer + checkpoints + collisions.

### Itération “jouabilité / look Trackmania”
- Remplacement piste anneau → **piste longue** (route + terrain + pneus).
- HUD repositionné en **panneaux latéraux** (style référence).
- Ajout d’un **countdown 3-2-1-GO** avant le départ.
- Ajout **ligne de départ** + **ligne d’arrivée** + portiques checkpoints.

