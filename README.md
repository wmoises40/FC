# Velvet Letters — romantic dark-mode website

A responsive, single-page romantic website with a restrained Apple-inspired visual style, soft rose accents, letter popups, picture placeholders, and subtle synthesized button sounds.

## Technologies
- **HTML5** — page structure and accessible content
- **CSS3** — responsive layout, dark theme, gradients, animations, and iPad/mobile breakpoints
- **Vanilla JavaScript** — letter modals, sound toggle, and Web Audio API sound effects
- **Google Fonts** — Playfair Display and DM Sans
- No framework, build step, backend, or package installation required.

## Project structure

```text
velvet-letters/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── assets/
    └── images/
        └── (put your photographs here)
```

## Run it
1. Download and unzip the project.
2. Open `index.html` in a browser.
3. For local development, you can also open the folder in VS Code and use the **Live Server** extension.

## Personalise it
- **Your photographs:** add image files to `assets/images/`, then replace the `.photo-one`, `.photo-two`, and `.photo-three` placeholder backgrounds in `css/styles.css` with `background-image: url('../assets/images/your-photo.jpg'); background-size: cover; background-position: center;`.
- **Your letters:** edit the `letters` object near the top of `js/script.js`.
- **Your words:** edit the hero and story copy directly in `index.html`.
- **Your colours:** change the CSS variables in `:root` at the top of `css/styles.css`.
- **Sound:** sounds are generated locally with the Web Audio API; no audio files are downloaded. The sound toggle lets visitors mute them.

## Responsive notes
The layout adapts for desktop, tablet/iPad, and phones. The tablet breakpoint is at 760px. Buttons and letter rows remain touch-friendly, and the navigation compresses on smaller screens.
