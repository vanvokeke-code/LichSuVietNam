(function () {
  "use strict";

  var KHOA_TIEN_DO = "sach-tien-do";
  var KHOA_GAN_NHAT = "sach-gan-nhat";
  var GIAM_CHUYEN_DONG = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function docLuu(khoa, macDinh) {
    try {
      var v = window.localStorage.getItem(khoa);
      return v ? JSON.parse(v) : macDinh;
    } catch (loi) {
      return macDinh;
    }
  }

  function ghiLuu(khoa, giaTri) {
    try {
      window.localStorage.setItem(khoa, JSON.stringify(giaTri));
    } catch (loi) {
      // Không lưu được thì bỏ qua
    }
  }

  function tao(ten, lop, chu) {
    var e = document.createElement(ten);
    if (lop) { e.className = lop; }
    if (chu !== undefined) { e.textContent = chu; }
    return e;
  }

  var khop = location.pathname.match(/chuong-(\d+)/);
  var chuong = khop ? parseInt(khop[1], 10) : 0;
  var laTrangChuong = chuong > 0 && !!document.querySelector(".noi-dung");

  // ===== 1. Lật trang khi chuyển trang =====
  function huongLienKet(a) {
    var chu = a.textContent.replace(/\s+/g, " ").trim();
    if (/^←/.test(chu) || /^Về bìa/i.test(chu)) { return "lui"; }
    if (/Mục lục/i.test(chu) && chuong > 0) { return "lui"; }
    return "tien";
  }

  function batLatTrang() {
    var CHON = ".chuyen-trang, .ds-chuong, .nut-mo, .nut-tiep, .ve-bia, .moc, .ket-qua-tim";
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || GIAM_CHUYEN_DONG || a.target || a.hasAttribute("download")) { return; }
      if (a.protocol !== location.protocol || a.host !== location.host) { return; }
      if (a.pathname === location.pathname || !a.closest(CHON)) { return; }
      e.preventDefault();
      var huong = huongLienKet(a);
      try { sessionStorage.setItem("sach-lat", huong + "|" + Date.now()); } catch (loi) { /* bỏ qua */ }
      document.documentElement.classList.add("dang-lat");
      document.body.classList.add(huong === "lui" ? "lat-ra-lui" : "lat-ra-tien");
      window.setTimeout(function () { window.location.href = a.href; }, 430);
    });
    // Quay lại bằng nút Back: gỡ trạng thái đang lật
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        document.documentElement.classList.remove("dang-lat");
        document.body.classList.remove("lat-ra-tien", "lat-ra-lui");
      }
    });
  }

  // ===== 2. Phím mũi tên và vuốt để đổi chương =====
  function nhay(huong) {
    var ds = document.querySelectorAll(".chuyen-trang a");
    for (var i = 0; i < ds.length; i++) {
      var chu = ds[i].textContent;
      if (huong === "lui" && /^\s*←/.test(chu)) { ds[i].click(); return; }
      if (huong === "tien" && /(Chương sau|Thử thách)/.test(chu)) { ds[i].click(); return; }
    }
  }

  function batDieuHuong() {
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) { return; }
      var t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) { return; }
      if (e.key === "ArrowRight") { nhay("tien"); }
      if (e.key === "ArrowLeft") { nhay("lui"); }
    });

    var x0 = 0, y0 = 0, t0 = 0;
    document.addEventListener("touchstart", function (e) {
      var c = e.changedTouches[0];
      x0 = c.clientX; y0 = c.clientY; t0 = Date.now();
    }, { passive: true });
    document.addEventListener("touchend", function (e) {
      var c = e.changedTouches[0];
      var dx = c.clientX - x0, dy = c.clientY - y0;
      if (Date.now() - t0 < 700 && Math.abs(dx) > 90 && Math.abs(dx) > 1.8 * Math.abs(dy)) {
        nhay(dx < 0 ? "tien" : "lui");
      }
    }, { passive: true });
  }

  // ===== 3. Tiến độ đọc, nút lên đầu, nhớ chỗ đọc dở =====
  function phanTramCuon() {
    var d = document.documentElement;
    var cao = d.scrollHeight - d.clientHeight;
    return cao > 0 ? Math.max(0, Math.min(100, Math.round(d.scrollTop / cao * 100))) : 100;
  }

  function goiYTiepTuc() {
    var gn = docLuu(KHOA_GAN_NHAT, null);
    if (!gn || gn.chuong !== chuong || gn.p < 5 || gn.p > 95 || location.hash) { return; }
    if (window.pageYOffset > 100) { return; } // trình duyệt đã tự khôi phục vị trí
    var hop = tao("div", "thong-bao-doc");
    hop.setAttribute("role", "status");
    hop.appendChild(tao("span", null, "Bạn đang đọc dở chương này (" + gn.p + "%)."));
    hop.appendChild(document.createElement("br"));
    var tiep = tao("button", null, "Tiếp tục đọc");
    var tuDau = tao("button", null, "Đọc từ đầu");
    tiep.type = "button"; tuDau.type = "button";
    tiep.addEventListener("click", function () {
      var d = document.documentElement;
      window.scrollTo({ top: (d.scrollHeight - d.clientHeight) * gn.p / 100, behavior: GIAM_CHUYEN_DONG ? "auto" : "smooth" });
      hop.remove();
    });
    tuDau.addEventListener("click", function () { hop.remove(); });
    hop.appendChild(tiep);
    hop.appendChild(tuDau);
    document.body.appendChild(hop);
    window.setTimeout(function () { if (hop.parentNode) { hop.remove(); } }, 14000);
  }

  function theoDoiDoc() {
    goiYTiepTuc();

    var thanh = tao("div", "thanh-tien-do-doc");
    thanh.setAttribute("aria-hidden", "true");
    document.body.appendChild(thanh);

    var nutLen = tao("button", "nut-len-dau", "↑");
    nutLen.type = "button";
    nutLen.setAttribute("aria-label", "Lên đầu trang");
    nutLen.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: GIAM_CHUYEN_DONG ? "auto" : "smooth" });
    });
    document.body.appendChild(nutLen);

    var tieuDeEl = document.querySelector(".trang-giay h2");
    var tieuDe = tieuDeEl ? tieuDeEl.textContent.trim() : document.title;
    var daCuon = false, cho = false, lanLuu = 0;

    function luu(p) {
      var td = docLuu(KHOA_TIEN_DO, {});
      td[chuong] = Math.max(td[chuong] || 0, p);
      ghiLuu(KHOA_TIEN_DO, td);
      ghiLuu(KHOA_GAN_NHAT, { chuong: chuong, tieuDe: tieuDe, p: p, luc: Date.now() });
    }

    function capNhat() {
      cho = false;
      var p = phanTramCuon();
      thanh.style.width = p + "%";
      nutLen.classList.toggle("hien", window.pageYOffset > 500);
      if (daCuon && Date.now() - lanLuu > 500) { luu(p); lanLuu = Date.now(); }
    }

    window.addEventListener("scroll", function () {
      daCuon = true;
      if (!cho) { cho = true; window.requestAnimationFrame(capNhat); }
    }, { passive: true });
    window.addEventListener("pagehide", function () { if (daCuon) { luu(phanTramCuon()); } });
    capNhat();
  }

  // ===== 4. Mục lục: đánh dấu đã đọc, tóm tắt, tiếp tục đọc =====
  function lamMucLuc() {
    var cacLi = document.querySelectorAll(".ds-chuong li");
    if (!cacLi.length) { return; }
    var td = docLuu(KHOA_TIEN_DO, {});
    var tong = 0, daDoc = 0;
    Array.prototype.forEach.call(cacLi, function (li, idx) {
      li.style.setProperty("--i", idx);
      var a = li.querySelector("a");
      var m = a && (a.getAttribute("href") || "").match(/chuong-(\d+)/);
      if (!m) { return; }
      tong += 1;
      var p = td[m[1]] || 0;
      if (p >= 92) {
        daDoc += 1;
        li.classList.add("da-doc");
        li.appendChild(tao("span", "dau-doc", "✓ đã đọc"));
      } else if (p > 0) {
        li.appendChild(tao("span", "dau-doc", p + "%"));
      }
    });

    var gn = docLuu(KHOA_GAN_NHAT, null);
    if (daDoc === 0 && !(gn && gn.chuong)) { return; }
    var tomTat = tao("p", "tom-tat-doc", "Bạn đã đọc " + daDoc + "/" + tong + " chương.");
    if (gn && gn.chuong) {
      var lk = document.querySelector('.ds-chuong a[href*="chuong-' + gn.chuong + '.html"]');
      if (lk) {
        tomTat.appendChild(document.createTextNode(" Tiếp tục: "));
        var a = tao("a", null, lk.textContent.trim());
        a.href = lk.getAttribute("href");
        tomTat.appendChild(a);
      }
    }
    var h3 = document.querySelector(".trang-giay h3");
    if (h3 && h3.parentNode) { h3.parentNode.insertBefore(tomTat, h3); }
  }

  // ===== 5. Bìa sách: nút tiếp tục đọc =====
  function lamBia() {
    var nut = document.querySelector(".bia-sach .nut-mo");
    var gn = docLuu(KHOA_GAN_NHAT, null);
    if (!nut || !gn || !gn.chuong) { return; }
    var a = tao("a", "nut-tiep", "Tiếp tục đọc: Chương " + gn.chuong + (gn.p ? " (" + gn.p + "%)" : ""));
    a.href = "chuong-" + gn.chuong + ".html";
    nut.parentNode.insertBefore(a, nut.nextSibling);
  }

  // ===== 6. Thanh công cụ: nút Tìm và nút Nghe =====
  function ganNghe(thanh) {
    var nd = document.querySelector(".noi-dung");
    if (!nd || !("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") { return; }
    var kho = window.speechSynthesis;
    var nut = tao("button", "nut-tien-ich nut-nghe", "🔊 Nghe");
    nut.type = "button";
    nut.setAttribute("aria-pressed", "false");
    nut.title = "Nghe đọc chương này";

    var dang = false, ds = [], i = 0, phien = 0, dau = null;

    function giongViet() {
      var g = kho.getVoices() || [];
      for (var k = 0; k < g.length; k++) { if (/^vi/i.test(g[k].lang)) { return g[k]; } }
      return null;
    }
    function kiemTraGiong() {
      var g = kho.getVoices() || [];
      if (g.length && !giongViet()) {
        nut.disabled = true;
        nut.title = "Máy của bạn chưa có giọng đọc tiếng Việt";
      }
    }
    function gom() {
      var phanTu = [];
      var tieuDe = document.querySelector(".trang-giay h2");
      if (tieuDe) { phanTu.push(tieuDe); }
      Array.prototype.forEach.call(nd.querySelectorAll("h3, p, li"), function (el) {
        if (!el.classList.contains("ghi-chu")) { phanTu.push(el); }
      });
      var kq = [];
      phanTu.forEach(function (el) {
        var cau = el.textContent.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
        var cum = "";
        cau.forEach(function (c) {
          if (cum && (cum + c).length > 180) { kq.push({ el: el, chu: cum.trim() }); cum = c; } else { cum += c; }
        });
        if (cum.trim()) { kq.push({ el: el, chu: cum.trim() }); }
      });
      return kq;
    }
    function boDanhDau() { if (dau) { dau.classList.remove("dang-doc"); dau = null; } }
    function danhDau(el) {
      if (dau === el) { return; }
      boDanhDau();
      dau = el;
      el.classList.add("dang-doc");
      if (el.scrollIntoView) { el.scrollIntoView({ block: "center", behavior: GIAM_CHUYEN_DONG ? "auto" : "smooth" }); }
    }
    function dung() {
      phien += 1;
      dang = false;
      kho.cancel();
      boDanhDau();
      nut.textContent = "🔊 Nghe";
      nut.setAttribute("aria-pressed", "false");
    }
    function noi(maPhien) {
      if (!dang || maPhien !== phien) { return; }
      if (i >= ds.length) { dung(); return; }
      var muc = ds[i];
      danhDau(muc.el);
      var u = new window.SpeechSynthesisUtterance(muc.chu);
      u.lang = "vi-VN";
      var g = giongViet();
      if (g) { u.voice = g; }
      u.rate = 0.95;
      u.onend = function () { if (maPhien === phien) { i += 1; noi(maPhien); } };
      u.onerror = function () { if (maPhien === phien) { dung(); } };
      kho.speak(u);
    }
    function bat() {
      ds = gom();
      if (!ds.length) { return; }
      kho.cancel();
      phien += 1;
      i = 0;
      dang = true;
      nut.textContent = "⏹ Dừng";
      nut.setAttribute("aria-pressed", "true");
      noi(phien);
    }

    nut.addEventListener("click", function () { if (dang) { dung(); } else { bat(); } });
    window.addEventListener("pagehide", function () { kho.cancel(); });
    if (typeof kho.addEventListener === "function") { kho.addEventListener("voiceschanged", kiemTraGiong); }
    kiemTraGiong();
    thanh.appendChild(nut);
  }

  function lamThanhCongCu() {
    var thanh = document.querySelector(".thanh-doc");
    if (!thanh) { return; }
    if (!/tim-kiem/.test(location.pathname)) {
      var tim = tao("a", "nut-tien-ich", "🔍 Tìm");
      tim.href = "tim-kiem.html";
      tim.title = "Tìm trong sách";
      thanh.appendChild(tim);
    }
    if (laTrangChuong) { ganNghe(thanh); }
  }

  // ===== Khởi động =====
  batLatTrang();
  lamThanhCongCu();
  if (laTrangChuong) { theoDoiDoc(); batDieuHuong(); }
  lamMucLuc();
  lamBia();
})();
