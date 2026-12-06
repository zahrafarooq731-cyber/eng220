// ---- EDIT THIS LINE: paste your LinkedIn profile link between the quotes ----
const LINKEDIN_URL = "https://www.linkedin.com/in/zahra-farooq-12071a3b2/";
// -------------------------------------------------------------------------------
{
  document.querySelectorAll("[data-linkedin]").forEach(a => {
    if (LINKEDIN_URL) { a.href = LINKEDIN_URL; a.target = "_blank"; a.rel = "noopener"; }
    else { a.hidden = true; const w = a.closest("[data-linkedin-wrap]"); if (w) w.hidden = true; }
  });

  const mb = document.querySelector(".menu-btn"), nv = document.getElementById("mainnav");
  if (mb && nv) {
    mb.addEventListener("click", () => { const o = nv.classList.toggle("open"); mb.setAttribute("aria-expanded", o); mb.querySelector("b").textContent = o ? "Close" : "Menu"; });
    nv.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nv.classList.remove("open"); mb.setAttribute("aria-expanded", false); mb.querySelector("b").textContent = "Menu"; }));
  }
  document.querySelectorAll(".head, .banner").forEach(band => {
    const fx = document.createElement("div"); fx.className = "fx"; fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = '<div class="grid"></div><span class="halo a"></span><span class="halo b"></span>' + (band.classList.contains("banner") ? '<span class="ring r1"></span><span class="ring r2"></span>' : "");
    for (let k = 0; k < 16; k++) {
      const d = document.createElement("span"); d.className = "p";
      const sz = 1.5 + Math.random() * 2.5;
      d.style.cssText = "left:" + (Math.random() * 100) + "%;top:" + (20 + Math.random() * 75) + "%;width:" + sz + "px;height:" + sz + "px;animation-duration:" + (7 + Math.random() * 10) + "s;animation-delay:" + (-Math.random() * 12) + "s";
      fx.appendChild(d);
    }
    band.prepend(fx);
  });
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("in"));
  }
  setTimeout(() => items.forEach(el => el.classList.add("in")), 4000);

  const loadFrame = f => {
    const src = f.getAttribute("data-src"); f.removeAttribute("data-src");
    fetch(src.split("#")[0], { method: "HEAD" }).then(r => { if (!r.ok) throw 0; f.src = src; })
      .catch(() => { const m = document.createElement("p"); m.style.padding = "16px"; m.textContent = "This document hasn't been uploaded yet."; f.replaceWith(m); });
  };
  document.querySelectorAll(".drawer.open iframe[data-src]").forEach(loadFrame);
  document.querySelectorAll("a[data-pdf]").forEach(a => {
    if (location.protocol === "file:") return;
    fetch(a.getAttribute("href"), { method: "HEAD" }).then(r => { if (!r.ok) throw 0; }).catch(() => {
      const card = a.closest(".draft"); if (!card) return;
      const m = document.createElement("p"); m.className = "small"; m.textContent = "The final draft will be added here soon.";
      card.querySelector(".links").replaceWith(m);
    });
  });
  document.querySelectorAll("[data-open]").forEach(btn => {
    const d = document.getElementById(btn.getAttribute("data-open"));
    btn.addEventListener("click", () => {
      const f = d.querySelector("iframe[data-src]");
      if (f) {
        const src = f.getAttribute("data-src"); f.removeAttribute("data-src");
        fetch(src.split("#")[0], { method: "HEAD" }).then(r => { if (!r.ok) throw 0; f.src = src; })
          .catch(() => { const m = document.createElement("p"); m.style.padding = "16px"; m.textContent = "This document hasn't been uploaded yet."; f.replaceWith(m); });
      }
      const open = d.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.querySelector("span").textContent = open ? "Hide final draft" : "Read the final draft";
      if (open) setTimeout(() => d.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    });
  });

  const toc = document.querySelectorAll(".toc a");
  if (toc.length && "IntersectionObserver" in window) {
    const map = new Map([...toc].map(a => [a.getAttribute("href").slice(1), a]));
    const so = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) { toc.forEach(a => a.classList.remove("on")); const a = map.get(e.target.id); if (a) a.classList.add("on"); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    map.forEach((a, id) => { const s = document.getElementById(id); if (s) so.observe(s); });
  }
}
