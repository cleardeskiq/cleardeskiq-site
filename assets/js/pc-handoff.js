/* ClearDesk IQ: phone-to-PC handoff (v2, 2026-12-08).
   ClearDesk IQ installs on Windows PCs only. On a phone, a tap on any Microsoft Store
   button opens a sheet: type your email and we send the link (EmailJS), or text/copy it,
   or type the short address on the PC. Every step is counted with one small notice email
   to our own inbox (template_phonetap; no visitor email address is ever included).
   Desktop visitors are not affected. */
(function () {
  if (window.__cdPch) return;
  window.__cdPch = 1;
  var ua = navigator.userAgent || "";
  var isPhone = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)); // iPadOS reports as Mac
  if (!isPhone) return;
  document.documentElement.classList.add("is-phone");

  var EJ = { service: "service_63tv5yn", user: "wUxOsBHEzAOqSyB4V", link: "template_skidrxp", tap: "template_phonetap" };

  function source() {
    var q = location.search || "", r = document.referrer || "";
    var m = q.match(/[?&](?:utm_source|src|cid)=([^&]+)/i);
    if (m) return decodeURIComponent(m[1]).slice(0, 40);
    if (/tiktok/i.test(r)) return "tiktok";
    if (/facebook|fb\.|instagram/i.test(r)) return "meta";
    if (/youtube|youtu\.be/i.test(r)) return "youtube";
    if (/pinterest/i.test(r)) return "pinterest";
    if (/google|bing|duckduckgo/i.test(r)) return "search";
    return r ? r.replace(/^https?:\/\//, "").split("/")[0].slice(0, 40) : "direct";
  }
  // Remember where the visitor came from for the whole visit (TikTok in-app browser keeps the referrer only on the first page).
  try { if (!sessionStorage.getItem("cdSrc")) sessionStorage.setItem("cdSrc", source()); } catch (e) {}
  function src() { try { return sessionStorage.getItem("cdSrc") || source(); } catch (e) { return source(); } }

  // Count a step once per visit: one notice email to our inbox, nothing personal in it.
  function log(event, edition) {
    var key = "cdLog:" + event + ":" + edition;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch (e) {}
    var detail = "event=" + event + " | edition=" + edition + " | source=" + src() +
      " | page=" + location.pathname + " | device=" + (/iPhone|iPad|iPod|Macintosh/i.test(ua) ? "iOS" : /Android/i.test(ua) ? "Android" : "other");
    try {
      fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
        body: JSON.stringify({ service_id: EJ.service, template_id: EJ.tap, user_id: EJ.user,
          template_params: { title: event + " (" + edition + ", " + src() + ")", name: "ClearDesk site", message: detail, time: new Date().toISOString(), email: "" } })
      }).catch(function () {});
    } catch (e) {}
  }

  var css = [
    ".pch-back{position:fixed;inset:0;background:rgba(16,39,63,.55);z-index:9998;display:flex;align-items:flex-end;justify-content:center}",
    ".pch-sheet{background:#fff;color:#13263a;width:100%;max-width:480px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(16,39,63,.25);font:16px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;position:relative;box-sizing:border-box}",
    ".pch-sheet h2{margin:0 34px 6px 0;font-size:20px;line-height:1.25;color:#10273f}",
    ".pch-sheet p{margin:0 0 14px;color:#52647a}",
    ".pch-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;min-height:50px;margin:0 0 10px;border-radius:12px;border:0;font-family:inherit;font-size:17px;font-weight:700;line-height:1.2;text-decoration:none;cursor:pointer}",
    ".pch-main{background:#43e5c1;color:#10273f}",
    ".pch-alt{background:#f5f8fa;color:#10273f;border:1px solid #e2e8ee}",
    ".pch-in{width:100%;box-sizing:border-box;min-height:50px;margin:0 0 10px;padding:0 14px;border:1px solid #c9d4de;border-radius:12px;font:inherit;font-size:17px}",
    ".pch-x{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;background:transparent;font-size:26px;line-height:1;color:#52647a;cursor:pointer}",
    ".pch-or{text-align:center;color:#52647a;font-size:14px;margin:4px 0 2px}",
    ".pch-url{text-align:center;font-weight:800;font-size:22px;color:#10273f;margin:0 0 12px;letter-spacing:.2px}",
    ".pch-steps{margin:6px 0 10px;padding:12px 14px 12px 32px;background:#f5f8fa;border-radius:12px;color:#13263a;font-size:15px}",
    ".pch-steps li{margin:2px 0}",
    ".pch-anyway{display:block;text-align:center;margin-top:6px;font-size:14px;color:#52647a}",
    ".pch-ok{font-weight:600;text-align:center;min-height:20px;margin:0 0 8px;font-size:14px;color:#0a7562}",
    ".pch-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function withCid(href, cid) { return href.split("?")[0] + "?cid=" + cid; }
  function isRest(href) { return /9PFG9FDW352B/i.test(href); }

  function open(href) {
    var rest = isRest(href);
    var name = rest ? "ClearDesk IQ Restaurant" : "ClearDesk IQ";
    var ed = rest ? "restaurant" : "contractor";
    var short = rest ? "cleardeskiq.com/pcr" : "cleardeskiq.com/pc";
    var mailLink = withCid(href, "phone-email");
    var textLink = withCid(href, "phone-text");
    var copyLink = withCid(href, "phone-copy");
    var smsBody = encodeURIComponent(name + ", open on your Windows PC: " + textLink);
    var smsHref = /iPhone|iPad|iPod|Macintosh/i.test(ua) ? "sms:&body=" + smsBody : "sms:?body=" + smsBody;
    log("sheet-open", ed);

    var back = document.createElement("div");
    back.className = "pch-back";
    back.innerHTML =
      '<div class="pch-sheet" role="dialog" aria-modal="true" aria-labelledby="pch-t">' +
      '<button class="pch-x" type="button" aria-label="Close">&times;</button>' +
      '<h2 id="pch-t">' + name + ' installs on a Windows PC</h2>' +
      '<p>Phones can\'t install it. Send yourself the link and open it on your computer.</p>' +
      '<form class="pch-f" novalidate>' +
      '<input class="pch-in" type="email" inputmode="email" autocomplete="email" placeholder="Your email" aria-label="Your email" required>' +
      '<div class="pch-hp" aria-hidden="true"><input tabindex="-1" autocomplete="off" class="pch-hpi"></div>' +
      '<button class="pch-btn pch-main pch-send" type="submit">Email me the link</button>' +
      '</form>' +
      '<div class="pch-ok" aria-live="polite"></div>' +
      '<a class="pch-btn pch-alt pch-text" href="' + smsHref + '">Text me the link</a>' +
      '<button class="pch-btn pch-alt pch-copy" type="button">Copy the link</button>' +
      '<div class="pch-or">or on your computer, type</div>' +
      '<div class="pch-url">' + short + '</div>' +
      '<ol class="pch-steps"><li>On your PC, open the link (or type ' + short + ').</li>' +
      '<li>On the Microsoft Store page, click <b>Free trial</b>.</li>' +
      '<li>Open ' + name + ' from the Start menu.</li></ol>' +
      '<p style="font-size:15px;font-weight:800;margin:0 0 4px;text-align:center;color:#10273f">NO SUBSCRIPTION. Pay $79.99 once, the software is yours to keep.</p><p style="font-size:13px;margin:0 0 6px;text-align:center">Free trial first. Windows 10 or 11.</p>' +
      '<a class="pch-anyway" href="' + href + '" rel="noopener">Open the Microsoft Store page anyway</a>' +
      "</div>";
    document.body.appendChild(back);

    var ok = back.querySelector(".pch-ok");
    function say(t, bad) { ok.style.color = bad ? "#b3261e" : "#0a7562"; ok.textContent = t; }
    function close() { if (back.parentNode) back.parentNode.removeChild(back); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector(".pch-x").addEventListener("click", close);
    back.querySelector(".pch-text").addEventListener("click", function () { log("text-link", ed); });
    back.querySelector(".pch-anyway").addEventListener("click", function () { log("store-anyway", ed); });
    back.querySelector(".pch-copy").addEventListener("click", function () {
      log("copy-link", ed);
      function done() { say("Link copied. Paste it into an email or note to yourself."); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyLink).then(done, function () { window.prompt("Copy this link:", copyLink); });
      } else { window.prompt("Copy this link:", copyLink); }
    });
    var sent = 0;
    back.querySelector(".pch-f").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = back.querySelector(".pch-in").value.trim(), sb = back.querySelector(".pch-send");
      if (back.querySelector(".pch-hpi").value) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { say("Please check the email address.", 1); return; }
      if (sent >= 2) { say("Already sent. Check your inbox (and spam).", 1); return; }
      sb.disabled = true; sb.textContent = "Sending...";
      fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_id: EJ.service, template_id: EJ.link, user_id: EJ.user,
          template_params: { to_email: em, edition: name, link: mailLink, short: short } })
      }).then(function (r) {
        if (!r.ok) throw 0;
        sent++; sb.textContent = "Sent"; say("Sent! Open that email on your PC.");
        log("email-sent", ed);
      }).catch(function () {
        sb.disabled = false; sb.textContent = "Email me the link";
        say("Opening your email app instead...");
        log("email-failed", ed);
        location.href = "mailto:" + encodeURIComponent(em) + "?subject=" + encodeURIComponent(name + " link for your PC") +
          "&body=" + encodeURIComponent("Open this on your Windows PC: " + mailLink + "  (or type " + short + ")");
      });
    });
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="apps.microsoft.com/detail/"]') : null;
    if (!a || a.classList.contains("pch-anyway")) return;
    e.preventDefault();
    open(a.getAttribute("href"));
  }, true);

  // Count phone visitors who arrive from social video (to see how many TikTok viewers reach the site at all).
  var s0 = src();
  if (/tiktok|meta|youtube|pinterest/.test(s0)) log("landing", s0);
})();
