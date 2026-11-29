# Anar Tosayev — Personal Portfolio

A lightweight personal portfolio for sharing Anar's background, interests, and selected projects. It is built with plain HTML, CSS, and JavaScript, with no framework or build step.

## Project structure

```text
.
├── index.html              # Home page
├── about.html              # Education, skills, and background
├── projects.html           # Selected projects
├── css/
│   └── style.css           # Shared responsive styles
├── js/
│   └── main.js             # Mobile navigation and current-year footer
└── assets/
    └── images/             # JPG placeholders, SVG source artwork, and favicon
```

The profile and project `.jpg` files are local placeholder artwork generated from the accompanying SVG source files, so the site works without external image files. Replace the `.jpg` files with your own photos when ready; the SVG source artwork can be kept or removed.

## Technologies

- Semantic HTML5
- CSS with responsive layouts and reduced-motion support
- Vanilla JavaScript for the mobile menu
- SVG source artwork and JPEG placeholder images

## View locally

Open `index.html` in a browser, or serve this folder with any static file server. No dependencies or build commands are required.

## Publish with GitHub Pages

1. Push the repository to GitHub. For a user site, name it `YOUR_USERNAME.github.io` and replace the placeholder GitHub repository link in the page footers.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch containing the site (usually `main`) and the `/ (root)` folder, then save.
4. Once deployment finishes, open the Pages URL shown in settings.

All pages and assets use relative paths, so the site can be hosted from the repository root.
