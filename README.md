# Hollywood Gin

A score sheet for two-player Hollywood Gin, built for an iPhone home screen.

**Play it:** https://randalburns.github.io/hollywood.scoring/

<img src="public/icon-512.png" alt="Hollywood Gin app icon" width="160">

## Using it

1. Open the link in Safari on your iPhone, tap Share, then **Add to Home Screen**.
2. Tap **New Game** and enter the two players' names.
3. After each hand, tap **Add Hand**, pick the winner and enter the points.
4. Tap any score on the board to correct or delete that hand.

Games are saved on the device as you play, so you can leave and resume from the home screen. Nothing is sent anywhere, and clearing Safari's website data removes saved games.

## Scoring rules

Hollywood Gin scores three games at once. The app calls them 1st, 2nd and 3rd Street.

- **Getting onto the streets.** A player's first winning hand counts on 1st Street only. Their second counts on 1st and 2nd. Every hand after that counts on all three.
- **Closing a street.** A street closes when either player reaches 100 on it. Later hands count only on the streets still open.
- **Closed streets are skipped.** If the street a player would join next has already closed, they join the next open one instead. After a shutout on 1st Street, the loser's first win counts on 2nd Street.
- **End of the match.** The match ends when all three streets have closed.

### Settlement

When the match ends, each street is settled and the three are added up.

| Item | Points |
|---|---|
| Game score | Each player's total on the street |
| Boxes | 25 for each hand won on the street |
| Game bonus | 100 to the street's winner |

A **skunk** is a street the loser never scored on. Everything on a skunked street is doubled: game score, boxes and game bonus.

The player with the higher grand total wins by the difference.

## Development

The deploy workflow builds with Node 22; use that or newer locally.

```sh
npm install
npm run dev      # local dev server
npm run lint
npm run build    # production build in dist/
```

The app is React with Vite and has no backend.

| File | What it holds |
|---|---|
| [src/scoring.js](src/scoring.js) | All the rules: which streets a hand counts on, and the settlement |
| [src/storage.js](src/storage.js) | Saving and loading games in `localStorage` |
| [src/App.jsx](src/App.jsx) | Screen switching and the open game's hand list |
| [src/components/](src/components/) | Home, setup, score board, hand entry sheet, settlement |

Scores are never stored as the source of truth. Each game keeps its list of hands, and the board is recalculated from that list whenever it changes, so a rule change applies to saved games the next time they are opened.

## Deployment

Every push to `main` builds the app and publishes it to GitHub Pages through [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
