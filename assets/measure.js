/* The measurement question and Google Analytics 4, on tuktukvpn.github.io.
   Nothing from Google is loaded, sent or stored before a yes, after a no, or when the browser sends Do Not Track or
   Global Privacy Control. The answer stays in this browser's local storage for 180 days. Ad signals are always denied.
   GA4 receives: the page address (only the utm_* values of its query are kept), the origin of the site you came from,
   how far you scrolled (50 % and 90 %), and what gtag.js itself adds: visitor and session ids, browser and device
   details. "Measurement settings" at the foot of every page changes the answer. */
(function () {
  "use strict";
  var GA_ID = "G-QVF3T2E7JN";
  var HOST = "tuktukvpn.github.io";
  var KEY = "ttvg_consent_v1";
  var TTL = 180 * 86400000;
  var UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1";
  var answer = null; // { ga: true | false, t: time } or null: not asked yet
  var on = false, booted = false, banner = null, marks = [50, 90];

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && typeof saved.ga === "boolean" && typeof saved.t === "number" && Date.now() - saved.t < TTL) return saved;
      if (saved) localStorage.removeItem(KEY);
    } catch (e) { /* storage blocked: ask again next visit */ }
    return null;
  }
  function save(yes) {
    answer = { ga: yes, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(answer)); } catch (e) { /* this page only */ }
  }

  function gtag() { window.dataLayer.push(arguments); } // gtag.js needs the Arguments object itself
  function signals(analytics) {
    return { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: analytics };
  }
  // a campaign value: plain words only; anything that could be an address or an encoded one is dropped
  function clean(value) {
    if (!value || /[@%]|:\/\//.test(value.normalize("NFKC"))) return "";
    return value.replace(/[^A-Za-z0-9 ._~|:,()-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 100);
  }
  function address() {
    var query = new URLSearchParams(location.search), kept = [];
    UTM.forEach(function (k) { var v = clean(query.get(k)); if (v) kept.push(k + "=" + encodeURIComponent(v)); });
    return location.origin + location.pathname + (kept.length ? "?" + kept.join("&") : "");
  }
  function referrer() {
    try { var r = new URL(document.referrer); return /^https?:$/.test(r.protocol) ? r.origin + "/" : ""; } catch (e) { return ""; }
  }
  function track(name, params) {
    if (!on) return;
    params.send_to = GA_ID;
    gtag("event", name, params);
  }

  function start() { // once per page
    if (booted || location.protocol !== "https:" || location.hostname !== HOST) return;
    booted = true;
    var page = { page_location: address(), page_referrer: referrer(), page_title: document.title };
    window["ga-disable-" + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    gtag("consent", "default", signals("denied"));
    gtag("consent", "update", signals("granted"));
    gtag("set", "ads_data_redaction", true);
    gtag("js", new Date());
    gtag("config", GA_ID, Object.assign({
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: HOST,
      // gtag renews its cookies at every hit: the time left, so that they end with the answer
      cookie_expires: Math.max(1, Math.floor((answer.t + TTL - Date.now()) / 1000))
    }, page));
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.append(script);
    window.addEventListener("scroll", scrolled, { passive: true });
    on = true;
    track("page_view", Object.assign({ content_group: "github-guide", page_lang: document.documentElement.lang }, page));
  }
  function scrolled() {
    var seen = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
    while (on && marks.length && seen >= marks[0]) track("scroll", { percent_scrolled: marks.shift() });
  }
  function stop() {
    var running = on;
    on = false;
    window["ga-disable-" + GA_ID] = true;
    if (running) {
      gtag("consent", "update", signals("denied"));
      // gtag holds events for up to 5 s and sends them even when disabled: from here this page reaches no other host
      var block = document.createElement("meta");
      block.httpEquiv = "Content-Security-Policy";
      block.content = "script-src 'self'; connect-src 'none'; img-src 'self' data:";
      document.head.append(block);
    }
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      ["", "; domain=" + HOST].forEach(function (domain) { document.cookie = name + "=; path=/; max-age=0" + domain; });
    });
  }

  function el(tag, props, children) {
    var node = Object.assign(document.createElement(tag), props);
    node.append.apply(node, children || []);
    return node;
  }
  function choose(yes) {
    save(yes);
    var again = yes && booted && !on; // yes after a no on this page: gtag starts afresh with a reload
    apply();
    banner.hidden = true;
    if (again) location.reload();
  }
  function ask() {
    if (!banner) {
      banner = el("section", { className: "consent" }, [
        el("p", {}, [
          el("strong", { textContent: "Measurement" }), " May we use Google Analytics to measure your visit to these guides? " +
          "If you accept, it sets cookies in this browser and receives which page you opened, how far you scrolled and which site or campaign brought you. ",
          el("a", { href: "#measurement", textContent: "What is measured" })
        ]),
        el("div", { className: "consent-actions" }, [
          el("button", { type: "button", className: "btn btn-secondary", textContent: "Accept", onclick: function () { choose(true); } }),
          el("button", { type: "button", className: "btn btn-secondary", textContent: "Decline", onclick: function () { choose(false); } })
        ])
      ]);
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", "Measurement");
      document.body.append(banner);
    }
    banner.hidden = false;
  }

  function apply() {
    try {
      if (!signal && answer && answer.ga) start(); else stop();
    } catch (e) { on = false; /* measurement never breaks the page */ }
  }
  function sync() {
    answer = signal ? null : read();
    apply();
    if (!signal && !answer) ask(); else if (banner) banner.hidden = true;
  }

  var place = document.getElementById("measurement");
  if (place) place.append(" ", signal
    ? el("span", { textContent: "Your browser asks not to be tracked, so nothing is measured." })
    : el("button", { type: "button", className: "consent-again", textContent: "Measurement settings", onclick: ask }));

  // gtag adds _gl (its client id) to links to tuktukvpn.com on mousedown: taken off again before the link is followed
  ["click", "auxclick", "contextmenu"].forEach(function (type) {
    window.addEventListener(type, function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.href.indexOf("_gl=") < 0) return;
      var u = new URL(a.href);
      u.searchParams.delete("_gl");
      a.href = u.toString();
    });
  });

  sync();
  // answered in another tab, also while this page sat in the back/forward cache
  window.addEventListener("storage", function (e) { if (e.key === KEY || e.key === null) sync(); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) sync(); });
})();
