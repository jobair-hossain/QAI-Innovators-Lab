# Quantum-AI Innovators Lab

**Where Future Innovators Begin.** The website of the Quantum-AI Innovators Lab, an education and outreach initiative of the Department of Computer Science and Engineering at the University of Central Arkansas.

It is a plain static site (HTML, CSS and JavaScript, with no build step and no server code), so it runs on GitHub Pages as-is.

## What's inside

| Path | What it is |
|---|---|
| `index.html` | Home: hero, pathway finder, programs, games, labs, camps |
| `about.html` | Mission, approach, story, Q-SHIELD Lab and Quantum-AI Innovators Lab |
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

1. Create a new repository on GitHub, for example `QAI-Innovators-Lab`.
2. Upload **the contents of this folder** (not the folder itself) to the repository's root, including the hidden `.nojekyll` file.
   - Using git:
     ```bash
     git init
     git add .
     git commit -m "Quantum-AI Innovators Lab website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/QAI-Innovators-Lab.git
     git push -u origin main
     ```
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select branch `main` and folder `/ (root)`. Click **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/QAI-Innovators-Lab/`.

All links are relative, so the site works under any repository name or a custom domain.

## Editing

- **Small text changes:** edit the `.html` file directly.
- **Changes that touch every page** (menu, footer, program data, team, resources, projects): edit `_tools/build_pages.py`, then run `python3 _tools/build_pages.py` from the repository root. This rewrites all pages, so keep content edits in that file once you start using it.
- **Contact email:** set in `_tools/build_pages.py` (`EMAIL`) and `assets/site.js` (`LAB_EMAIL`).
- **Name and slogan:** `LAB` and `SLOGAN` at the top of `_tools/build_pages.py`.
- **Team:** `DIRECTOR` and `MENTORS` in `_tools/build_pages.py`. To show a photo instead of initials, put the image in `assets/img/team/` and set `photo='assets/img/team/name.jpg'`. Volunteers: copy the commented card template in `team.html`.
- **Resources:** the `RES` list in `_tools/build_pages.py`. Entries ending in `True` appear under "Our resources", the rest under "External resources".

## Visitor counter and visitor insights

The home page banner and every footer show live **visitors** (each browser counted once) and **page views**. These totals use the free [Abacus](https://abacus.jasoncameron.dev) counter: no account, no cookies, only the totals are stored. The counter name is `COUNTER.ns` in `assets/site.js`. Visits from your own computer (localhost) go to a separate `-dev` counter.

### Turn on countries and US states (one-time, about 5 minutes)

Clicking the counter opens **Visitor insights**: visitors by country with flags, a continent bar, and an interactive United States map with visitors per state. Location counts need a small free database that you own:

1. Open [console.firebase.google.com](https://console.firebase.google.com), sign in with your Google account and click **Create a project** (for example `qai-innovators-lab`). Google Analytics can be turned off.
2. In the left menu choose **Build → Realtime Database → Create database**. Pick **United States**, then **Start in locked mode**.
3. Open the **Rules** tab, replace everything with the rules below and click **Publish**. They let anyone read the counts and only ever add 1 to them.
4. Copy the database address shown at the top of the **Data** tab (it looks like `https://qai-innovators-lab-default-rtdb.firebaseio.com`) and paste it into `GEO_DB` near the visitor-counter section of `assets/site.js`. Commit the change.

```json
{
  "rules": {
    "qail": {
      ".read": true,
      "$group": {
        ".validate": "$group === 'countries' || $group === 'states' || $group === 'continents'",
        "$code": {
          ".write": true,
          ".validate": "$code.matches(/^[A-Z]{2}$/) && newData.isNumber() && newData.val() === (data.exists() ? data.val() : 0) + 1"
        }
      }
    }
  }
}
```

How it works: when a new visitor arrives, the site asks [geojs.io](https://www.geojs.io) for the approximate country, continent and US state, then adds 1 to those three counts. IP addresses, cities and names are never stored. Until `GEO_DB` is set, only the totals are shown. On your own computer the panel shows clearly labeled sample data so you can preview it.

## Notes

- The contact form opens the visitor's own email app with the message filled in. Nothing is stored or sent by the website.
- Game progress, theme choice and the presentation checklist are saved only in the visitor's browser (localStorage). There are no accounts or cookies; the only outside request is the anonymous visitor counter.
- Fonts load from Google Fonts; everything else is self-hosted.
- Life Journey bundles the Fredoka and Nunito fonts under the SIL Open Font License (see the license files in `games/life-journey/`).
