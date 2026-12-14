# Book Library

A React + Vite book catalogue built with JavaScript and React Router's HashRouter.

## Run locally

1. Install Node.js.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal.

## Routes

- `/#/` — welcome page
- `/#/books` — all four book cards
- `/#/books/BK02` — selected book details and ID
- `/#/books?genre=science` — selected genre label and all four cards
- `/#/books?genre=fiction` — selected genre label and all four cards

## GitHub Pages

1. Create a GitHub repository and upload the project source (do not upload `node_modules`).
2. In the project terminal, run `npm run build`.
3. Deploy the generated `dist` folder using GitHub Pages (for example, with the `gh-pages` package or a GitHub Actions Pages workflow).
4. Because this project uses `HashRouter`, the routes work as URL fragments on static hosting.
