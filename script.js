(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const cls = ["kw", "se", "hy"];

  // Mobile menu
  const btn = $("menuBtn"), links = $("links");
  btn.addEventListener("click", () => { const o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  links.addEventListener("click", () => { links.classList.remove("open"); btn.setAttribute("aria-expanded", false); });

  // Methodology wording + flag
  $("reviewText").textContent = SITE.reviewText;
  if (SITE.reviewFlag.show) { const f = $("reviewFlag"); f.hidden = false; f.textContent = SITE.reviewFlag.text; }

  // Paper button
  if (SITE.paperUrl) { const p = $("paperBtn"); p.href = SITE.paperUrl; p.target = "_blank"; p.rel = "noopener"; }

  // Grouped bar chart (axis starts at 0, max 1.0)
  const chart = $("chart");
  SITE.metrics.forEach((m) => {
    const g = el("div", "group"), bars = el("div", "bars");
    SITE.results[m].forEach((v, i) => {
      const b = el("div", "bar " + cls[i]); b.style.setProperty("--h", (v * 100) + "%");
      b.appendChild(el("span", "val", v.toFixed(3)));
      b.title = SITE.methods[i] + ": " + v.toFixed(4);
      bars.appendChild(b);
    });
    g.appendChild(bars); g.appendChild(el("div", "glabel", m)); chart.appendChild(g);
  });

  // Results table
  const t = $("resultsTable");
  t.appendChild(el("caption", "", "Mean scores, primary dataset (24 evaluable profiles)"));
  const head = el("tr"); ["Metric"].concat(SITE.methods).forEach((h) => { const c = el("th", "", h); c.scope = "col"; head.appendChild(c); });
  t.appendChild(head);
  SITE.metrics.forEach((m) => {
    const r = el("tr"); const th = el("th", "", m); th.scope = "row"; r.appendChild(th);
    const vals = SITE.results[m], max = Math.max.apply(null, vals);
    vals.forEach((v) => r.appendChild(el("td", v === max ? "best" : "", v.toFixed(4))));
    t.appendChild(r);
  });

  // Benchmark bars
  SITE.benchmark.forEach((b, i) => {
    const row = el("div", "hrow"); row.appendChild(el("span", "hname", b.method));
    const track = el("div", "track"), fill = el("div", "fill " + cls[i]); fill.style.setProperty("--w", (b.value * 100) + "%");
    track.appendChild(fill); row.appendChild(track); row.appendChild(el("span", "hval", b.value.toFixed(4)));
    $("benchChart").appendChild(row);
  });

  // Timeline
  SITE.deliverables.slice().sort((a, b) => b.week - a.week).forEach((d) => {
    const li = el("li", "tl"), card = el("div", "card");
    const top = el("div", "tltop"); top.appendChild(el("span", "tag", "Week " + d.week));
    if (d.date) top.appendChild(el("span", "date", d.date));
    card.appendChild(top); card.appendChild(el("h3", "", d.title)); card.appendChild(el("p", "", d.description));
    card.appendChild(action(d.pdf, "View PDF", "PDF coming soon")); li.appendChild(card); $("timeline").appendChild(li);
  });

  // Resources
  SITE.resources.forEach((r) => {
    const c = el("article", "card"); c.appendChild(el("h3", "", r.title)); c.appendChild(el("p", "", r.description));
    c.appendChild(action(r.url, r.label, "Placeholder: not yet available")); $("resourceGrid").appendChild(c);
  });

  // Team
  SITE.team.forEach((p) => {
    const c = el("article", "card person");
    if (p.photo) { const i = el("img"); i.src = p.photo; i.alt = p.name; i.loading = "lazy"; c.appendChild(i); }
    else c.appendChild(el("div", "avatar", p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")));
    c.appendChild(el("h3", "", p.name)); c.appendChild(el("p", "role", p.role));
    if (p.bio) c.appendChild(el("p", "", p.bio));
    if (p.email) { const a = el("a", "", p.email); a.href = "mailto:" + p.email; c.appendChild(a); }
    if (p.link) { const a = el("a", "", "Profile"); a.href = p.link; a.target = "_blank"; a.rel = "noopener"; c.appendChild(a); }
    $("teamGrid").appendChild(c);
  });
  const m = SITE.mentor; $("mentor").innerHTML = "";
  $("mentor").appendChild(el("h3", "", m.role + ": " + m.name)); $("mentor").appendChild(el("p", "", m.affiliation));

  function action(url, label, emptyLabel) {
    if (!url) { const s = el("span", "btn off", emptyLabel); s.setAttribute("aria-disabled", "true"); return s; }
    const a = el("a", "btn small", label); a.href = url;
    if (/^https?:/.test(url) || /\.pdf$/i.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  // Animate bars when visible
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.3 }) : null;
  [chart, $("benchChart")].forEach((n) => io ? io.observe(n) : n.classList.add("in"));
})();
