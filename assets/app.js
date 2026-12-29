/* Teko Store — تفاعل الصفحة */
(function () {
  "use strict";

  /* رقم الواتساب — يتغير في مكان واحد */
  var WA_NUMBER = ""; /* ضع رقم واتساب المتجر الحقيقي هنا (صيغة دولية بدون +) */

  var isEn = document.documentElement.lang === "en";

  function waLink(text) {
    if (!WA_NUMBER) return "";
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  /* ---------- القائمة على الموبايل ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "✕" : "☰";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      }
    });
  }

  /* ---------- تصفية الأقسام ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#grid .card"));
  var empty = document.getElementById("empty");

  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === "all" || card.getAttribute("data-cat") === cat;
      card.style.display = match ? "" : "none";
      if (match) shown++;
    });
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-filter") === cat ? "true" : "false");
    });
    if (empty) empty.style.display = shown ? "none" : "block";
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyFilter(chip.getAttribute("data-filter"));
    });
  });

  /* أزرار الأقسام (كروت الأقسام) */
  document.querySelectorAll("[data-jump]").forEach(function (el) {
    el.addEventListener("click", function () {
      applyFilter(el.getAttribute("data-jump"));
    });
  });

  /* ---------- اختيار المقاس ---------- */
  document.querySelectorAll(".sizes").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var btn = e.target.closest(".size");
      if (!btn) return;
      var wasPressed = btn.getAttribute("aria-pressed") === "true";
      group.querySelectorAll(".size").forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      if (!wasPressed) btn.setAttribute("aria-pressed", "true");
    });
  });

  /* ---------- أزرار الطلب ---------- */
  document.querySelectorAll(".order").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card");
      var sizeEl = card ? card.querySelector('.size[aria-pressed="true"]') : null;
      var name = btn.getAttribute("data-name") || "";
      var price = btn.getAttribute("data-price") || "";
      var size = sizeEl ? sizeEl.getAttribute("data-size") : "";

      var lines = isEn
        ? ["Hello Teko Store, I would like to order:", "Item: " + name,
           size ? "Size: " + size : "Size: (to confirm)",
           "Price: " + price + " EGP", "", "Name: ", "Address: "]
        : ["أهلاً تيكو ستور، عايز أطلب:", "المنتج: " + name,
           size ? "المقاس: " + size : "المقاس: (هحدده معاكم)",
           "السعر: " + price + " ج.م", "", "الاسم: ", "العنوان: "];

      var url = waLink(lines.join("\n"));
      if (url) window.open(url, "_blank", "noopener");
    });
  });

  /* ---------- فورم الطلب ---------- */
  var form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var product = form.product.value;
      var size = form.size.value;
      var note = form.note.value.trim();

      var lines = isEn
        ? ["Hello Teko Store, I would like to order:", "Item: " + product,
           "Size: " + size, "Name: " + name, "Phone: " + phone,
           note ? "Address / notes: " + note : ""]
        : ["أهلاً تيكو ستور، عايز أطلب:", "المنتج: " + product, "المقاس: " + size,
           "الاسم: " + name, "الموبايل: " + phone,
           note ? "العنوان/ملاحظات: " + note : ""];

      var url2 = waLink(lines.filter(Boolean).join("\n"));
      if (url2) window.open(url2, "_blank", "noopener");
    });
  }

  /* ---------- السنة في الفوتر ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- لينك مباشر لمنتج ---------- */
  if (location.hash && /^#p\d+$/.test(location.hash)) {
    applyFilter("all");
    var target = document.querySelector(location.hash);
    if (target) setTimeout(function () { target.scrollIntoView({ block: "center" }); }, 120);
  }
})();
