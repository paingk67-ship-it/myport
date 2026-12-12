/* main.js — builds the page from SITE (config.js). You rarely need to edit this. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var S = SITE;

  // Safe element builder: text is never parsed as HTML.
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]); });
    [].concat(kids == null ? [] : kids).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function btn(text, href, cls, ext) {
    var a = el("a", { class: "btn " + (cls || ""), href: href }, text);
    if (ext) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function list(items, cls) { return el("ul", { class: cls || "" }, items.map(function (t) { return el("li", {}, t); })); }
  function socials(node) {
    var out = [];
    if (S.github) out.push(btn2("GitHub", S.github, true));
    if (S.linkedin) out.push(btn2("LinkedIn", S.linkedin, true));
    if (S.email) out.push(btn2("Email", "mailto:" + S.email, false));
    out.forEach(function (a) { node.appendChild(a); });
  }
  function btn2(text, href, ext) {
    var a = el("a", { href: href }, text);
    if (ext) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  document.documentElement.classList.add("js");

  // ---- Hero ----
  $("brand").textContent = S.name;
  $("headline").textContent = S.headline;
  $("intro").textContent = S.intro;
  $("statement").textContent = S.statement;
  if (S.availability && S.availability.show) $("availability").textContent = S.availability.text; else $("availability").remove();
  S.titles.concat([S.location]).forEach(function (t) { $("titles").appendChild(el("li", {}, t)); });
  var act = $("heroActions");
  act.appendChild(btn("Explore My Work", "#projects", "dark"));
  if (S.resume) { var cv = btn("Download My CV", S.resume, ""); cv.setAttribute("download", ""); act.appendChild(cv); }
  act.appendChild(btn("Contact Me", "#contact", ""));
  S.heroTech.forEach(function (t) { $("heroTech").appendChild(el("li", {}, t)); });
  socials($("heroSocials"));

  // Photo with graceful fallback to initials if the image URL fails
  var fi = $("frameImg");
  function monogram() {
    fi.textContent = "";
    fi.appendChild(el("span", { class: "mono", "aria-hidden": "true" }, S.name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("")));
  }
  if (S.photo) {
    var img = el("img", { src: S.photo, alt: S.photoAlt, width: "440", height: "550", fetchpriority: "high", referrerpolicy: "no-referrer" });
    img.addEventListener("error", monogram);
    fi.appendChild(img);
  } else monogram();
  [["chip1", 0], ["chip2", 1]].forEach(function (p) {
    var c = S.chips[p[1]], n = $(p[0]);
    if (!c) { n.remove(); return; }
    n.appendChild(el("small", {}, c.label)); n.appendChild(el("strong", {}, c.value));
  });

  // ---- About / Skills ----
  $("aboutLead").textContent = S.aboutLead;
  S.about.forEach(function (p) { $("aboutText").appendChild(el("p", {}, p)); });
  S.aboutFacts.forEach(function (f) {
    $("aboutFacts").appendChild(el("div", {}, [el("dt", {}, f.label), el("dd", {}, f.value)]));
  });
  $("objective").textContent = S.objective;
  S.skills.forEach(function (g) {
    $("skillList").appendChild(el("div", { class: "skill reveal" }, [el("h3", {}, g.category), list(g.items)]));
  });

  // ---- Projects: filter + details dialog ----
  var dlg = $("projectDialog");
  function openProject(p) {
    var actions = el("div", { class: "actions" });
    if (p.liveDemo) actions.appendChild(btn("Live Demo", p.liveDemo, "dark", true));
    if (p.repo) actions.appendChild(btn("GitHub Repository", p.repo, p.liveDemo ? "" : "dark", true));
    if (p.details) actions.appendChild(btn("Project Details", p.details, p.liveDemo || p.repo ? "" : "dark", true));
    var body = el("div", { class: "modal-body" }, [
      el("span", { class: "cat" }, p.category || "Project"),
      el("h3", { id: "dlgTitle" }, p.name),
      el("p", { class: "desc" }, p.description),
      el("div", {}, [el("h4", {}, "Key highlights"), list(p.highlights, "hl")]),
      el("div", {}, [el("h4", {}, "Technologies"), list(p.tech, "tags")]),
    ]);
    if (actions.children.length) body.appendChild(actions);
    var box = $("dlgBody"); box.textContent = "";
    box.appendChild(body);
    if (typeof dlg.showModal === "function") { dlg.showModal(); document.documentElement.style.overflow = "hidden"; dlg.scrollTop = 0; }
    else { var u = p.liveDemo || p.repo || p.details; if (u) window.open(u, "_blank", "noopener"); }
  }
  dlg.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  $("dlgClose").addEventListener("click", function () { dlg.close(); });

  var activeCat = "All";
  function renderProjects() {
    var box = $("projectList"); box.textContent = "";
    S.projects.forEach(function (p) {
      if (activeCat !== "All" && p.category !== activeCat) return;
      var featured = p.featured && activeCat === "All";
      var open = el("button", { class: "card-open", type: "button", "aria-haspopup": "dialog" }, p.name);
      open.addEventListener("click", function () { openProject(p); });
      var body = el("div", { class: "card-body" }, [
        el("div", { class: "card-meta" }, [
          el("span", { class: "cat" }, p.category || "Project"),
          el("span", { class: "card-number" }, String(S.projects.indexOf(p) + 1).padStart(2, "0")),
        ]),
        el("h3", {}, open),
        el("p", { class: "desc" }, p.description),
        list(p.tech.slice(0, 4), "tags"),
        el("span", { class: "more", "aria-hidden": "true" }, "View details"),
      ]);
      box.appendChild(el("article", { class: "card in" + (featured ? " featured" : "") }, body));
    });
  }
  var cats = ["All"];
  S.projects.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
  cats.forEach(function (c) {
    var b = el("button", { class: "filter", type: "button", "aria-pressed": String(c === "All") }, c);
    b.addEventListener("click", function () {
      activeCat = c;
      [].forEach.call($("filters").children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      renderProjects();
    });
    $("filters").appendChild(b);
  });
  renderProjects();

  // ---- Timeline ----
  S.timeline.forEach(function (t, index) {
    $("timeline").appendChild(el("li", { class: "timeline-item reveal" }, [
      el("span", { class: "timeline-count", "aria-hidden": "true" }, String(index + 1).padStart(2, "0")),
      el("div", { class: "timeline-card" }, [
        el("span", { class: "when" }, t.period),
        el("h3", {}, t.title),
        el("p", { class: "timeline-place" }, t.place),
        t.text ? el("p", { class: "timeline-description" }, t.text) : "",
      ]),
    ]));
  });

  // ---- Contact / footer ----
  socials($("contactSocials")); socials($("footSocials"));
  if (S.email) { $("fallback").appendChild(document.createTextNode("Reach me at: ")); $("fallback").appendChild(el("a", { href: "mailto:" + S.email }, S.email)); }
  $("footer").textContent = "© " + new Date().getFullYear() + " " + S.name;

  // ---- Mobile menu ----
  var burger = $("burger"), menu = $("menu");
  function setMenu(open) { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // ---- Active link + reveal ----
  if ("IntersectionObserver" in window) {
    var links = [].slice.call(menu.querySelectorAll("a"));
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); }); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { so.observe(s); });
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(function (n) { ro.observe(n); });
  } else document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });

  // ---- Contact form: EmailJS REST API ----
  var form = $("form"), sendBtn = $("send"), statusEl = $("status"), sending = false;
  var msgs = { name: "Please enter your full name.", email: "Please enter a valid email address.", subject: "Please enter a subject.", message: "Please enter a message." };
  function validate() {
    var ok = true;
    Object.keys(msgs).forEach(function (k) {
      var i = $("f-" + k), v = i.value.trim();
      var bad = !v || (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      i.setAttribute("aria-invalid", String(bad)); $("e-" + k).textContent = bad ? msgs[k] : "";
      if (bad) ok = false;
    });
    return ok;
  }
  function status(m, k) { statusEl.textContent = m; statusEl.className = "status " + (k || ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    status("");
    if (!validate()) { status("Please fix the highlighted fields.", "bad"); return; }
    var c = S.emailjs;
    if (!c.publicKey || !c.serviceId || !c.templateId) { status("The contact form is not configured yet. Please use the email link.", "bad"); return; }
    var v = { name: $("f-name").value.trim(), email: $("f-email").value.trim(), subject: $("f-subject").value.trim(), message: $("f-message").value.trim() };
    sending = true; sendBtn.disabled = true; sendBtn.textContent = "Sending…";
    fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: c.serviceId, template_id: c.templateId, user_id: c.publicKey,
        // Both naming styles are sent so any EmailJS template variables work.
        template_params: {
          from_name: v.name, reply_to: v.email, subject: v.subject, message: v.message,
          name: v.name, email: v.email, title: v.subject,
        },
      }),
    }).then(function (r) {
      if (r.ok) { form.reset(); status("Message sent. Thank you, I will reply soon.", "ok"); return; }
      return r.text().then(function (t) { console.warn("EmailJS error:", r.status, t); throw new Error(t); });
    }).catch(function () {
      status("Message could not be sent. Please try again or email me directly.", "bad");
    }).then(function () { sending = false; sendBtn.disabled = false; sendBtn.textContent = "Send message"; });
  });
})();
