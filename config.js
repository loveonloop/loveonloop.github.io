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
                          optional: badge, subtitle, highlights, cta
     style: "button"   -> slim button; "image" is optional small thumbnail
     style: "youtube"  -> YouTube channel card with banner, profile pic & stats */
  links: [
    {
      style: "featured",
      badge: "📍 Free guide",
      title: "🇪🇪 Tallinn, Estonia, Europe",
      subtitle: "Our day-by-day itinerary for one of Europe's most fairytale cities",
      cta: "Open itinerary",
      url: "images/cards/card-1/Tallinn_Estonia.pdf",
      image: "images/cards/card-1/image.jpg",
    },
    {
      style: "featured",
      badge: "📍 Free guide",
      title: "🇫🇮 Lapland, Finland, Europe",
      subtitle: "A ferry, a night train and one very snowy fairytale — meeting Santa in Rovaniemi 🎅",
      cta: "Open itinerary",
      url: "images/cards/card-2/Lapland_Finland.pdf",
      image: "images/cards/card-2/image.jpg",
    },
    {
      style: "youtube",
      title: "Watch Love on Loop videos",
      channelName: "Love on Loop <3",
      url: "https://www.youtube.com/@LoveonLoop1?sub_confirmation=1",
      banner: "images/youtube/banner.jpg",
      profile: "images/youtube/profile.jpg",
      // Auto-updated daily by GitHub (see .github/workflows). Numbers below are only a fallback.
      statsFile: "data/youtube-stats.json",
      stats: { subscribers: "134", views: "97.6K", videos: "52" },
    },

    /* 👉 Template for a new card — copy, remove the comment marks, edit.
       "url" can be a website or a PDF inside the card folder.
       badge / subtitle / highlights / cta are optional — delete lines you don't need.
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
    */

    {
      style: "button",
      title: "DM us on Instagram 💌",
      url: "https://ig.me/m/love.on.loop_",
      icon: "instagram",
    },
  ],

  /* ---------- Colours ---------- */
  theme: {
    background: "#4a1a24", // page background (deep burgundy)
    accent: "#e9c4cc",     // title, featured cards, buttons (blush pink)
    text: "#f8eee6",       // normal text on the background (cream)
    buttonText: "#4a1a24", // text on pink / cream cards (burgundy)
    dark: "#2b0d14",       // card borders & badges (darkest burgundy)
    cream: "#f6ece4",      // YouTube card background & button text (cream)
  },
};
