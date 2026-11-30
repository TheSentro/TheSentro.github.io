# Anar Tosayev — Personal Portfolio

A lightweight personal portfolio for sharing Anar's background, interests, and selected projects. It is built with plain HTML, CSS, and JavaScript, with no framework or build step.

## Project structure

```text
.
├── index.html              # Home page
├── about.html              # Background and technical skills
├── projects.html           # Selected projects
├── css/
│   └── style.css           # Shared responsive styles
├── js/
│   └── main.js             # Mobile navigation, footer year, and 2D journey game
└── assets/
    └── images/             # Profile photo, project illustrations, and favicon
```

The homepage profile photo is `assets/images/profile.jpg`. Project `.jpg` files are local placeholder artwork generated from the accompanying SVG source files.

## Technologies

- Semantic HTML5
- CSS with responsive layouts and reduced-motion support
- Vanilla JavaScript for the mobile menu and homepage's keyboard/touch-controlled 2D journey game
- SVG illustrations and JPEG project placeholders

## View locally

Open `index.html` in a browser, or serve this folder with any static file server. No dependencies or build commands are required.

## Publish with GitHub Pages

1. Push the repository to GitHub. For a user site, name it `YOUR_USERNAME.github.io` and replace the placeholder GitHub repository link in the page footers.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch containing the site (usually `main`) and the `/ (root)` folder, then save.
4. Once deployment finishes, open the Pages URL shown in settings.

All pages and assets use relative paths, so the site can be hosted from the repository root.
