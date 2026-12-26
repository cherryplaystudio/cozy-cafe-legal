# Cozy Café: Legal & Privacy Center

The official legal website of the game **Cozy Café** by **CherryPlay Studio**. Plain HTML, CSS and JavaScript: nothing to install, no server, no paid service, no custom domain.

Public address: https://cherryplaystudio.github.io/cozy-cafe-legal/

| File | Page |
|---|---|
| `index.html` | Home |
| `privacy-policy.html` | Privacy Policy |
| `terms-and-conditions.html` | Terms and Conditions |
| `childrens-privacy.html` | Children's Privacy |
| `data-deletion.html` | Account and Data Deletion |
| `404.html` | Shown when an address does not exist |
| `css/`, `js/`, `assets/` | Look, small helpers, pictures and the font Nunito (SIL Open Font License, `assets/fonts/OFL.txt`) |

## Publish with GitHub Pages

1. Put these files in the public repository `cozy-cafe-legal`, on the branch `main`. `index.html` must be at the top level, not in a folder.
2. Open the repository on GitHub, then **Settings**, then **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the branch **main** and the folder **/ (root)**, then **Save**.
5. Wait a few minutes and reload the page. GitHub shows the public address at the top, with **Visit site**.

Every later change on `main` is published by itself after a few minutes.

## Change a text

On GitHub, open the file, press the pencil, change the text, and press **Commit changes**. Also change the "Last updated" date: it is at the top of the page and in the footer.

## From draft to final

Do this in all six `.html` files when the texts are final:

1. Remove the block `<div class="draft">...</div>`.
2. Remove the line `<meta name="robots" content="noindex">`, so that search engines may list the pages.

## Try it on a computer

Open `index.html` in a browser, or run `python -m http.server` in this folder and open http://localhost:8000.

© 2026 CherryPlay Studio. All Rights Reserved. The font Nunito keeps its own licence.
