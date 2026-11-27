/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one block, change the text, and put the image or video
  in the "images" folder. "media" is the file name inside that folder.
  Leave media as "" to show a grey placeholder box.

  category: "3d", "motion" or "brand" (used by the filter buttons on the Work page)
  featured: true shows it on the homepage (keep it to about 6)
*/
const PROJECTS = [
  { client: "Quantum Detectors", tag: "3D · Product render", category: "3d", what: "Freelance product renders for launch and sales material.", media: "", featured: true },
  { client: "EDGELORD", tag: "Brand · Motion", category: "motion", what: "Brand, social and web assets, including icon animation, kinetic type and product concepts.", media: "", featured: true },
  { client: "HRDS", tag: "3D · Exhibition", category: "3d", what: "Stage mock-up visualised for ExCeL London.", media: "", featured: true },
  { client: "Hylo", tag: "3D · Photogrammetry", category: "3d", what: "Photogrammetry scans produced for advertising.", media: "", featured: true },
  { client: "Kirkwood", tag: "Character · Brand", category: "brand", what: "Freelance mascot design.", media: "", featured: true },
  { client: "PONGO", tag: "Social · Paid ads", category: "motion", what: "Paid Meta ad creative.", media: "", featured: true },
  { client: "Sustainable Design Summit", tag: "Brand", category: "brand", what: "Brand design for the summit.", media: "" },
  { client: "SDS", tag: "Motion", category: "motion", what: "Animated show brochure.", media: "" },
  { client: "Contractor", tag: "3D · Visualisation", category: "3d", what: "Singha stall visualisation for a pitch deck.", media: "" },
  { client: "Tropic", tag: "3D · Product render", category: "3d", what: "Freelance product renders.", media: "" },
  { client: "Ms Haze", tag: "3D · Social", category: "3d", what: "Mascot social content and product renders.", media: "" },
  { client: "Send Studio", tag: "Social", category: "motion", what: "Social content.", media: "" },
  { client: "Flashbay", tag: "Video", category: "motion", what: "Interview filming and editing.", media: "" },
  { client: "Interior Design Tech", tag: "Brand", category: "brand", what: "Brand concept work.", media: "" },
  { client: "Catch Clothing", tag: "Web", category: "brand", what: "Web assets.", media: "" },
  { client: "CXI", tag: "Brand", category: "brand", what: "Brand work.", media: "" },
  { client: "ST FAITHS RD", tag: "Artwork", category: "brand", what: "Album cover.", media: "" },
  { client: "Ultimate Adventure", tag: "Motion", category: "motion", what: "Website update promo.", media: "" },
  { client: "Clayhem", tag: "3D · Games", category: "3d", what: "Video game assets.", media: "" },
  { client: "PRESS", tag: "3D · Product render", category: "3d", what: "Freelance product render.", media: "" },
  { client: "styrxr", tag: "3D · Product render", category: "3d", what: "Product render.", media: "" }
];

function projectCard(p) {
  const a = document.createElement("article");
  a.className = "project";
  a.dataset.category = p.category;

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  if (p.media) {
    const src = "images/" + p.media;
    let el;
    if (/\.(mp4|webm|mov)$/i.test(p.media)) {
      el = document.createElement("video");
      Object.assign(el, { src, muted: true, loop: true, autoplay: true, playsInline: true });
      el.setAttribute("aria-label", p.client + " – " + p.what);
    } else {
      el = document.createElement("img");
      el.src = src;
      el.alt = p.client + " – " + p.what;
      el.loading = "lazy";
    }
    thumb.appendChild(el);
  } else {
    thumb.classList.add("placeholder");
    thumb.textContent = "Image coming soon: " + p.client;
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
  return a;
}

function renderProjects(container, list) {
  container.replaceChildren(...list.map(projectCard));
}
