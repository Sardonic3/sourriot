/* ============================================================
   SOUR RIOT — app.js
   Cart, cartoon illustrations, and progressive enhancements.
   ============================================================ */
(function () {
  "use strict";

  // ---- EDIT THESE TWO BEFORE LAUNCH ----------------------------------------
  var WHATSAPP = "919999999999";   // your number, country code, no +
  var RAZORPAY_KEY = "rzp_test_XXXX"; // your Razorpay key id
  // --------------------------------------------------------------------------

  // ---- product catalogue (cart + modal detail) ----------------------------
  var PRODUCTS = {
    "dill-dogg": { no: "001", name: "Dill Dogg", sub: "Pickled Gherkins", price: 249, size: "250ml", color: "#A8E063", badge: "THE OG", heat: 0,
      desc: "The one that started the riot. Crisp Indian gherkins brined in a clean dill solution. Snap on first bite, tang that lingers, zero regrets.",
      charges: ["Tangy", "Dill-forward", "Crisp AF"], pairs: ["Burgers", "Cheese boards", "Straight from the jar at 2am"] },
    "hot-mess": { no: "002", name: "Hot Mess", sub: "Pickled Jalapeños", price: 299, size: "250ml", color: "#FF4E27", badge: "MOST WANTED", heat: 3,
      desc: "Chaos in a jar. Fresh jalapeños pickled at their peak, bringing a slow-burn heat that'll ruin every meal you've had before this.",
      charges: ["Fiery", "Bright acid", "Slow burn"], pairs: ["Tacos", "Nachos", "Pizza", "Literally everything"] },
    "the-don": { no: "003", name: "The Don", sub: "Pickled Garlic", price: 279, size: "250ml", color: "#F5A623", badge: "BOSS LEVEL", heat: 1,
      desc: "Doesn't say much. Doesn't need to. Whole garlic cloves pickled low and slow until they're mellow, complex, and impossible to ignore.",
      charges: ["Pungent", "Mellow tang", "Deep umami"], pairs: ["Charcuterie", "Pastas", "Antipasti", "Eaten whole like a threat"] },
    "cry-baby": { no: "004", name: "Cry Baby", sub: "Pickled Silver Onions", price: 249, size: "250ml", color: "#7EC8E3", badge: "FAN FAVOURITE", heat: 0,
      desc: "Named after what happens the first time you bite one. Sweet, sharp silver onions in a clean white vinegar brine. Small but dangerous.",
      charges: ["Sharp", "Sweet finish", "Clean acid"], pairs: ["Burgers", "Dirty Martinis", "Charcuterie boards"] },
    "starter-quad": { name: "Starter Quad", price: 899, size: "4 × 250ml", color: "#CFFF47" }
  };

  // ---- cheeky cartoon illustrations (SVG markup per SKU) -------------------
  var VEG = {
    "dill-dogg": '<g transform="rotate(-7 50 52)"><ellipse cx="50" cy="52" rx="17" ry="33" fill="#A8E063"/><ellipse cx="42" cy="40" rx="5" ry="16" fill="#fff" opacity=".18"/><circle cx="39" cy="34" r="2.2" fill="#2E4A12" opacity=".45"/><circle cx="60" cy="38" r="2.2" fill="#2E4A12" opacity=".45"/><circle cx="38" cy="54" r="2.2" fill="#2E4A12" opacity=".45"/><circle cx="61" cy="58" r="2.2" fill="#2E4A12" opacity=".45"/><circle cx="42" cy="70" r="2.2" fill="#2E4A12" opacity=".45"/><circle cx="57" cy="72" r="2.2" fill="#2E4A12" opacity=".45"/><rect x="46" y="15" width="8" height="8" rx="3" fill="#A8E063"/><rect x="35" y="43" width="13" height="10" rx="3.5" fill="#161616"/><rect x="52" y="43" width="13" height="10" rx="3.5" fill="#161616"/><rect x="47" y="46" width="6" height="2.5" rx="1" fill="#161616"/><path d="M38 45 L42 45 L38.5 50 Z" fill="#fff" opacity=".3"/><path d="M55 45 L59 45 L55.5 50 Z" fill="#fff" opacity=".3"/><path d="M44 62 Q52 67 60 61" stroke="#2E4A12" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>',
    "hot-mess": '<g><path d="M40 24 C30 34 30 56 40 72 C46 82 58 80 60 66 C64 46 57 30 50 25 C47 23 43 21 40 24 Z" fill="#5AB82E"/><path d="M43 26 L43 13 L54 12" stroke="#3E7D1F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M42 32 C38 46 40 60 45 70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".22" fill="none"/><circle cx="44" cy="45" r="6.2" fill="#fff"/><circle cx="56" cy="45" r="6.2" fill="#fff"/><circle cx="45.5" cy="46.5" r="2.3" fill="#1f1f1f"/><circle cx="54.5" cy="43.5" r="2.3" fill="#1f1f1f"/><path d="M38 37 Q44 35 48 38" stroke="#245312" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M52 38 Q57 34 62 37" stroke="#245312" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M45 57 Q50 53 55 57 Q52 64 50 61 Q48 64 45 57 Z" fill="#245312"/><path d="M65 35 C65 35 60.5 41.5 65 44 C69.5 41.5 65 35 65 35 Z" fill="#A7E5FF"/></g>',
    "the-don": '<g><path d="M50 18 C64 30 70 50 64 68 C60 80 40 80 36 68 C30 50 36 30 50 18 Z" fill="#F5A623"/><path d="M50 22 L50 60" stroke="#8A5A0E" stroke-width="1.8" opacity=".3"/><path d="M41 30 C42 46 42 56 44 64" stroke="#8A5A0E" stroke-width="1.8" opacity=".3" fill="none"/><path d="M59 30 C58 46 58 56 56 64" stroke="#8A5A0E" stroke-width="1.8" opacity=".3" fill="none"/><path d="M50 18 L47 8 M50 18 L54 9" stroke="#F5A623" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="42" cy="40" rx="4" ry="10" fill="#fff" opacity=".18"/><path d="M38 42 L48 44" stroke="#8A5A0E" stroke-width="2.3" stroke-linecap="round"/><path d="M62 42 L52 44" stroke="#8A5A0E" stroke-width="2.3" stroke-linecap="round"/><path d="M39 49 Q44 46 49 49" stroke="#8A5A0E" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M51 49 Q56 46 61 49" stroke="#8A5A0E" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="44" cy="51" r="1.9" fill="#8A5A0E"/><circle cx="56" cy="51" r="1.9" fill="#8A5A0E"/><path d="M50 60 Q44 58 40 61 M50 60 Q56 58 60 61" stroke="#8A5A0E" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M45 64 Q50 67 55 64" stroke="#8A5A0E" stroke-width="2" stroke-linecap="round" fill="none"/></g>',
    "cry-baby": '<g><ellipse cx="50" cy="55" rx="26" ry="27" fill="#7EC8E3"/><path d="M50 30 L50 81" stroke="#235A73" stroke-width="2" opacity=".18"/><path d="M38 35 C34 51 34 67 39 80" stroke="#235A73" stroke-width="2" opacity=".18" fill="none"/><path d="M62 35 C66 51 66 67 61 80" stroke="#235A73" stroke-width="2" opacity=".18" fill="none"/><path d="M50 29 C47 19 43 15 41 10 M50 29 C53 19 57 15 59 10" stroke="#7EC8E3" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M45 82 L44 89 M50 83 L50 90 M55 82 L56 89" stroke="#7EC8E3" stroke-width="2.4" stroke-linecap="round"/><path d="M37 44 L46 47 M63 44 L54 47" stroke="#235A73" stroke-width="2.1" stroke-linecap="round"/><ellipse cx="42" cy="52" rx="6.5" ry="7.8" fill="#fff"/><ellipse cx="58" cy="52" rx="6.5" ry="7.8" fill="#fff"/><circle cx="42" cy="53.5" r="3.3" fill="#1f1f1f"/><circle cx="58" cy="53.5" r="3.3" fill="#1f1f1f"/><circle cx="43.6" cy="51.6" r="1.4" fill="#fff"/><circle cx="59.6" cy="51.6" r="1.4" fill="#fff"/><path d="M40 60 C37.5 66 40 70 42 67 C43.5 64 41 61 40 60 Z" fill="#C6EEFF"/><path d="M58 60 C55.5 66 58 70 60 67 C61.5 64 59 61 58 60 Z" fill="#C6EEFF"/><path d="M44 67 Q47 64 50 67 Q53 70 56 67" stroke="#235A73" stroke-width="2.3" stroke-linecap="round" fill="none"/></g>',
    "the-snob": '<g><g transform="rotate(-9 40 52)"><path d="M36 86 L37 32 Q40 20 43 32 L44 86 Z" fill="#B5CC8E" opacity=".7"/><path d="M37 30 L40 24 L43 30" stroke="#4F6A2E" stroke-width="1.4" opacity=".3" fill="none"/></g><g transform="rotate(9 60 52)"><path d="M56 86 L57 32 Q60 20 63 32 L64 86 Z" fill="#B5CC8E" opacity=".7"/><path d="M57 30 L60 24 L63 30" stroke="#4F6A2E" stroke-width="1.4" opacity=".3" fill="none"/></g><path d="M42 88 L43.5 30 Q50 16 56.5 30 L58 88 Z" fill="#B5CC8E"/><path d="M45 28 L50 22 L55 28 M46 33 L50 29 L54 33" stroke="#4F6A2E" stroke-width="1.5" opacity=".35" fill="none"/><path d="M47 42 L47 80" stroke="#fff" stroke-width="3" opacity=".18" stroke-linecap="round"/><path d="M43 46 Q47 43 50 45" stroke="#4F6A2E" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M53 47 Q56 45 58 47" stroke="#4F6A2E" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M43 51 Q47 53 50 51" stroke="#4F6A2E" stroke-width="2.3" stroke-linecap="round" fill="none"/><circle cx="55" cy="52" r="2" fill="#4F6A2E"/><circle cx="55" cy="52" r="5" stroke="#4F6A2E" stroke-width="1.6" fill="none"/><path d="M55 57 L57 65" stroke="#4F6A2E" stroke-width="1.3" stroke-linecap="round"/><path d="M45 61 Q50 63 54 60" stroke="#4F6A2E" stroke-width="2" stroke-linecap="round" fill="none"/></g>',
    "snap-decision": '<g><path d="M30 74 Q42 36 66 28" stroke="#00E5CC" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/><path d="M38 78 C30 60 30 42 40 30 C50 20 62 26 64 42 C66 60 58 76 50 82 C46 84 41 83 38 78 Z" fill="#00E5CC"/><circle cx="46" cy="40" r="2" fill="#0A7A6E" opacity=".22"/><circle cx="52" cy="46" r="2" fill="#0A7A6E" opacity=".22"/><circle cx="48" cy="54" r="2" fill="#0A7A6E" opacity=".22"/><circle cx="54" cy="60" r="2" fill="#0A7A6E" opacity=".22"/><circle cx="45" cy="64" r="2" fill="#0A7A6E" opacity=".22"/><path d="M48 26 L50 18" stroke="#00E5CC" stroke-width="3" stroke-linecap="round"/><path d="M40 40 C36 52 38 64 44 72" stroke="#fff" stroke-width="3" opacity=".2" stroke-linecap="round" fill="none"/><path d="M38 42 Q43 39 47 42" stroke="#0A7A6E" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M51 42 Q55 39 60 42" stroke="#0A7A6E" stroke-width="2.1" stroke-linecap="round" fill="none"/><circle cx="44" cy="50" r="5.5" fill="#fff"/><circle cx="56" cy="50" r="5.5" fill="#fff"/><circle cx="44.5" cy="50.5" r="2.6" fill="#1f1f1f"/><circle cx="55.5" cy="50.5" r="2.6" fill="#1f1f1f"/><circle cx="45.6" cy="49.4" r="1.1" fill="#fff"/><circle cx="56.6" cy="49.4" r="1.1" fill="#fff"/><path d="M43 59 Q50 68 57 59 Q50 64 43 59 Z" fill="#0A7A6E"/><path d="M45.5 60 L54.5 60" stroke="#fff" stroke-width="1.4" opacity=".6"/></g>',
    "the-rascal": '<g><path d="M50 42 C44 28 39 22 33 17 M50 42 C50 26 50 20 50 13 M50 42 C56 28 61 22 67 17" stroke="#8BC34A" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M50 40 C66 40 72 56 64 69 C58 80 42 80 36 69 C28 56 34 40 50 40 Z" fill="#FF4D94"/><path d="M39 71 C44 81 56 81 61 71 C56 77 44 77 39 71 Z" fill="#fff" opacity=".5"/><path d="M50 78 C51 86 53 90 56 95" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6" fill="none"/><path d="M39 47 Q44 45 48 47" stroke="#7A1A47" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M52 43 Q57 41 61 44" stroke="#7A1A47" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M40 52 Q44 56 48 52" stroke="#7A1A47" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M52 52 Q56 56 60 52" stroke="#7A1A47" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M42 61 Q51 69 60 60" stroke="#7A1A47" stroke-width="2.5" stroke-linecap="round" fill="none"/><rect x="49" y="61" width="3.5" height="3.5" rx="0.5" fill="#fff"/><ellipse cx="37" cy="59" rx="3" ry="2" fill="#fff" opacity=".25"/></g>',
    "the-accomplice": '<g><rect x="40" y="14" width="20" height="9" rx="2.5" fill="#FF8C42"/><rect x="34" y="22" width="32" height="11" rx="3" fill="#FF8C42"/><rect x="33" y="34" width="34" height="52" rx="7" fill="rgba(255,140,66,.12)" stroke="#FF8C42" stroke-width="3"/><rect x="39" y="68" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".8"/><rect x="49" y="66" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".55"/><rect x="55" y="71" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".8"/><rect x="42" y="74" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".55"/><rect x="52" y="76" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".8"/><rect x="45" y="79" width="6" height="4.5" rx="2" fill="#FF8C42" opacity=".55"/><path d="M39 44 Q43 41 47 43" stroke="#9A4A12" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M53 41 Q57 39 61 42" stroke="#9A4A12" stroke-width="2.1" stroke-linecap="round" fill="none"/><ellipse cx="44" cy="50" rx="5" ry="5.5" fill="#fff"/><ellipse cx="56" cy="50" rx="5" ry="5.5" fill="#fff"/><circle cx="46" cy="50.5" r="2.2" fill="#1f1f1f"/><circle cx="58" cy="50.5" r="2.2" fill="#1f1f1f"/><path d="M43 58 Q49 62 56 57" stroke="#9A4A12" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M64 42 C64 42 60.5 47.5 64 50 C67.5 47.5 64 42 64 42 Z" fill="#A7E5FF"/></g>'
  };

  function svg(id, size) {
    return '<svg class="veg" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" style="overflow:visible" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + (VEG[id] || '') + '</svg>';
  }

  // inject illustrations into any [data-veg] placeholder
  function paintVegs(root) {
    (root || document).querySelectorAll("[data-veg]").forEach(function (el) {
      if (el.dataset.painted) return;
      var size = parseInt(el.dataset.size || "100", 10);
      el.innerHTML = svg(el.dataset.veg, size);
      el.dataset.painted = "1";
    });
  }

  // ---- cart state (persisted) ----------------------------------------------
  var KEY = "sourriot_cart_v1";
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }

  function add(id, qty) {
    var p = PRODUCTS[id]; if (!p) return;
    qty = qty || 1;
    var ex = cart.find(function (i) { return i.id === id; });
    if (ex) ex.qty += qty; else cart.push({ id: id, qty: qty });
    save(); renderCart(); toast(p.name + " added \uD83D\uDD25"); openCart();
  }
  function setQty(id, d) {
    var it = cart.find(function (i) { return i.id === id; }); if (!it) return;
    it.qty += d; if (it.qty <= 0) cart = cart.filter(function (i) { return i.id !== id; });
    save(); renderCart();
  }
  function remove(id) { cart = cart.filter(function (i) { return i.id !== id; }); save(); renderCart(); }
  function total() { return cart.reduce(function (s, i) { return s + PRODUCTS[i.id].price * i.qty; }, 0); }
  function count() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }

  // ---- render ---------------------------------------------------------------
  var $body, $foot, $countEls;
  function renderCart() {
    if (!$body) return;
    if (!cart.length) {
      $body.innerHTML =
        '<div class="empty"><span style="width:56px;height:56px;display:flex">' + svg("dill-dogg", 56) +
        '</span><p>Nothing here yet.<br>Go cause some trouble.</p></div>';
      $foot.style.display = "none";
    } else {
      $body.innerHTML = cart.map(function (i) {
        var p = PRODUCTS[i.id];
        return '<div class="line">' +
          '<div class="line-img" style="background:rgba(' + hexRgb(p.color) + ',.12)">' + svg(i.id, 38) + '</div>' +
          '<div class="line-info"><div class="n">' + p.name + '</div><div class="s">' + p.size + '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between">' +
          '<div class="qty"><button aria-label="Decrease" data-dec="' + i.id + '">\u2212</button><span>' + i.qty + '</span><button aria-label="Increase" data-inc="' + i.id + '">+</button></div>' +
          '<span class="lp">\u20B9' + (p.price * i.qty) + '</span></div></div>' +
          '<button class="rm" aria-label="Remove" data-rm="' + i.id + '">\u2715</button></div>';
      }).join("");
      $foot.style.display = "block";
      $foot.querySelector(".amt").textContent = "\u20B9" + total();
    }
    var c = count();
    $countEls.forEach(function (el) {
      el.setAttribute("data-count", c);
      el.querySelector("[data-cart-label]").textContent = c > 0 ? "(" + c + ")" : "Cart";
    });
  }

  function hexRgb(hex) {
    var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return m ? parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) : "255,255,255";
  }

  // ---- drawer ---------------------------------------------------------------
  var $scrim, $drawer;
  function openCart() { $scrim.classList.add("show"); $drawer.classList.add("show"); document.body.style.overflow = "hidden"; }
  function closeCart() { $scrim.classList.remove("show"); $drawer.classList.remove("show"); document.body.style.overflow = ""; }

  // ---- checkout -------------------------------------------------------------
  function whatsapp() {
    if (!cart.length) return;
    var lines = cart.map(function (i) {
      var p = PRODUCTS[i.id];
      return "\u2022 " + p.name + " (" + p.size + ") \u00D7 " + i.qty + " = \u20B9" + (p.price * i.qty);
    }).join("\n");
    var msg = "Hi! I'd like to order from Sour Riot:\n\n" + lines + "\n\nTotal: \u20B9" + total() + "\n\nPlease confirm and share delivery details.";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
  }
  function razorpay() {
    if (!cart.length) return;
    var amount = total() * 100, n = count();
    function launch() {
      var rzp = new window.Razorpay({
        key: RAZORPAY_KEY, amount: amount, currency: "INR",
        name: "Sour Riot", description: "First Offenders \u2014 " + n + " item" + (n > 1 ? "s" : ""),
        theme: { color: "#CFFF47" },
        handler: function () { toast("\uD83D\uDD25 Order placed! Check your email."); cart = []; save(); renderCart(); closeCart(); }
      });
      rzp.open();
    }
    if (typeof window.Razorpay === "undefined") {
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = launch; s.onerror = function () { toast("Payment unavailable \u2014 try WhatsApp"); };
      document.head.appendChild(s);
    } else launch();
  }

  // ---- toast ----------------------------------------------------------------
  var $toast, toastT;
  function toast(msg) {
    if (!$toast) return;
    $toast.textContent = msg; $toast.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { $toast.classList.remove("show"); }, 2500);
  }

  // ---- product modal (glassy) ----------------------------------------------
  var $pmScrim, $pm, pmId = null, pmQty = 1, modalOpen = false;

  function heatStr(h) {
    var s = ""; for (var i = 0; i < 3; i++) s += i < h ? "\uD83D\uDD25" : '<span style="opacity:.2">\uD83D\uDD25</span>'; return s;
  }
  function buildModal(id) {
    var p = PRODUCTS[id]; if (!p || !p.charges) return "";
    var rv = hexRgb(p.color);
    return '<div class="pm-card" style="--glow:rgba(' + rv + ',.35);--ct:rgba(' + rv + ',.05)">' +
      '<button class="pm-x" data-pm-close aria-label="Close">\u2715</button>' +
      '<div class="pm-grid">' +
        '<div class="pm-vis">' +
          '<div class="pm-ev-top"><span class="case">EVIDENCE #' + p.no + ' \u2014 FIRST OFFENDERS</span>' +
            '<span class="badge" style="color:' + p.color + '">' + p.badge + '</span></div>' +
          '<div class="pm-ev-img">' + svg(id, 180) + '</div>' +
          '<div class="pm-ev-strip" style="background:' + p.color + '"><span>' + p.name.toUpperCase() + ' \u00B7 ' + p.sub.toUpperCase() + '</span><span>SOURRIOT.COM</span></div>' +
        '</div>' +
        '<div class="pm-info">' +
          '<p class="kick">First Offenders Series</p>' +
          '<h2 class="display">' + p.name + '</h2>' +
          '<div class="pm-sub">' + p.sub + '</div>' +
          '<p class="pm-desc">' + p.desc + '</p>' +
          '<div class="pm-block"><p class="kick">Charges Filed</p><div class="pm-chips">' +
            p.charges.map(function (c) { return '<span class="pm-chip" style="color:' + p.color + '">' + c + '</span>'; }).join("") +
          '</div></div>' +
          '<div class="pm-block"><p class="kick">Best Served With</p><div class="pm-pairs">' + p.pairs.join(" \u00B7 ") + '</div></div>' +
          (p.heat > 0 ? '<div class="pm-block"><p class="kick">Heat Level</p><div class="pm-heat">' + heatStr(p.heat) + '</div></div>' : "") +
          '<div class="pm-meta">' + p.size + ' glass jar \u00B7 Crafted in Bengaluru, India</div>' +
          '<div class="pm-buy"><span class="pm-price">\u20B9' + p.price + '</span>' +
            '<div class="qty"><button data-mqdec aria-label="Decrease quantity">\u2212</button><span id="pm-qty">1</span><button data-mqinc aria-label="Increase quantity">+</button></div>' +
            '<button class="pm-add" data-madd="' + id + '">ADD TO CART \u2192</button></div>' +
        '</div>' +
      '</div></div>';
  }
  function openModal(id) {
    if (!PRODUCTS[id] || !PRODUCTS[id].charges) return;
    pmId = id; pmQty = 1;
    $pm.innerHTML = buildModal(id);
    paintVegs($pm);
    $pmScrim.classList.add("show"); $pm.classList.add("show");
    $pm.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalOpen = true;
  }
  function closeModal(clearHash) {
    if (!modalOpen) return;
    modalOpen = false;
    $pmScrim.classList.remove("show"); $pm.classList.remove("show");
    $pm.setAttribute("aria-hidden", "true");
    if (!$drawer || !$drawer.classList.contains("show")) document.body.style.overflow = "";
    setTimeout(function () { if (!modalOpen) $pm.innerHTML = ""; }, 320);
    if (clearHash && location.hash.indexOf("#product/") === 0) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }
  function setPmQty(d) {
    pmQty = Math.max(1, pmQty + d);
    var el = document.getElementById("pm-qty"); if (el) el.textContent = pmQty;
  }
  function handleHash() {
    var h = location.hash || "";
    if (h.indexOf("#product/") === 0) {
      var id = h.slice(9);
      if (PRODUCTS[id] && PRODUCTS[id].charges) openModal(id); else closeModal(false);
    } else closeModal(false);
  }

  // ---- boot -----------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    paintVegs();

    // single source of truth: rewrite placeholder WhatsApp links to the configured number
    if (WHATSAPP !== "919999999999") {
      document.querySelectorAll('a[href*="wa.me/919999999999"]').forEach(function (a) {
        a.href = a.href.replace("919999999999", WHATSAPP);
      });
    }

    $scrim = document.querySelector(".scrim");
    $drawer = document.querySelector(".drawer");
    $body = document.querySelector(".drawer-body");
    $foot = document.querySelector(".drawer-foot");
    $toast = document.querySelector(".toast");
    $pmScrim = document.querySelector(".pm-scrim");
    $pm = document.querySelector(".pm");
    $countEls = Array.prototype.slice.call(document.querySelectorAll(".cart-btn"));

    renderCart();

    // delegated clicks
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm],[data-open-cart],[data-close-cart],[data-wa],[data-pay],[data-pm-close],[data-madd],[data-mqinc],[data-mqdec]");
      if (!t) return;
      if (t.dataset.add !== undefined) { add(t.dataset.add, 1); }
      else if (t.dataset.inc !== undefined) { setQty(t.dataset.inc, 1); }
      else if (t.dataset.dec !== undefined) { setQty(t.dataset.dec, -1); }
      else if (t.dataset.rm !== undefined) { remove(t.dataset.rm); }
      else if (t.dataset.openCart !== undefined) { e.preventDefault(); openCart(); }
      else if (t.dataset.closeCart !== undefined) { closeCart(); }
      else if (t.dataset.wa !== undefined) { whatsapp(); }
      else if (t.dataset.pay !== undefined) { razorpay(); }
      else if (t.dataset.pmClose !== undefined) { closeModal(true); }
      else if (t.dataset.mqinc !== undefined) { setPmQty(1); }
      else if (t.dataset.mqdec !== undefined) { setPmQty(-1); }
      else if (t.dataset.madd !== undefined) { add(t.dataset.madd, pmQty); closeModal(true); }
    });
    $scrim.addEventListener("click", closeCart);
    $pmScrim.addEventListener("click", function () { closeModal(true); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { if (modalOpen) closeModal(true); else closeCart(); }
    });

    // product modal via hash (deep-linkable + back-button friendly)
    window.addEventListener("hashchange", handleHash);
    handleHash();

    // mobile nav
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (toggle) {
      toggle.addEventListener("click", function () {
        toggle.classList.toggle("open"); links.classList.toggle("open");
        var open = links.classList.contains("open");
        toggle.setAttribute("aria-expanded", open);
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { toggle.classList.remove("open"); links.classList.remove("open"); });
      });
    }

    // reveal on scroll
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    }

    // active nav link on scroll
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
    var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    if (sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { spy.observe(s); });
    }
  });
})();
