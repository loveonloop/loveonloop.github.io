// Builds the page from config.js — you normally don't need to edit this file.

const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4 11.8 11.8 0 0 0 8.3-20.2z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.7a8.2 8.2 0 0 0 4.8 1.5V6.8l-1-.1z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.3h3.4l-7.4 8.4L23 21.7h-6.8l-5.3-7-6.1 7H1.4l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.4h1.9L7 4.2H5l12 15.5z"/></svg>',
  website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
};

const $ = (id) => document.getElementById(id);

function el(tag, attrs = {}, html = "") {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (html) node.innerHTML = html;
  return node;
}

function text(tag, cls, value) {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = value;
  return node;
}

function linkAttrs(url) {
  return url.startsWith("mailto:") ? { href: url } : { href: url, target: "_blank", rel: "noopener" };
}

function applyTheme(t = {}) {
  const r = document.documentElement.style;
  if (t.background) r.setProperty("--bg", t.background);
  if (t.accent) r.setProperty("--accent", t.accent);
  if (t.text) r.setProperty("--text", t.text);
  if (t.buttonText) r.setProperty("--btn-text", t.buttonText);
  if (t.dark) r.setProperty("--dark", t.dark);
  if (t.cream) r.setProperty("--cream", t.cream);
}

function renderHeader(h) {
  $("heroImg").src = h.image;
  $("heroImg").alt = h.title;
  $("title").textContent = h.title;
  $("tagline").textContent = h.tagline || "";
  (h.bio || []).forEach((line) => $("bio").appendChild(text("p", "", line)));
}

function renderSocials(socials = []) {
  socials.forEach((s) => {
    const a = el("a", { ...linkAttrs(s.url), "aria-label": s.icon }, ICONS[s.icon] || ICONS.website);
    $("socials").appendChild(a);
  });
}

function renderYouTube(item) {
  const a = el("a", { ...linkAttrs(item.url), class: "yt-card" });
  const top = el("div", { class: "yt-top" });
  top.appendChild(el("img", { class: "yt-banner", src: item.banner, alt: "", loading: "lazy" }));
  top.appendChild(el("img", { class: "yt-avatar", src: item.profile, alt: item.channelName || "" }));
  a.appendChild(top);

  const stats = el("div", { class: "yt-stats" });
  const s = item.stats || {};
  [["subscribers", "Subscribers"], ["views", "Views"], ["videos", "Videos"]].forEach(([key, label]) => {
    if (!s[key]) return;
    const box = el("div");
    const num = text("strong", "", s[key]);
    num.dataset.stat = key;
    box.appendChild(num);
    box.appendChild(text("span", "", label));
    stats.appendChild(box);
  });
  a.appendChild(stats);

  // Numbers in config.js are a fallback; the daily GitHub Action keeps this file fresh
  if (item.statsFile) {
    fetch(`${item.statsFile}?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((live) => {
        if (!live) return;
        stats.querySelectorAll("[data-stat]").forEach((n) => {
          if (live[n.dataset.stat]) n.textContent = live[n.dataset.stat];
        });
      })
      .catch(() => {});
  }

  a.appendChild(text("div", "yt-title", item.title));
  if (item.channelName) {
    const ch = el("div", { class: "yt-channel" }, ICONS.youtube);
    ch.appendChild(text("span", "", item.channelName));
    a.appendChild(ch);
  }
  return a;
}

function renderLinks(links = []) {
  links.forEach((item) => {
    let a;
    if (item.style === "youtube") {
      a = renderYouTube(item);
    } else if (item.style === "featured") {
      a = el("a", { ...linkAttrs(item.url), class: "card" });
      const media = el("div", { class: "card-media" });
      media.appendChild(el("img", { src: item.image, alt: item.title, loading: "lazy" }));
      if (item.badge) media.appendChild(text("span", "card-badge", item.badge));
      a.appendChild(media);
      a.appendChild(text("div", "card-title", item.title));
      if (item.subtitle) a.appendChild(text("p", "card-subtitle", item.subtitle));
      if (item.highlights && item.highlights.length) {
        const chips = el("div", { class: "card-chips" });
        item.highlights.forEach((h) => chips.appendChild(text("span", "", h)));
        a.appendChild(chips);
      }
      if (item.cta) a.appendChild(text("span", "card-cta", `${item.cta} →`));
    } else {
      a = el("a", { ...linkAttrs(item.url), class: "button" });
      if (item.image || item.icon) {
        const thumb = el("span", { class: "thumb" });
        if (item.image) thumb.appendChild(el("img", { src: item.image, alt: "" }));
        else thumb.innerHTML = ICONS[item.icon] || "";
        a.appendChild(thumb);
      }
      a.appendChild(text("span", "", item.title));
    }
    $("links").appendChild(a);
  });
}

// Each click shows up in GoatCounter as an event, e.g. "click: 🇪🇪 Tallinn, Estonia, Europe"
function setupClickTracking() {
  document.querySelectorAll("#links a, #socials a").forEach((a) => {
    const label = a.querySelector(".card-title") || a.querySelector(".yt-title") || a.querySelector(":scope > span:last-child");
    const name = label?.textContent || a.getAttribute("aria-label") || a.href;
    a.addEventListener("click", () => {
      window.goatcounter?.count?.({ path: `click: ${name.trim()}`, title: a.href, event: true });
    });
  });
}

function setupShare() {
  $("shareBtn").addEventListener("click", async () => {
    const data = { title: document.title, url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* user cancelled */ }
      return;
    }
    await navigator.clipboard.writeText(location.href);
    $("toast").classList.add("show");
    setTimeout(() => $("toast").classList.remove("show"), 1800);
  });
}

applyTheme(SITE.theme);
renderHeader(SITE.header);
renderSocials(SITE.socials);
renderLinks(SITE.links);
setupClickTracking();
setupShare();
