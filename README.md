# PrismBooth

**A browser-based photo booth for parties, pop-ups, and just-for-fun portraits.**

![PrismBooth studio interface](docs/prism-booth-preview.png)

## What it does

PrismBooth turns a webcam, virtual studio, or imported photos into a polished keepsake print.

- Capture 1, 3, or 4-frame sequences with a 0, 2, 3, 5, or 10-second shutter timer and an adjustable pause between shots
- Choose from 7 visual worlds and 8 analog-inspired film stocks
- Print in 4-cut strip, 2×2 sheet, 3-act reel, or hero instant layouts
- Pick from 18 photostrip templates, as a single 2×6 strip or a dual 4×6 print
- Personalize captions, text size, event titles, dates, print colors, and frame styles
- Add stickers and freehand doodles after capture
- Retake individual frames without starting the whole session over
- Export a full-resolution PNG or animated GIF of the strip filling in photo by photo
- Share directly on supported mobile browsers
- Run entirely in the browser with no account or server upload


## Capture flow

1. **Choose a source** — enable your webcam, launch the virtual studio, or import photos.
2. **Set the look** — pick a world, film emulsion, layout, and frame style.
3. **Take a sequence** — use **Take photos** or press `Space`.
4. **Visit the darkroom** — retake frames, add stickers, or draw directly on the print.
5. **Save or share** — download a PNG, create an animated GIF, or use the mobile share sheet.

## Studio controls

| Control | What it does |
| --- | --- |
| `Space` | Start or retake the configured capture sequence |
| `M` | Toggle mirrored viewfinder and selfie captures |
| `?` / Guide | Open the in-app studio guide |
| `G` | Toggle the rule-of-thirds grid |
| `F` | Cycle to the next film stock |
| `←` / `→` | Change the Classic frame style, or browse templates in the Full-Scale Proof |
| `Esc` | Close an open modal, or cancel a capture in progress |
| Zoom | Preview the print at full scale |

The **Shutter Timer** and **Pause between shots** selectors sit above the shutter button. The settings panel controls camera input, screen flash, mirrored capture, kiosk auto-download, and the two-minute privacy wipe.

## Visual worlds

| World | Direction |
| --- | --- |
| Bauhaus Studio | Geometric blue and orange hardware lab |
| Risograph Zine | Fluorescent indie print and halftone texture |
| Tokyo Purikura | Holographic pastel arcade style |
| Cyber CRT | Dark phosphor telemetry and scanlines |
| Noir Darkroom | Silver gelatin, black, and red |
| Matcha Press | Botanical editorial paper |
| Custom Studio | Four-part user-defined palette |

The interface itself stays neutral, light or dark, so the photos and strips carry the color. Each world sets the Virtual Studio backdrop along with recommended film, frame styles, and stickers. Custom Studio also applies your backdrop and accent colors to the page.

## Privacy

The booth is designed for local use:

- Photos stay in the browser and are not uploaded to a server
- Session settings are saved in `localStorage`
- Idle photos can be automatically wiped after two minutes
- The end-of-session control clears the in-memory photo state

Use HTTPS or `localhost` for webcam access, especially when sharing the app beyond a personal device.

## Project structure

```text
.
├── index.html       # App shell, controls, and modal markup
├── styles.css       # Responsive studio UI and visual worlds
├── assets/          # Logo and favicon
└── js/
    ├── app.js       # State, capture flow, UI, and exports
    ├── themes.js    # Worlds, film stocks, layouts, and frame styles
    ├── templates.js # Photostrip templates
    ├── renderer.js  # Canvas rendering, text fitting, and GIF frames
    ├── gif.js       # Dependency-free animated GIF encoder
    └── audio.js     # Synthesized shutter and interface sounds
```

Running the app needs no build step or package installation. The app uses plain HTML, CSS, and JavaScript.

## Customize

- Edit visual themes and defaults in `js/themes.js`
- Adjust print geometry and canvas output in `js/renderer.js`
- Change app behavior and UI state in `js/app.js`
- Update the studio styling in `styles.css`
- Edit the clean strip templates in `photostrip-templates/`, then rebuild the browser copy (needs Node.js):

  ```bash
  npx esbuild photostrip-templates/index.ts --bundle --format=iife --global-name=PhotostripLibrary --target=es2019 --outfile=js/photostrip-library.js "--banner:js=// GENERATED from photostrip-templates/ - do not edit. The rebuild command is in README.md."
  ```

The live print preview uses high-resolution canvas output, so exported prints remain crisp without sending image data anywhere.

## Browser support
PrismBooth works best in current desktop and mobile versions of Chrome, Edge, Firefox, and Safari.

- Camera access requires a secure context
- GIF encoding is performed locally and may take longer for large prints
- Native sharing availability depends on the browser and operating system
