# 2026 AGF Quirk & People's Choice Awards: setup

About 10 minutes. You need a Google account and somewhere to host the files (Hostinger, Netlify Drop, GitHub Pages, anywhere static).

## What's in the folder

| File | What it does |
|---|---|
| index.html | The voting site everyone gets |
| backstage.html | The hidden results page plus Ceremony mode |
| config.js | Where you paste your Google Script link |
| questions.js | The 23 questions and the 5 parts. Edit wording here |
| Code.gs | Goes into Google Apps Script. Saves votes to a Sheet |
| logo.png | AGF logo |
| drumroll.mp3 | Ceremony mode sound. The winner lands on the cymbal crash |
| robots.txt | Keeps backstage.html out of search engines |

## 1. Make the Google Sheet

1. Create a new Google Sheet. Call it "AGF Quirk Awards 2026".
2. Open Extensions > Apps Script.
3. Delete what's there, paste everything from Code.gs, then save.
4. Pick `setup` in the function dropdown and click Run. Approve the permissions. A "Ballots" tab appears in the Sheet.

## 2. Deploy it as a web app

1. Click Deploy > New deployment.
2. Gear icon > Web app.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click Deploy and copy the Web app URL (it ends in /exec).

## 3. Connect the site

Open config.js and replace `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL. Keep the quotes.

## 4. Upload

Upload the whole folder to your host. Share the main link with staff:

```
https://your-site.com/
```

## 5. Your secret results link

```
https://your-site.com/backstage.html?key=JcCJ8XMZqMxpIwpH
```

The key is checked by Google, not by the page, so anyone opening backstage.html without it just sees "Nothing to see here". To change the key, edit SECRET_KEY in Code.gs, then Deploy > Manage deployments > edit > New version.

## Handy extras

* **Ceremony mode** on the results page: full screen, press Space for the drumroll. Names shuffle, slow down, go quiet, then the winner slams in on the cymbal crash. Arrow keys move between awards, M mutes. Plug the laptop into speakers!
* **Smart merge** joins small typos ("Brain Kamau" into "Brian Kamau") and lone first names when only one full name matches. Switch it off to see raw spellings.
* **CSV** downloads the full tallies.
* Raw ballots always live in your Google Sheet too.
* Testing on your own phone? Add `?reset=1` to the voting link to clear your "already voted" lock.
* Before you connect the Sheet, the site runs in demo mode with sample results so you can click around.

## Good to know

* One vote per device. Someone could vote again from a different browser or phone. Fine for fun awards.
* If you edit Code.gs later, redeploy with a New version or the changes won't go live.
