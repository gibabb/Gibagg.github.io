/* Medição de acessos (Google Analytics 4) só depois do aceite do visitante. */
(function () {
  var ID = "G-9S5EVXNXLX", KEY = "gg_cookies";
  if (document.querySelector('meta[name="gibagg-status"]')) return;
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
  var semcontagem = false;
  try { semcontagem = !!localStorage.getItem("semcontagem"); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });

  var carregado = false;
  function carregar() {
    if (carregado || semcontagem) return;
    carregado = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  }

  var css = ".ggck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:640px;margin:0 auto;background:#17335c;color:#f4f7fb;border:1px solid #6fb1e8;border-radius:14px;padding:14px 16px;font:14px/1.45 'Public Sans',Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)}" +
    ".ggck p{margin:0 0 10px}.ggck a{color:#d4a63a;text-decoration:underline}" +
    ".ggck .b{display:flex;gap:8px;flex-wrap:wrap}.ggck button{font:600 14px 'Public Sans',Arial,sans-serif;border-radius:10px;padding:9px 16px;cursor:pointer;min-height:40px}" +
    ".ggck .ok{background:#d4a63a;color:#0f2747;border:1px solid #d4a63a}.ggck .no{background:transparent;color:#f4f7fb;border:1px solid #6fb1e8}";
  function aviso() {
    if (document.getElementById("ggck")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div");
    d.className = "ggck"; d.id = "ggck"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Aviso de cookies");
    d.innerHTML = '<p>Uso o Google Analytics para saber quais artigos são lidos e melhorar o site. Ele só funciona se você aceitar, e você pode mudar de ideia quando quiser. <a href="privacidade.html">Saiba mais</a></p><div class="b"><button type="button" class="ok">Aceitar</button><button type="button" class="no">Recusar</button></div>';
    d.querySelector(".ok").onclick = function () { set("sim"); d.remove(); carregar(); };
    d.querySelector(".no").onclick = function () { set("nao"); d.remove(); };
    document.body.appendChild(d);
  }
  window.ggCookies = {
    estado: function () { return get(); },
    reabrir: function () { var x = document.getElementById("ggck"); if (x) x.remove(); aviso(); },
    revogar: function () { set("nao"); try { document.cookie.split(";").forEach(function (c) { var n = c.split("=")[0].trim(); if (n.indexOf("_ga") === 0) { document.cookie = n + "=;expires=Thu,01 Jan 1970 00:00:00 GMT;path=/;domain=." + location.hostname.replace(/^www\./, ""); document.cookie = n + "=;expires=Thu,01 Jan 1970 00:00:00 GMT;path=/"; } }); } catch (e) {} window["ga-disable-" + ID] = true; }
  };

  function iniciar() {
    var v = get();
    if (v === "sim") carregar(); else if (v !== "nao" && !semcontagem) aviso();
  }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
})();
