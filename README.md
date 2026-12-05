# casateagames.co.uk

Website for Casa Tea Games: Say What Now?! and InSheepnia.

## Site guide: what's what

Plain HTML, CSS and JavaScript, hosted on Netlify. Netlify drops the `.html`,
so `say-what-now.html` is live at `/say-what-now`.

> **Don't rename or move the page files.** The address comes from the file
> name, and the QR code on the Say What Now?! box points to `/say-what-now`.

### Pages

| File | Address | What it is |
|---|---|---|
| `index.html` | `/` | Homepage: hero, both games, still brewing, about us, FAQ, mailing list |
| `games.html` | `/games` | Our Games: the shop front with both games, the bundle and delivery info (the "Shop" link in the menu) |
| `shop.html` | `/shop` | Buying page for Say What Now?! |
| `say-what-now.html` | `/say-what-now` | Say What Now?! rules, video, Chaos cards, house rules, FAQ (box QR code lands here) |
| `insheepnia.html` | `/insheepnia` | InSheepnia rules, video, card guide, house rules, FAQ |
| `play-insheepnia.html` | `/play-insheepnia` | Online version of InSheepnia |
| `privacy.html` | `/privacy` | Privacy policy |
| `404.html` | (any broken link) | "Page not found" page |

### Styles and scripts

| File | Used by | What it does |
|---|---|---|
| `style.css` | every page | Shared look: colours, fonts, menu, buttons, footer, Christmas banner |
| `script.js` | every page | Menu, contact form and other shared bits |
| `protect-images.js` | every page | Stops right-click saving and dragging of pictures |
| `home-games.css` / `home-games.js` | homepage | Homepage layout, phone version, Geek Fayre banner, Try a round, pick a card, sheep counter, scroll animations |
| `games.css` | Our Games page | Game cards, bundle, Geek Fayre banner |
| `saywhatnow.css` / `saywhatnow.js` | rules pages and shop | Rules page layout, jump bar (with the Video button), FAQ chat bubbles, videos |
| `insheepnia.css` | InSheepnia page | Night-sky theme on top of `saywhatnow.css` |
| `insheepnia-engine.js` | online game | Game logic for `play-insheepnia.html` |
| `house-rules.json` / `insheepnia-house-rules.json` | rules pages | House rules shown on each rules page |

### Assets

| Folder | What's in it |
|---|---|
| `assets/games` | Box pictures and the card-burst background |
| `assets/say-what-now` | Say What Now?! how-to-play video and its poster, card pictures |
| `assets/insheepnia` | InSheepnia how-to-play video and its poster, card pictures |
| `assets/share` | Link preview pictures (1200 × 630) for WhatsApp, Facebook etc. |
| `assets/team` | Matt & Abby cartoon |
| `assets/how-to-play`, `assets/chaos` | Say What Now?! picture guide and Chaos card guide |
| `assets/downloads` | Printable quick-reference PDFs |
| `assets/fonts`, `assets/vendor` | Fonts and third-party bits |

### Things to update by date

- **Christmas banner and "Order by" line** (`index.html`, `games.html`, `shop.html`):
  hides itself using `data-until="2026-12-12"`. Change the date and text each year.
- **Geek Fayre banner** (`index.html`, `games.html`): hides itself from
  `data-until="2026-12-21"`. Add the stand number where the `STAND:` note says.
- **InSheepnia and bundle Stripe links** (`games.html`): search for `STRIPE` and
  swap the "Out 19 December" placeholder for the real "Buy it now" link.
