# JSON-Driven Personal Portfolio Website

**Author:** Jade Valiant A. Balansag (Section BREM1)
**Course:** IT 110 Final Project

## Description
A personal portfolio website that shows my profile, skills, education, projects and contact links.
All of the content is stored in `data/portfolio.json`. JavaScript loads that file with `fetch()` and builds the page with the DOM, so the HTML only contains the page structure.

## Links
- Repository: https://github.com/YOUR-USERNAME/balansag-jade-portfolio  <!-- replace after creating the repo -->
- Live site: https://YOUR-USERNAME.github.io/balansag-jade-portfolio/  <!-- replace after enabling GitHub Pages -->

## Technologies
- HTML5 (semantic elements)
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript (fetch, async/await, DOM manipulation)
- JSON
- GitHub Pages

## Features
- Content loaded from `data/portfolio.json` with `fetch()` and `response.json()`
- Loading message, and a visible error message with a "Try again" button
- Skills, projects, education and social links are rendered from arrays
- Dark / light mode (remembered with localStorage)
- Mobile menu
- Project filter (the filter buttons are made from the technologies in the JSON)
- Highlight of the current section in the navigation
- Back-to-top button
- Copy-email button
- Responsive layout for desktop, tablet and mobile, with visible keyboard focus styles

## Folder structure
```
Balansag_Jade_BREM1/
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/
```

## Running it locally
`fetch()` does not work when the page is opened with `file://`. Use a local server:
- VS Code: right-click `index.html` and choose **Open with Live Server**, or
- Terminal: run `python -m http.server` in this folder and open http://localhost:8000

## Adding content
Edit `data/portfolio.json` only. A new object in `projects`, `skills`, `socialLinks` or `education` appears after a refresh, with no change to the HTML or JavaScript.

## Screenshots
Add the desktop and mobile screenshots of the deployed site in a `screenshots/` folder and list them here.
