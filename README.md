# Anar Tosayev — Personal Portfolio

[Visit the live site](https://thesentro.github.io)

This is my personal portfolio. I’m a first-year Computer Science student at ADA University in Baku, Azerbaijan. The site shares my journey from Scratch to competitive programming, my studies and music, and the projects I built with Team 67.

I built this portfolio with plain HTML, CSS, and JavaScript, so it has no framework, package dependencies, or build step.

## What is included

### Home

- A concise introduction and profile portrait
- Links to the About and Projects pages
- A canvas-based, side-scrolling “My Journey” game
- Milestones from FRİTL and ADA University through the RFO, ICPC, and Gara Garayev Music School
- Keyboard and touch controls
- Interactive milestone cards with accessible text descriptions
- Photo galleries for selected FRİTL, ADA University, and RFO milestones

### About

- My story from Scratch and Python/C++ to FRİTL and ADA University
- My SAT, IELTS, AP Calculus, and State Examination Center results
- My RFO medals, ICPC Semi-Finals qualification, APIO 2026 participation, and Codeforces profile
- A clickable journey timeline that follows my story as you scroll
- My programming skills, university studies, and guitar and music studies
- Direct links to my GitHub and LinkedIn profiles

### Projects

These are the projects I completed for the Principles of Information Systems course with Team 67:

- **AND, OR, NOT, and XOR Logic Gates** — I created the NOT gate, Nijat Shaliyev built the AND gate, Mirrahim Mirvalishli created the OR gate, and Jabrayil Namazli built the XOR gate. We used Tinkercad to design and test our circuits.
- **Hour of AI** — We held an interactive lesson at a rural school in Mashtaga, Azerbaijan, and gave the students stickers and certificates.
- **LEGO MINDSTORMS EV3 Robotics** — We programmed a robot to follow simple and complex paths while resolving technical issues during testing.

My teammates are Nijat Shaliyev, Mirrahim Mirvalishli, and Jabrayil Namazli.
Each project image and "Watch project video" link opens our YouTube presentation.

## Technologies

- Semantic HTML5
- Modern CSS, including responsive layouts, custom properties, and reduced-motion support
- Vanilla JavaScript
- HTML Canvas for the pixel-art journey
- Local SVG and PNG/JPG image assets
- Google Fonts for the About page typography

## Project structure

```text
.
├── index.html              # Home page and playable journey
├── about.html              # Background and technical skills
├── projects.html           # Team 67 project showcase
├── css/
│   └── style.css           # Shared site styles
├── js/
│   ├── main.js             # Shared navigation and footer year
│   ├── journey.js          # Home page canvas game
│   └── about.js            # About page journey navigation
└── assets/
    └── images/             # Portrait, campus, player, project, and favicon assets
```

## Playing the journey

On the home page, move through the 2D canvas using:

- **Move:** Left/Right arrows or `A`/`D`
- **Jump:** Space or Up arrow
- **Open a milestone:** `E` near a flag
- **Close a milestone:** `E`, `Esc`, or the close button

Touch controls are displayed when the game is used on a touchscreen device.

## Run locally

Open `index.html` directly in a browser. For a local server, run:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

No dependency installation or build command is required.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site (normally `main`) and the `/ (root)` folder.
5. Save and open the Pages URL displayed by GitHub.

The pages and assets use relative paths, so the site can run from a repository subdirectory as well as from a user or organization Pages domain.

## Customization

- Update page content in `index.html`, `about.html`, and `projects.html`.
- Change shared styles in `css/style.css`.
- Update shared navigation and the footer year in `js/main.js`.
- Update the home canvas game in `js/journey.js`.
- Update the About page journey timeline in `js/about.js`.
- Replace or add images in `assets/images/`.
