/* =====================================================================
   ✏️  EDIT THIS FILE TO UPDATE YOUR PAGE
   ---------------------------------------------------------------------
   - Each image lives in its own folder under /images
   - To add a new card:
       1. Create a folder, e.g.  images/cards/card-3/
       2. Put your photo inside it, e.g.  images/cards/card-3/image.jpg
       3. Copy one card block below { ... }, paste it, and change
          title / url / image
   - Order on the page = order in this file.
   - Text in "quotes" can contain emojis. Keep the commas between blocks!
   ===================================================================== */

const SITE = {
  /* ---------- Header ---------- */
  header: {
    image: "images/header/image.jpg",
    title: "@love.on.loop_",
    tagline: "Two hearts, One journey & endless adventures! 🌍❤️",
    // Extra lines shown under the tagline (delete lines you don't want)
    bio: [
      "✈️ Planning your next adventure? We've got you covered!",
      "🧳 Explore our travel guides & plan your dream trip! 👇",
    ],
  },

  /* ---------- Social icons under the header ----------
     Supported icons: instagram, youtube, email, whatsapp, facebook, tiktok, x, website
     email    -> url: "mailto:you@example.com"
     whatsapp -> url: "https://wa.me/91XXXXXXXXXX"  (country code + number, no +) */
  socials: [
    { icon: "instagram", url: "https://instagram.com/love.on.loop_" },
    { icon: "youtube", url: "https://www.youtube.com/@LoveonLoop1" },
    // { icon: "email",    url: "mailto:you@example.com" },
    // { icon: "whatsapp", url: "https://wa.me/91XXXXXXXXXX" },
  ],

  /* ---------- "Links" tab ----------
     style: "featured" -> big photo card (like Kivaago trip cards)
     style: "button"   -> slim button; "image" is optional small thumbnail */
  links: [
    {
      style: "featured",
      title: "I wished for Europe, he made it happen ❤️",
      url: "https://www.youtube.com/shorts/Mvy1i40E94E",
      image: "images/cards/card-1/image.jpg",
    },
    {
      style: "featured",
      title: "365 Days of Us ❤️ | Our 3-Day South Indian Wedding Teaser",
      url: "https://www.youtube.com/watch?v=cKl2z9DN0vM",
      image: "images/cards/card-2/image.jpg",
    },

    /* 👉 Template for a new card — copy, remove the comment marks, edit:
    {
      style: "featured",
      title: "Paris Travel Guide 🗼",
      url: "https://your-link-here",
      image: "images/cards/card-3/image.jpg",
    },
    */

    {
      style: "button",
      title: "Subscribe to our YouTube channel ✨",
      url: "https://www.youtube.com/@LoveonLoop1?sub_confirmation=1",
      icon: "youtube",
    },
    {
      style: "button",
      title: "DM us on Instagram 💌",
      url: "https://ig.me/m/love.on.loop_",
      icon: "instagram",
    },
  ],

  /* ---------- "Shop" tab ----------
     Delete everything inside [ ] to hide the Shop tab completely. */
  shop: [
    {
      title: "Inddus Embellished Sleeveless Crop Top With Skirt",
      tag: "Prewedding outfits",
      url: "https://www.myntra.com/mailers/apparel-set/inddus/inddus-embellished-sleeveless-crop-top-with-skirts/26004964/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=He4mhG6s&affiliate_id=He4mhG6s",
      image: "images/shop/product-1/image.jpg",
    },
    {
      title: "Indira Vastra Soft Silk Lime Green Lehenga Set",
      tag: "Prewedding outfits",
      url: "https://www.bullionknot.com/collections/lehengas-under-7999/products/indira-vastra-soft-silk-lime-green-lehenga-set",
      image: "images/shop/product-2/image.jpg",
    },
  ],

  /* ---------- Colours ---------- */
  theme: {
    background: "#3b2a1e", // page background (deep coffee brown)
    accent: "#e2b866",     // title, card borders, buttons (warm gold)
    text: "#fff8ec",       // normal text
    buttonText: "#2b1d12", // text on gold buttons
  },
};
