/* Configuración de la oferta Semana Lista [US/Latam, USD].
   Cambia solo estos valores cuando lleguen (Operador Cakto / Gestor de Tráfego). */
window.PC_CONFIG = {
  // Checkout Cakto (https://pay.cakto.com.br/<offer_id>)
  CHECKOUT_PRINCIPAL: "https://pay.cakto.com.br/rjbjnnw",   // Semana Lista US$ 9,97 (con los 4 bumps)
  CHECKOUT_ESENCIAL: "https://pay.cakto.com.br/7x4rxqg",    // Back redirect: Semana Lista Esencial US$ 6,97 (popup en el panel Cakto)
  // Upsells/downsells 1 clic: offer-id de la Cakto (botones cakto-upsell-buttons)
  U1_OFFER_ID: "39pg9rj",          // Primeras Cucharadas US$ 14,97
  D1_OFFER_ID: "amcpcfm",          // Primeras Cucharadas Esencial US$ 7,97
  U2_OFFER_ID: "36yhi7j",          // Menú familiar 30 días US$ 12,97
  D2_OFFER_ID: "4n3v354",          // Menú familiar 15 días US$ 6,97
  // Pixel de Meta (ID numérico, solo cuando el Gestor de Tráfego lo pase)
  META_PIXEL_ID: "977319025165177",
  EMAIL: "suporte@gestaltcrm.com.br"
};

(function () {
  var C = window.PC_CONFIG;
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"];
  // Guarda las UTMs (formato nombre|id) de la primera visita para pasarlas al checkout y al funil
  try {
    var q = new URLSearchParams(location.search), saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("sl_utm") || "{}"); } catch (e) {}
    KEYS.forEach(function (k) { if (q.get(k)) saved[k] = q.get(k); });
    sessionStorage.setItem("sl_utm", JSON.stringify(saved));
    window.PC_UTM = saved;
  } catch (e) { window.PC_UTM = {}; }

  function withUtm(url, extra) {
    if (!url) return url;
    try {
      var u = new URL(url, location.href), all = Object.assign({}, window.PC_UTM, extra || {});
      Object.keys(all).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, all[k]); });
      return u.toString();
    } catch (e) { return url; }
  }
  window.PC_withUtm = withUtm;

  // Pixel de Meta (solo con ID configurado). PageView en todas las pantallas.
  // Código base do pixel (init + PageView) fica inline no <head> de cada página.
  // Dispara o evento e só então segue para o checkout (dá tempo do pixel enviar)
  window.PC_goCheckout = function (ev, a) {
    if (!window.fbq || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button > 0 || a.target === "_blank") return;
    ev.preventDefault(); var h = a.href, done = false;
    function go() { if (!done) { done = true; location.href = h; } }
    setTimeout(go, 350);
  };
  window.PC_track = function (ev, data) { if (window.fbq) fbq('track', ev, data || {}); };
  window.PC_trackCustom = function (ev, data) { if (window.fbq) fbq('trackCustom', ev, data || {}); };

  document.addEventListener("DOMContentLoaded", function () {
    // Botones de checkout: data-checkout="PRINCIPAL" | "ESENCIAL"
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      var key = a.getAttribute("data-checkout"), url = C["CHECKOUT_" + key];
      if (url) a.href = withUtm(url);
      a.addEventListener("click", function (ev) {
        var v = a.getAttribute("data-value");
        window.PC_track("InitiateCheckout", { value: parseFloat(v || "0"), currency: "USD", content_name: "Semana Lista " + key });
        if (key === "PRINCIPAL") { try { sessionStorage.setItem("sl_went_checkout", "1"); } catch (e) {} }
        if (!url) { ev.preventDefault(); alert("Checkout en configuración (CHECKOUT_" + key + ")."); }
        else window.PC_goCheckout(ev, a);
      });
    });
    // Links internos del funil llevan las UTMs
    document.querySelectorAll("a[data-keep-utm]").forEach(function (a) { a.href = withUtm(a.getAttribute("href")); });
    // Botones 1 clic de la Cakto: <div data-upsell="U1" data-label="..." data-accept="/u2/" data-reject="/d1/">
    var box = document.querySelector("[data-upsell]");
    if (box) {
      var k = box.getAttribute("data-upsell"), id = C[k + "_OFFER_ID"], rej = new URL(withUtm(box.getAttribute("data-reject")), location.href).toString();
      var type = k.charAt(0) === "U" ? "upsell" : "downsell";
      var acc = box.getAttribute("data-accept"); acc = acc ? new URL(withUtm(acc), location.href).toString() : "members_area";
      if (id) {
        box.innerHTML = '<cakto-upsell-buttons><cakto-upsell-accept bg-color="#D9472B" text-color="#ffffff" upsell-accept-url="' + acc + '" offer-id="' + id + '" app-base-url="https://app.cakto.com.br" offer-type="' + type + '" upsell-reject-url="' + rej + '">' + box.getAttribute("data-label") + '</cakto-upsell-accept><cakto-upsell-reject upsell-reject-url="' + rej + '">No, gracias</cakto-upsell-reject></cakto-upsell-buttons>';
        var s = document.createElement("script"); s.src = "https://caktoscripts.nyc3.cdn.digitaloceanspaces.com/upsell.js"; document.body.appendChild(s);
        var nao = document.querySelector(".nao"); if (nao) nao.style.display = "none";
      } else {
        box.innerHTML = '<a class="btn" href="#" onclick="alert(\'Botón 1 clic en configuración (' + k + '_OFFER_ID).\');return false">' + box.getAttribute("data-label") + '</a>';
      }
    }
  });
})();
