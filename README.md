# To-Do List

Live demo: https://shaban-bargal.github.io/To-Do-List-App/

A small React task app: add a task, edit it, delete it, and mark it done. Filters for all, active and completed.

## Stack

- React (Create React App)
- React hooks for state
- localStorage so tasks survive a refresh

## Run locally

```bash
npm install
npm start
```

## Author

Shaban Bargal - https://github.com/Shaban-Bargal

## Source code

The `src/` folder is the original Create React App source. It was recovered from the
source maps (`static/js/main.*.js.map`, `static/js/453.*.chunk.js.map` and
`static/css/main.*.css.map`) that shipped with the deployed build, so the files are the
originals at their original paths, not a rewrite.

The build at the repo root is the deployed output and is left as it is. To rebuild from
source:

```bash
npm install
npm run build
```

Notes:
- `package.json` lists the dependency versions matched against the code inside the
  original bundle (React 19.0.0, MUI 7.1.0, react-router-dom 7.6.0, uuid 11.1.1,
  web-vitals 2.1.4). A few `overrides` pin transitive packages so the rebuilt bundle
  matches the shipped one.
- `public/index.html` is reconstructed from the built `index.html` (same title, icons,
  manifest and root div, with `%PUBLIC_URL%` placeholders restored). The original file
  was not in the repo.
- The font is at `public/Fonts/BreeSerif-Regular.ttf`, which `src/App.css` references.
