# Trackmania (MVP) — three.js “vibe coding”

## But
Reproduire un mini Trackmania jouable dans le navigateur : voiture arcade, piste en boucle, checkpoints, timer, HUD, restart.

## Prérequis
- Node.js (testé avec Node 24)

## Lancer le projet (frontend)
```bash
cd trackmania/frontend
npm install
npm run dev
```

Ouvre ensuite l’URL affichée par Vite.

## Contrôles
- Accélérer : `Z` ou `↑`
- Freiner : `S` ou `↓`
- Gauche : `Q` ou `←`
- Droite : `D` ou `→`
- Restart : `R`

## Règles de jeu (MVP)
- Passe la zone de départ pour démarrer le timer.
- Valide tous les checkpoints dans l’ordre.
- Reviens au départ pour terminer le tour.

## Fichiers importants
- `AGENT.md` : contraintes, règles, stratégie
- `SESSION.md` : journal des décisions
- `prompts/` : historique des prompts

## Roadmap (phase 2)
- Drift plus fun + boost pads
- Checkpoints visuels + mini-map
- Replays
- Leaderboard (API + DB)

