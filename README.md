# Future Innovators Lab

**From Curiosity to Innovation.** The website of the Future Innovators Lab, an education and outreach initiative of the Department of Computer Science and Engineering at the University of Central Arkansas.

It is a plain static site (HTML, CSS and JavaScript, with no build step and no server code), so it runs on GitHub Pages as-is.

## What's inside

| Path | What it is |
|---|---|
| `index.html` | Home: hero, pathway finder, programs, games, labs, camps |
| `about.html` | Mission, approach, story, Q-SHIELD Lab and Future Innovators Lab |
| `programs.html` | All programs and the pathway matrix |
| `program-ai.html` | AI Innovators Lab + **Teach the AI** interactive lab |
| `program-cyber.html` | Cyber Innovators Lab + **cipher wheel** and **phishing quiz** |
| `program-quantum.html` | Quantum Innovators Lab + **Qubit Lab** (two-qubit simulator) |
| `program-life.html` | Life Innovators Lab, with both games playable inside the page |
| `camps.html`, `camp-2026.html`, `camp-2027.html` | Summer camps |
| `resources.html` | Filterable learning resources |
| `projects.html` | The eight 2026 camp AI projects + presentation checklist |
| `team.html`, `partners.html`, `get-involved.html` | Team, partners and sponsors, contact |
| `games/life-journey/` | Life Journey game |
| `games/choice-island/` | Choice Island game |
| `assets/` | Shared `site.css`, `site.js`, logo/favicon and images |
| `_tools/build_pages.py` | Regenerates all pages from one file (optional) |

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `Future-Innovators-Lab`.
2. Upload **the contents of this folder** (not the folder itself) to the repository's root, including the hidden `.nojekyll` file.
   - Using git:
     ```bash
     git init
     git add .
     git commit -m "Future Innovators Lab website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/Future-Innovators-Lab.git
     git push -u origin main
     ```
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select branch `main` and folder `/ (root)`. Click **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/Future-Innovators-Lab/`.

All links are relative, so the site works under any repository name or a custom domain.

## Editing

- **Small text changes:** edit the `.html` file directly.
- **Changes that touch every page** (menu, footer, program data, team, resources, projects): edit `_tools/build_pages.py`, then run `python3 _tools/build_pages.py` from the repository root. This rewrites all pages, so keep content edits in that file once you start using it.
- **Contact email:** set in `_tools/build_pages.py` (`EMAIL`) and `assets/site.js` (`LAB_EMAIL`).
- **Adding a team member:** in `team.html` (or the `team()` function in the build file), copy the commented card template.

## Notes

- The contact form opens the visitor's own email app with the message filled in. Nothing is stored or sent by the website.
- Game progress, theme choice and the presentation checklist are saved only in the visitor's browser (localStorage). There are no accounts, cookies or analytics.
- Fonts load from Google Fonts; everything else is self-hosted.
- Life Journey bundles the Fredoka and Nunito fonts under the SIL Open Font License (see the license files in `games/life-journey/`).
