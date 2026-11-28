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
    │   └── card-1/image.jpg    ← photo for a new card (create folders as needed)
    ├── youtube/
    │   ├── banner.jpg          ← YouTube channel banner
    │   └── profile.jpg         ← YouTube profile picture
    └── shop/
        ├── product-1/image.jpg
        └── product-2/image.jpg
```

## Add a new card

1. Create a folder: `images/cards/card-1/`
2. Put your photo in it and name it `image.jpg` (landscape photos look best)
3. Open `config.js`, find the `links: [` section, and add:

   ```js
   {
     style: "featured",
     title: "Paris Travel Guide 🗼",
     url: "https://your-link-here",
     image: "images/cards/card-1/image.jpg",
   },
   ```

4. Publish (see below).

Use `style: "button"` instead for a slim button. Buttons can take `icon: "youtube"`
(or instagram, email, whatsapp…) or `image: "images/cards/card-3/image.jpg"` as a small round thumbnail.

## Add a shop product

Same idea: create `images/shop/product-3/image.jpg`, then add a block to the `shop: [` section of `config.js`.

## Update YouTube stats

In `config.js`, find the `style: "youtube"` block and edit the numbers in
`stats: { subscribers: "134", views: "97.6K", videos: "52" }`.
To change the banner or profile picture, replace the files in `images/youtube/` (keep the same names).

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
git add .
git commit -m "Update page"
git push
```

The live site updates in about 1 minute.

> Tip: keep photos under ~300 KB so the page loads quickly. Compress them for free at https://squoosh.app
