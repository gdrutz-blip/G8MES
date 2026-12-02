# G8MES: notes for Claude

Glen Drutz ("Mr. Drutz") is a grade 8 teacher. He wants plain-language answers, subtle UI with fewer items by default, and results checked on the live site. He presents from a laptop trackpad (no pen or stylus).

## The site
- Live: https://gdrutz-blip.github.io/G8MES/ (capital letters; lowercase 404s). Repo `gdrutz-blip/g8mes`. Pushing to `main` publishes it.
- Two plain files: `index.html` (the whole app) and `words.js` (word banks; must stay in the same folder). `README.md` lists the games. No build step.
- A grade 8 student activity (word games for the projector). **Deliberately not linked** from the teacher tools, and it has no links of its own, so it feels special to students. Don't add links to or from it unless Glen asks.
- Custom word lists are saved in each browser's own storage.

## Working here
- Pull before editing and before pushing; other sessions also edit this repo. If a push is rejected, `git pull --rebase`, then push.
- Commit identity (a privacy check blocks Glen's real email): `git -c user.name="gdrutz-blip" -c user.email="gdrutz-blip@users.noreply.github.com" commit ...`
- Test with Playwright (`require('playwright')`), then confirm on the live site after publishing.
- Publish only when Glen says to.
