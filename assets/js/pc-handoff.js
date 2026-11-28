/* ClearDesk IQ: phone-to-PC handoff.
   ClearDesk IQ installs on Windows PCs only. On a phone, a tap on any Microsoft Store
   button opens a sheet that lets the visitor send the direct Store link to themselves
   (email, text or copy) and open it later on their computer. Desktop visitors are not affected. */
(function () {
  var ua = navigator.userAgent || "";
  var isPhone = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)); // iPadOS reports as Mac
  if (!isPhone) return;

  var css = [
    ".pch-back{position:fixed;inset:0;background:rgba(16,39,63,.55);z-index:9998;display:flex;align-items:flex-end;justify-content:center}",
    ".pch-sheet{background:#fff;color:#13263a;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(16,39,63,.25);font:16px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;position:relative}",
    ".pch-sheet h2{margin:0 34px 6px 0;font-size:20px;line-height:1.25;color:#10273f}",
    ".pch-sheet p{margin:0 0 16px;color:#52647a}",
    ".pch-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;min-height:50px;margin:0 0 10px;border-radius:12px;border:0;font-family:inherit;font-size:17px;font-weight:700;line-height:1.2;text-decoration:none;cursor:pointer}",
    ".pch-main{background:#43e5c1;color:#10273f}",
    ".pch-alt{background:#f5f8fa;color:#10273f;border:1px solid #e2e8ee}",
    ".pch-x{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;background:transparent;font-size:26px;line-height:1;color:#52647a;cursor:pointer}",
    ".pch-anyway{display:block;text-align:center;margin-top:6px;font-size:14px;color:#52647a}",
    ".pch-ok{color:#0a7562;font-weight:600;text-align:center;min-height:20px;margin:2px 0 0;font-size:14px}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function withCid(href, cid) {
    var base = href.split("?")[0];
    return base + "?cid=" + cid;
  }

  function editionName(href) {
    return /9PFG9FDW352B/i.test(href) ? "ClearDesk IQ Restaurant" : "ClearDesk IQ";
  }

  function open(href) {
    var name = editionName(href);
    var mailLink = withCid(href, "phone-email");
    var textLink = withCid(href, "phone-text");
    var copyLink = withCid(href, "phone-copy");
    var subject = encodeURIComponent(name + " - open on my Windows PC");
    var mailBody = encodeURIComponent("Open this on your Windows PC to start the free trial:\n" + mailLink + "\n");
    var smsBody = encodeURIComponent(name + " - open on your Windows PC: " + textLink);
    var smsHref = /iPhone|iPad|iPod|Macintosh/i.test(ua) ? "sms:&body=" + smsBody : "sms:?body=" + smsBody;

    var back = document.createElement("div");
    back.className = "pch-back";
    back.innerHTML =
      '<div class="pch-sheet" role="dialog" aria-modal="true" aria-labelledby="pch-t">' +
      '<button class="pch-x" type="button" aria-label="Close">&times;</button>' +
      '<h2 id="pch-t">' + name + ' installs on a Windows PC</h2>' +
      '<p>Send yourself the link, then open it on your computer to start the free trial.</p>' +
      '<a class="pch-btn pch-main" href="mailto:?subject=' + subject + '&body=' + mailBody + '">Email me the link</a>' +
      '<a class="pch-btn pch-alt" href="' + smsHref + '">Text me the link</a>' +
      '<button class="pch-btn pch-alt pch-copy" type="button">Copy the link</button>' +
      '<div class="pch-ok" aria-live="polite"></div>' +
      '<a class="pch-anyway" href="' + href + '" rel="noopener">Open the Microsoft Store page anyway</a>' +
      "</div>";
    document.body.appendChild(back);

    function close() { if (back.parentNode) back.parentNode.removeChild(back); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector(".pch-x").addEventListener("click", close);
    back.querySelector(".pch-copy").addEventListener("click", function () {
      var ok = back.querySelector(".pch-ok");
      function done() { ok.textContent = "Link copied. Paste it into an email or note to yourself."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyLink).then(done, function () { window.prompt("Copy this link:", copyLink); });
      } else {
        window.prompt("Copy this link:", copyLink);
      }
    });
    back.querySelector(".pch-main").focus();
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="apps.microsoft.com/detail/"]') : null;
    if (!a || a.classList.contains("pch-anyway")) return;
    e.preventDefault();
    open(a.getAttribute("href"));
  }, true);
})();
