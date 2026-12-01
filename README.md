# MORENT — Car Rental Platform
Student: Saba Maglakelidze (საბა მაღლაკელიძე)

Individual frontend assignment. Four pages: home, listing, details and checkout. Rental data and payment are demonstration-only. Design is an independent MORENT-inspired approximation; exact Figma matching has not been verified.

## Run
```sh
npm install
npm start
```
Open http://localhost:4173. Alternatively open index.html for basic browsing.

## Checks
```sh
npm run lint:html
npm run lint:css
npm run check:links
npx playwright install chromium
npm test
```
CI runs all checks on pull requests to main. See CONTRIBUTING.md for the actual GitHub demonstration steps. No remote PRs, reviews or CI results are claimed by this archive.

## Optional GitHub setup (Windows PowerShell)
Install Git and GitHub CLI (`winget install GitHub.cli`), then authenticate with `gh auth login`. In a fresh extracted project run `powershell -ExecutionPolicy Bypass -File scripts/publish.ps1`. This creates a PUBLIC repository, three issues, three feature/fix branches and three actual PRs. It does not approve or merge them. In Settings > Branches protect main with required PR, one independent approval and required `checks` status; disable bypass. Verify that the deliberately broken link PR fails, then run `powershell -ExecutionPolicy Bypass -File scripts/fix-demo.ps1`. Review the diff and arrange genuine independent approval before merging. Delete branches after merge. No fabricated reviews or CI results are supplied.
