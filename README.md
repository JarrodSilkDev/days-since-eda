# Days Since Eda's Last Fishing Pole Incident 🎣

A static site, no build step. Works on GitHub Pages as is.

## Logging a new incident

Open `incidents.js` and add an entry to the list:

```js
{
  date: "2026-12-07T21:30",            // local time; "2026-12-07" also works
  approx: false,                       // optional, true if the date is a best guess
  location: "Mythic+ dungeon, +12 key",
  encounter: "Final boss",             // optional
  witnesses: ["Alice", "Bob"],
  summary: "It happened again.",
  outcome: "Wipe"                      // optional
},
```

The counter resets to the newest date, and the older incidents move to the log. The page also shows the record (longest gap between incidents).

## Publishing on GitHub Pages

```sh
git init && git add . && git commit -m "Safety board online"
gh repo create days-since-eda --public --source . --push
gh api repos/{owner}/days-since-eda/pages -X POST -f "source[branch]=main" -f "source[path]=/"
```

Or in the GitHub web UI: **Settings → Pages → Deploy from a branch → `main` / root**.
The site is then at `https://<your-username>.github.io/days-since-eda/`.
