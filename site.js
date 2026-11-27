// Builds the work wall from PROJECTS (projects.js) and handles the gallery.

// Mix projects so the same client isn't bunched together:
// first piece of every project, then second pieces, and so on.
function allPieces() {
  const out = [];
  const longest = Math.max(...PROJECTS.map(p => p.media.length));
  for (let i = 0; i < longest; i++) {
    PROJECTS.forEach(p => { if (p.media[i]) out.push({ project: p, file: p.media[i], index: i }); });
  }
  return out;
}

const lazyVideos = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    } else if (v.src) {
      v.pause();
    }
  });
}, { rootMargin: "200px" });

function mediaEl(file, alt, inGallery) {
  const src = "images/" + file;
  if (/\.mp4$/i.test(file)) {
    const v = document.createElement("video");
    Object.assign(v, { muted: true, loop: true, playsInline: true });
    v.setAttribute("muted", "");
    v.poster = src.replace(/\.mp4$/i, "-poster.webp");
    v.setAttribute("aria-label", alt);
    if (inGallery) { v.src = src; v.autoplay = true; v.controls = true; }
    else { v.dataset.src = src; lazyVideos.observe(v); }
    return v;
  }
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  img.decoding = "async";
  return img;
}

function pieceEl(piece) {
  const p = piece.project;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "piece";
  b.dataset.category = p.category;
  b.setAttribute("aria-label", p.client + ", " + p.tag + ". Open project");
  b.appendChild(mediaEl(piece.file, p.client + " – " + p.what));
  const cap = document.createElement("span");
  cap.className = "cap";
  const name = document.createElement("strong");
  name.textContent = p.client;
  const tag = document.createElement("span");
  tag.textContent = p.tag;
  cap.append(name, tag);
  b.appendChild(cap);
  b.addEventListener("click", () => openGallery(p, piece.index));
  return b;
}

function openGallery(p, start) {
  let dlg = document.getElementById("gallery");
  if (!dlg) {
    dlg = document.createElement("dialog");
    dlg.id = "gallery";
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => dlg.replaceChildren());
    document.body.appendChild(dlg);
  }
  const head = document.createElement("div");
  head.className = "g-head";
  const t = document.createElement("div");
  const h = document.createElement("h2");
  h.textContent = p.client;
  const d = document.createElement("p");
  d.textContent = p.tag + " — " + p.what;
  t.append(h, d);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "g-close";
  close.textContent = "Close";
  close.addEventListener("click", () => dlg.close());
  head.append(t, close);

  const body = document.createElement("div");
  body.className = "g-body";
  const items = p.media.map((f, i) => {
    const el = mediaEl(f, p.client + " – " + (i + 1) + " of " + p.media.length, true);
    body.appendChild(el);
    return el;
  });
  dlg.replaceChildren(head, body);
  dlg.showModal();
  if (start > 0 && items[start]) items[start].scrollIntoView({ block: "start" });
}

function buildWall() {
  const wall = document.getElementById("wall");
  if (!wall) return;
  const pieces = allPieces();
  wall.replaceChildren(...pieces.map(pieceEl));

  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    wall.querySelectorAll(".piece").forEach(el => {
      el.hidden = !(f === "all" || el.dataset.category === f);
    });
  }));
}

buildWall();
