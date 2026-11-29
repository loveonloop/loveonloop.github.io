# Love on Loop — Link in Bio page

Your own Linktree-style page, hosted free on GitHub Pages.

## Folder structure

```
Linktree/
├── index.html        ← page skeleton (rarely edit)
├── style.css         ← look & feel (rarely edit)
├── script.js         ← builds the page (don't need to edit)
├── config.js         ← ✏️ ALL your text, links, images & colours
└── images/
    ├── header/
    │   └── image.jpg           ← big top photo
    ├── cards/
    │   └── card-1/
    │       ├── image.jpg            ← card photo (Tallinn)
    │       └── Tallinn_Estonia.pdf  ← file the card opens
    └── youtube/
        ├── banner.jpg          ← YouTube channel banner
        └── profile.jpg         ← YouTube profile picture
```

## Add a new card

1. Create the next folder, e.g. `images/cards/card-2/`
2. Put your photo in it named `image.jpg` (landscape photos look best).
   If the card should open a PDF, put the PDF in the same folder.
3. Open `config.js`, find the `links: [` section, and add (where you want it to appear):

   ```js
   {
     style: "featured",
     badge: "📍 Free guide",
     title: "Paris in 3 Days 🗼",
     subtitle: "Short line that makes people want to click",
     highlights: ["3 days", "Budget tips"],
     cta: "Open itinerary",
     url: "images/cards/card-2/Paris.pdf",
     image: "images/cards/card-2/image.jpg",
   },
   ```

   `badge`, `subtitle`, `highlights` and `cta` are optional. `url` can also be a website link.
   Avoid spaces in file names (use `_` instead).

4. Publish (see below).

Use `style: "button"` instead for a slim button. Buttons can take `icon: "youtube"`
(or instagram, email, whatsapp…) or `image: "images/cards/card-2/image.jpg"` as a small round thumbnail.

## YouTube stats (automatic)

The subscriber / views / video numbers update **every day automatically**:
a GitHub Action (`.github/workflows/update-youtube-stats.yml`) reads your channel
and saves the numbers to `data/youtube-stats.json`. Nothing to do!

- To update right now: GitHub repo → **Actions** → **Update YouTube stats** → **Run workflow**.
- Before running `git push` yourself, run `git pull` first (the bot may have pushed new stats).
- The numbers in `config.js` (`stats: {...}`) are only a backup if the file can't load.

To change the banner or profile picture, replace the files in `images/youtube/` (keep the same names).

## Visitor stats

See visits, countries, where visitors came from (Instagram, WhatsApp…) and clicks on each card at
**https://loveonloop.goatcounter.com** (log in with your GoatCounter account).
Card clicks appear as `click: <card title>`. Nothing to update when you add new cards.

## Change the header photo

Replace `images/header/image.jpg` with your new photo (keep the same name).

## Change colours

Edit the `theme` section at the bottom of `config.js`.

## Preview on your computer

Double-click `index.html`, or run in this folder:

```
python -m http.server 8000
```

then open http://localhost:8000

## Publish changes

In this folder, run:

```
git pull
git add .
git commit -m "Update page"
git push
```

The live site updates in about 1 minute.

> Tip: keep photos under ~300 KB so the page loads quickly. Compress them for free at https://squoosh.app
