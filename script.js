/* Builds the page from content.js. You should not need to edit this. */

const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) write(node, text);
  return node;
}

// Text in [brackets] is a note to self, so show it in grey.
function write(node, text) {
  node.textContent = "";
  for (const part of String(text).split(/(\[[^\]]*\])/)) {
    if (!part) continue;
    if (part.startsWith("[")) {
      const span = document.createElement("span");
      span.className = "todo";
      span.textContent = part.slice(1, -1);
      node.append(span);
    } else node.append(part);
  }
}
const plain = (text) => String(text).replace(/[[\]]/g, "");

// Stand-in shape for a missing picture: [viewBox, path]
const SHAPES = [
  ["20 0 510 420", "M20 420V250h110v-70h110v-70h110V40h110V0h120v420z"],
];
const FACE = ["10 10 380 460", "M200 10a105 120 0 0 1 60 218v32c80 14 130 70 130 150v60H10v-60c0-80 50-136 130-150v-32A105 120 0 0 1 200 10z"];

function placeholder([box, d], label) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", box);
  svg.setAttribute("class", "shape");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `Placeholder for ${label}`);
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", d);
  svg.append(path);
  return svg;
}

// Hold the image's space while it loads. If the file isn't there, show the stand-in.
function picture(src, alt, shape, size) {
  const box = el("span", "picture");
  const stand = () => box.replaceChildren(...(shape ? [placeholder(shape, src)] : []));
  if (!src) { stand(); return box; }
  const img = new Image();
  img.alt = alt;
  if (size) {
    [img.width, img.height] = size;
    box.style.maxWidth = `${size[0] * 1.3}px`; // don't blow small pictures up until they blur
  }
  img.onerror = stand;
  img.src = src;
  box.append(img);
  return box;
}

function clip(p) {
  const v = document.createElement("video");
  Object.assign(v, { src: p.video, poster: p.image, controls: true, muted: true, playsInline: true, loop: true, preload: "metadata" });
  [v.width, v.height] = p.size;
  v.setAttribute("aria-label", `${plain(p.title)}, time-lapse video. ${p.alt || ""}`);
  const box = el("span", "picture");
  box.append(v);
  return box;
}

// Name and statement
document.querySelectorAll("[data-text]").forEach((n) => write(n, SITE[n.dataset.text]));
if (SITE.name !== "First Last") document.title = SITE.name;

// The collage
const projects = SITE.projects;
// Make the collage as tall as its lowest picture, so nothing can land on the next section.
const lowest = Math.max(...SITE.spread.map((i) => i.y + (i.size ? (i.w * i.size[1]) / i.size[0] : 12)));
document.querySelector(".sheet").style.setProperty("--height", lowest.toFixed(1));
SITE.spread.forEach((item) => {
  const li = el("li", item.heading ? "note" : item.phone);
  li.style.cssText = `--x:${item.x};--y:${item.y};--w:${item.w}`;
  if (/\.webp$/.test(item.image)) li.style.zIndex = 1; // cut-outs sit on top of photos
  if (item.heading) {
    li.append(el("h2", "", item.heading), el("p", "", item.text));
    $("sheet").append(li);
    return;
  }
  const i = projects.findIndex((p) => p.title === item.opens);
  const button = el("button");
  button.type = "button";
  button.append(picture(item.image, item.alt || "", SHAPES[0], item.size), el("span", "caption", item.caption));
  button.onclick = () => openProject(i);
  button.onmouseenter = button.onfocus = () => {
    const p = projects[i];
    $("readout").replaceChildren(el("strong", "", p.title), el("div", "", [p.medium, p.year].filter(Boolean).join(", ")));
  };
  button.onmouseleave = button.onblur = () => $("readout").replaceChildren();
  li.append(button);
  $("sheet").append(li);
});

// Viewer
const viewer = $("viewer");
let current = 0;
function openProject(i) {
  current = (i + projects.length) % projects.length;
  const p = projects[current];
  const alt = p.alt || plain(p.title);
  $("viewer-stage").replaceChildren(
    p.video ? clip(p) : picture(p.image, alt, SHAPES[0], p.size),
    ...(p.more || []).map((src, n) => picture(src, `${alt}, view ${n + 2}`))
  );
  $("viewer-stage").scrollTop = 0;
  write($("viewer-title"), p.title);
  write($("viewer-meta"), [p.medium, p.year].filter(Boolean).join(", "));
  write($("viewer-desc"), p.description);
  if (!viewer.open) viewer.showModal();
}
viewer.addEventListener("close", () => $("viewer-stage").replaceChildren()); // stops any video
$("close").onclick = () => viewer.close();
$("prev").onclick = () => openProject(current - 1);
$("next").onclick = () => openProject(current + 1);
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") openProject(current - 1);
  if (e.key === "ArrowRight") openProject(current + 1);
});

// Experience
SITE.experience.forEach((x) => {
  const li = el("li");
  const what = el("div", "what");
  what.append(el("h3", "", x.title), el("p", "", x.role));
  li.append(el("p", "dates", x.dates), what, el("p", "text", x.text));
  $("rows").append(li);
});

// About and contact
if (SITE.portrait) $("portrait").append(picture(SITE.portrait, `Portrait of ${SITE.name}`, FACE));
else $("portrait").remove();
SITE.about.forEach((t) => $("about-text").append(el("p", "", t)));
$("email").textContent = SITE.email;
$("email").href = `mailto:${SITE.email}`;
document.querySelectorAll("[data-resume]").forEach((a) => {
  if (!SITE.resume) { a.remove(); return; }
  a.href = SITE.resume;
  a.download = "";
});
SITE.links.forEach(({ label, url }) => {
  const li = el("li");
  const a = el("a", "", label);
  a.href = url;
  li.append(a);
  $("links").append(li);
});

// Mark the section being read in the menu
const navLinks = [...document.querySelectorAll(".panel nav a")];
const sections = [...document.querySelectorAll("main section")];
function markSection() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const now = atEnd ? sections.at(-1)
    : sections.findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.45);
  navLinks.forEach((a) => {
    if (now && scrollY > 0 && a.hash === `#${now.id}`) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", markSection, { passive: true });
addEventListener("resize", markSection);
markSection();
