/* ============================================================
   EDIT THIS BLOCK: it's the only part you need to change.
   Everything on the page is built from it.
   ============================================================ */
const TOUR = {
  title: "DAVAO",
  tagline: "THE TOUR",
  genres: ["Travel", "Adventure", "Food"],
  badge: "Rated <b>10/10</b> by the director",
  summary: "Write two or three sentences here about the trip: where you went, who you went with, and what made it worth documenting.",
  director: "Al Rashid Sayre",
  year: 2026,
  length: "3 days",
  rating: "9.8",
  info: [
    ["Duration", "3 days"],
    ["Language", "English, Filipino, Bisaya"],
    ["Tour dates", "Add your dates"],
    ["Budget", "Add your budget"],
    ["Distance", "Add your distance"],
    ["Collection", "The Mindanao Series"]
  ],
  days: [
    { title: "Arrival", time: "Day 1", text: "Replace this with what happened on your first day: where you landed, where you ate, what surprised you." },
    { title: "The main event", time: "Day 2", text: "Replace this with the biggest stop of the trip and what it felt like to be there." },
    { title: "Last stop", time: "Day 3", text: "Replace this with how it ended and what you'd tell someone planning the same trip." }
  ],
  // Put photos in the images/ folder and list them here. Leave src empty to show a placeholder.
  // shape: "tall", "wide" or "" (normal)
  photos: [
    { src: "", caption: "Photo 1: add a caption", shape: "wide" },
    { src: "", caption: "Photo 2: add a caption", shape: "tall" },
    { src: "", caption: "Photo 3: add a caption", shape: "" },
    { src: "", caption: "Photo 4: add a caption", shape: "" },
    { src: "", caption: "Photo 5: add a caption", shape: "tall" },
    { src: "", caption: "Photo 6: add a caption", shape: "wide" }
  ],
  cast: { name: "Al Rashid Sayre", role: "Explorer, photographer, director", photo: "images/al-rashid.jpg" },
  links: [["Email", ""], ["Facebook", ""], ["Instagram", ""]]   // add the link next to each name
};

/* ---------------------------- the page ---------------------------- */
const $ = s => document.querySelector(s);
const tc = t => t.toLowerCase().replace(/\b\w/g, m => m.toUpperCase());
document.title = `${tc(TOUR.title)}: ${tc(TOUR.tagline)} | ${TOUR.director}`;
$("#logo").textContent = TOUR.title;
$("#sub").textContent = TOUR.tagline.split("").join(" ");
$("#genres").innerHTML = TOUR.genres.join("<i>&bull;</i>");
$("#badge").innerHTML = "<b>&#9733;</b> " + TOUR.badge;
$("#meta").innerHTML = `${TOUR.year} <span class="tag">4K</span> ${TOUR.length} <span class="star">&#9733; ${TOUR.rating}</span>`;
$("#director").textContent = TOUR.director;
$("#desc").textContent = TOUR.summary;
$("#info").innerHTML = "<dl>" + TOUR.info.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("") + "</dl>";

$("#days").innerHTML = TOUR.days.map((d, i) =>
  `<article class="day"><span class="n">${i + 1}</span><div><h3>${d.title}</h3><p>${d.text}</p></div><span class="t">${d.time}</span></article>`).join("");

const hues = [160, 28, 190, 120, 12, 205];
const tileArt = (p, i) => p.src
  ? `<img src="${p.src}" alt="${p.caption}" loading="lazy" onerror="this.outerHTML='<div class=ph>Photo missing</div>'">`
  : `<div class="ph" style="background:linear-gradient(140deg,hsl(${hues[i % 6]} 55% 22%),#060b0c)">${p.caption.split(":")[0]}</div>`;
$("#grid").innerHTML = TOUR.photos.map((p, i) =>
  `<button class="tile ${p.shape}" data-i="${i}" data-cap="${p.caption}" aria-label="Open ${p.caption}">${tileArt(p, i)}</button>`).join("");

const c = TOUR.cast, initials = c.name.split(" ").map(w => w[0]).slice(0, 2).join("");
$("#castRow").innerHTML = `<div class="member"><div class="avatar"><img src="${c.photo}" alt="${c.name}"></div><b>${c.name}</b><span>${c.role}</span></div>`;
const av = $(".avatar"); const img = av.querySelector("img");
img.onerror = () => { img.remove(); av.append(initials); };
$("#foot").innerHTML = `<span>&copy; ${TOUR.year} ${TOUR.director}. Davao City, Philippines.</span><span>` +
  TOUR.links.filter(l => l[1]).map(l => `<a href="${l[1]}" rel="noopener">${l[0]}</a>`).join("") + "</span>";

/* buttons */
$("#play").onclick = () => $("#itinerary").scrollIntoView();
$("#save").onclick = () => print();
$("#share").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); $("#share").title = "Link copied!"; } catch { prompt("Copy this link:", location.href); }
};

/* photo viewer */
let cur = 0;
const lb = $("#lb"), show = i => {
  cur = (i + TOUR.photos.length) % TOUR.photos.length;
  const p = TOUR.photos[cur];
  $("#lbf").innerHTML = tileArt(p, cur) + `<figcaption>${p.caption}</figcaption>`;
  lb.hidden = false;
};
$("#grid").onclick = e => { const t = e.target.closest(".tile"); if (t) show(+t.dataset.i); };
$("#view").onclick = () => show(0);
$("#lbx").onclick = () => (lb.hidden = true);
$("#lbp").onclick = () => show(cur - 1);
$("#lbn").onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

/* nav highlight */
const links = [...document.querySelectorAll(".pill a")];
["#home", "#itinerary", "#gallery", "#cast"].forEach(id => new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === id));
}), { rootMargin: "-45% 0px -50% 0px" }).observe($(id)));

/* drifting ash (skipped if you prefer reduced motion) */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("#ash"), x = cv.getContext("2d"); let w, h;
  const fit = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  fit(); addEventListener("resize", fit);
  const ps = Array.from({ length: 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .8, v: Math.random() * .6 + .25, d: Math.random() * 2 - .6, e: Math.random() < .2 }));
  (function tick() {
    x.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y += p.v; p.x += p.d * .4 + Math.sin(p.y / 60) * .3;
      if (p.y > h) { p.y = -6; p.x = Math.random() * w; }
      x.fillStyle = p.e ? "rgba(255,140,60,.85)" : "rgba(210,255,200,.5)";
      x.fillRect(p.x, p.y, p.r, p.r);
    }
    requestAnimationFrame(tick);
  })();
})();