# Vishnu Madhav Machineni · Data Engineering Portfolio

My personal portfolio website, built from scratch with plain HTML, CSS and JavaScript (no frameworks, no build step).

**Live site:** https://vishnumac03.github.io/

## Highlights

- **Strict black and white:** black, white and greys only, with an "invert" toggle that flips the whole site to white-on-black or black-on-white.
- **Cursor moments (mouse and trackpad only):** a dot-and-ring cursor that inverts over links and buttons (`mix-blend-mode: difference`), magnetic buttons, a hero name whose letters get thinner as the cursor passes (variable font weight), a dot grid that bends away from the cursor under a soft spotlight, tilting metric cards and a floating preview that follows the cursor over project rows.
- **Scroll motion:** headings rise in word by word, the About statement lights up as you scroll, a tool marquee speeds up and changes direction with your scroll, and [Lenis](https://github.com/darkroomengineering/lenis) smooth scrolling (pinned version with SRI; the site works without it).
- **Latest project spotlight:** the newest project gets its own section right under the hero, with headline results and a link to the case study.
- **Pipeline explorer:** click through the six stages of how I build a pipeline, with tools and real examples from my projects.
- **Project case studies:** problem, data flow, what I built, outcome and stack for each project.
- **SQL playground:** a tiny SQL engine in the browser. Query my résumé with `SELECT`, `WHERE`, `LIKE`, `GROUP BY`, `ORDER BY` and `LIMIT`.
- **Command palette:** press `Ctrl + K` to jump anywhere.
- Print-ready one-page résumé, responsive down to phone width, keyboard accessible. On touch screens the custom cursor, magnetic and tilt effects switch off, and with "reduce motion" turned on all animation stops.

## Editing content

All content lives in [`assets/js/data.js`](assets/js/data.js). Update a skill, project or job there and every section (including the SQL playground and the printable résumé) updates automatically.

To feature a new project in the spotlight, add it to `projects` and point `spotlight.project` at its `id`.

Search `data.js` for `PLACEHOLDER` to find spots waiting for a link.

## Run locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Contact

vishnumachineni03@gmail.com · [LinkedIn](https://www.linkedin.com/in/vishnu-madhav-16ab6a1a2/) · Data engineering enthusiast, actively looking for full-time roles.
