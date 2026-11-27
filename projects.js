/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one block, change the text, and put the files in the
  "images" folder. "media" lists file names in that folder; the first one is
  the thumbnail, and clicking a project opens all of them.

  category: "3d", "motion" or "brand" (used by the filter buttons on the Work page)
  featured: true shows it on the homepage (keep it to about 6)
*/
const PROJECTS = [
  { client: "Tropic", tag: "3D · Product render", category: "3d", featured: true,
    what: "Product renders for Tropic's Skin Re-Leaf moisturiser.",
    media: ["tropic-2.webp", "tropic-1.webp"] },
  { client: "Kirkwood", tag: "3D · Mascot", category: "3d", featured: true,
    what: "Low-poly owl mascot, designed and rendered for web and social.",
    media: ["kirkwood-owl.webp"] },
  { client: "EDGELORD", tag: "Brand · Motion", category: "motion", featured: true,
    what: "Brand, social and web assets for a knife brand, including kinetic type and product animation.",
    media: ["edgelord-poster.webp", "chopping-falling.mp4", "spinning-razor.mp4", "render-1-1.webp"] },
  { client: "Singha", tag: "3D · Visualisation", category: "3d", featured: true,
    what: "Event stall visualised day and night for a pitch deck.",
    media: ["singha.webp", "render-9-night.webp"] },
  { client: "Storekit", tag: "Social · Motion", category: "motion", featured: true,
    what: "Customer stories, stats and motion content as Creative Lead.",
    media: ["storekit-boom.webp", "pints-stat.webp", "ezgif-optimize.mp4", "salad-statement.mp4"] },
  { client: "Hylo Athletics", tag: "Social · Paid ads", category: "brand", featured: true,
    what: "Ad creative and 3D product renders for a running shoe brand.",
    media: ["hylo-bounce.webp", "hylo-durable.webp", "render-1.webp"] },

  { client: "SOLAR", tag: "3D · Brand concept", category: "3d",
    what: "SPF packaging concept: renders, product sheets and brand.",
    media: ["solar-stick.webp", "solar-pot.webp", "solar-deck.webp"] },
  { client: "Kingswood", tag: "Brand · Social · Print", category: "brand",
    what: "Brochures, badges, social posts and logo animation for an outdoor education provider.",
    media: ["kingswood-magazine.webp", "gif-ad.mp4", "kingswood-badge.webp", "kingswood-review.webp", "kw-thrive.mp4"] },
  { client: "Ultimate Adventure", tag: "3D · Social", category: "motion",
    what: "Website launch promo and seasonal social ads.",
    media: ["ultimate-adventure-phones.webp", "ua-camping.webp"] },
  { client: "Pizza Pilgrims", tag: "Motion · 3D", category: "motion",
    what: "Stop-motion and app mock-ups for an ordering launch.",
    media: ["stopmo.mp4", "pizza-pilgrims.webp"] },
  { client: "PONGO", tag: "Social · Paid ads", category: "brand",
    what: "Launch and paid Meta ad creative for a dog accessories brand.",
    media: ["pongo.webp", "reel2.mp4", "trail-city.webp"] },
  { client: "Sustainable Design Summit", tag: "3D · Brand", category: "3d",
    what: "Event branding built around 3D sculptural forms, ExCeL London.",
    media: ["sds-poster.webp", "sds-pile.webp", "sds-cutouts.webp"] },
  { client: "Clayhem", tag: "3D · Games", category: "3d",
    what: "Character renders and promo art for a video game.",
    media: ["trio-insta.webp", "running-stay-alive.webp"] },
  { client: "TheGutCo", tag: "Photography · Social", category: "brand",
    what: "Product shoots, renders and social content for a gut-health startup.",
    media: ["shift-the-bloat.webp", "kiwi-juice.webp", "immune-boost.webp"] },
  { client: "Ms Haze", tag: "Social · Ads", category: "brand",
    what: "Product ad creative.",
    media: ["ms-haze-lamp.webp"] },
  { client: "styrxr", tag: "3D · Product render", category: "3d",
    what: "Product render for a snack bar.",
    media: ["styrxr.webp"] },
  { client: "HRDS", tag: "3D · Exhibition", category: "3d",
    what: "Stage mock-up for ExCeL London.",
    media: ["stage-3.webp"] },
  { client: "Interior Design Tech", tag: "3D · Brand", category: "3d",
    what: "Brand concept work.",
    media: ["artboard12.webp"] },
  { client: "CXI", tag: "3D · Brand", category: "3d",
    what: "Event identity render.",
    media: ["cxi.webp"] },
  { client: "CSI", tag: "Motion · Video", category: "motion",
    what: "Event video and kinetic type.",
    media: ["csi.mp4", "csi-type.mp4"] },
  { client: "Flashbay", tag: "3D · Product render", category: "3d",
    what: "Product renders for branded bottles.",
    media: ["bottles.webp"] },
  { client: "Cheesy Chows", tag: "Packaging", category: "brand",
    what: "Packaging design for a pet treats brand.",
    media: ["open-box.webp"] },
  { client: "LABFRESH", tag: "Brand · Web", category: "brand",
    what: "Graphics and web banners for a startup clothing brand, Amsterdam.",
    media: ["labfresh.webp", "labfresh-banner.webp"] },
  { client: "The Pie Pub, Hastings", tag: "Print", category: "brand",
    what: "Illustrated menu design.",
    media: ["albion-menu.webp"] },
  { client: "ST FAITHS RD", tag: "Artwork", category: "brand",
    what: "Album cover.",
    media: ["kahira-album.webp"] },
  { client: "Personal work", tag: "3D · Art", category: "3d",
    what: "Self-initiated renders and artwork.",
    media: ["comet.webp", "hair.webp", "star.webp", "pendant.webp", "grass.webp", "walking-animation.mp4"] }
];

function mediaEl(file, alt, inLightbox) {
  const src = "images/" + file;
  if (/\.mp4$/i.test(file)) {
    const v = document.createElement("video");
    Object.assign(v, { src, muted: true, loop: true, autoplay: true, playsInline: true });
    v.poster = src.replace(/\.mp4$/i, "-poster.webp");
    v.setAttribute("aria-label", alt);
    if (inLightbox) v.controls = true;
    return v;
  }
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  return img;
}

function projectCard(p) {
  const a = document.createElement("button");
  a.type = "button";
  a.className = "project";
  a.dataset.category = p.category;
  a.setAttribute("aria-label", "Open " + p.client + " project");

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  thumb.appendChild(mediaEl(p.media[0], p.client + " – " + p.what));
  if (p.media.length > 1) {
    const n = document.createElement("span");
    n.className = "count";
    n.textContent = p.media.length + " pieces";
    thumb.appendChild(n);
  }

  const meta = document.createElement("div");
  meta.className = "meta";
  [["tag", p.tag], ["name", p.client], ["what", p.what]].forEach(([cls, text]) => {
    const s = document.createElement("span");
    s.className = cls;
    s.textContent = text;
    meta.appendChild(s);
  });

  a.append(thumb, meta);
  a.addEventListener("click", () => openLightbox(p));
  return a;
}

function renderProjects(container, list) {
  container.replaceChildren(...list.map(projectCard));
}

function openLightbox(p) {
  let dlg = document.getElementById("lightbox");
  if (!dlg) {
    dlg = document.createElement("dialog");
    dlg.id = "lightbox";
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.body.appendChild(dlg);
  }
  const head = document.createElement("div");
  head.className = "lb-head";
  const title = document.createElement("div");
  const h = document.createElement("h2");
  h.textContent = p.client;
  const d = document.createElement("p");
  d.textContent = p.tag + " — " + p.what;
  title.append(h, d);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "lb-close";
  close.textContent = "Close";
  close.addEventListener("click", () => dlg.close());
  head.append(title, close);

  const body = document.createElement("div");
  body.className = "lb-body";
  p.media.forEach((f, i) => body.appendChild(mediaEl(f, p.client + " – image " + (i + 1), true)));

  dlg.replaceChildren(head, body);
  dlg.showModal();
}
