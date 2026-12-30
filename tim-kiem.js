(function (goc) {
  "use strict";

  var TOI_DA_HIEN = 30;
  var GOI_Y = ["Bạch Đằng", "Quang Trung", "Điện Biên Phủ", "Hồ Quý Ly", "Thăng Long"];

  // ----- Xử lý chữ -----
  function chuanHoa(s) {
    return String(s).replace(/\s+/g, " ").trim().normalize("NFC");
  }

  // Bỏ dấu để người đọc gõ không dấu vẫn tìm được. Độ dài chuỗi không đổi.
  function boDau(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }

  // ----- Lấy nội dung từ một trang chương -----
  function trichChuong(doc, so, tenMucLuc) {
    var h2 = doc.querySelector("h2");
    var nd = doc.querySelector(".noi-dung");
    var muc = [];
    var hienTai = { tieuDe: "", doan: [] };
    if (nd) {
      Array.prototype.forEach.call(nd.children, function (el) {
        var ten = el.tagName;
        if (ten === "H3") {
          if (hienTai.doan.length) { muc.push(hienTai); }
          hienTai = { tieuDe: chuanHoa(el.textContent), doan: [] };
        } else if (ten === "P" && !el.classList.contains("ghi-chu")) {
          var t = chuanHoa(el.textContent);
          if (t) { hienTai.doan.push(t); }
        } else if (ten === "OL" || ten === "UL") {
          Array.prototype.forEach.call(el.querySelectorAll("li"), function (li) {
            var tl = chuanHoa(li.textContent);
            if (tl) { hienTai.doan.push(tl); }
          });
        }
      });
      if (hienTai.doan.length) { muc.push(hienTai); }
    }
    return {
      chuong: so,
      tieuDe: tenMucLuc ? chuanHoa(tenMucLuc) : (h2 ? chuanHoa(h2.textContent) : "Chương " + so),
      muc: muc
    };
  }

  function lamPhang(chiMuc) {
    var ds = [];
    chiMuc.forEach(function (c) {
      c.muc.forEach(function (m) {
        m.doan.forEach(function (t) {
          ds.push({
            chuong: c.chuong, tieuDeChuong: c.tieuDe, tieuDeMuc: m.tieuDe,
            text: t, norm: boDau(t), normTieuDe: boDau(m.tieuDe + " " + c.tieuDe)
          });
        });
      });
    });
    return ds;
  }

  // ----- Tìm kiếm -----
  function tachTu(truyVan) {
    return boDau(chuanHoa(truyVan)).split(" ").filter(function (t) { return t.length >= 2; });
  }

  function demLan(norm, tu) {
    var n = 0, i = norm.indexOf(tu);
    while (i !== -1) { n += 1; i = norm.indexOf(tu, i + tu.length); }
    return n;
  }

  function timKiem(ds, truyVan) {
    var tu = tachTu(truyVan);
    if (!tu.length) { return []; }
    var cum = tu.join(" ");
    var kq = [];
    ds.forEach(function (m, thuTu) {
      var diem = 0, viTri = -1, du = true;
      for (var i = 0; i < tu.length; i++) {
        var v = m.norm.indexOf(tu[i]);
        if (v === -1) { du = false; break; }
        diem += demLan(m.norm, tu[i]);
        if (viTri === -1 || v < viTri) { viTri = v; }
      }
      if (!du) { return; }
      if (tu.length > 1) {
        var c = m.norm.indexOf(cum);
        if (c !== -1) { diem += 6; viTri = c; }
      }
      if (m.normTieuDe.indexOf(cum) !== -1) { diem += 4; }
      kq.push({ muc: m, diem: diem, viTri: viTri, thuTu: thuTu });
    });
    kq.sort(function (a, b) { return (b.diem - a.diem) || (a.thuTu - b.thuTu); });
    return kq;
  }

  // Đoạn trích có đánh dấu từ khóa: trả về danh sách {chu, noiBat}
  function lamTrich(text, norm, tu, viTri) {
    var bd = Math.max(0, viTri - 80);
    if (bd > 0) {
      var s = text.indexOf(" ", bd);
      bd = s === -1 ? bd : s + 1;
    }
    var kt = Math.min(text.length, bd + 230);
    if (kt < text.length) {
      var s2 = text.lastIndexOf(" ", kt);
      kt = s2 > bd ? s2 : kt;
    }
    var doanText = text.slice(bd, kt), doanNorm = norm.slice(bd, kt);
    var khoang = [];
    var cum = tu.join(" ");
    if (tu.length > 1) {
      var ic = doanNorm.indexOf(cum);
      while (ic !== -1) { khoang.push([ic, ic + cum.length]); ic = doanNorm.indexOf(cum, ic + cum.length); }
    }
    tu.forEach(function (t) {
      var i = doanNorm.indexOf(t);
      while (i !== -1) { khoang.push([i, i + t.length]); i = doanNorm.indexOf(t, i + t.length); }
    });
    khoang.sort(function (a, b) { return a[0] - b[0]; });
    var gop = [];
    khoang.forEach(function (k) {
      var cuoi = gop[gop.length - 1];
      if (cuoi && (k[0] <= cuoi[1] || (k[0] - cuoi[1] === 1 && doanNorm.charAt(cuoi[1]) === " "))) { cuoi[1] = Math.max(cuoi[1], k[1]); } else { gop.push([k[0], k[1]]); }
    });
    var kq = [], vt = 0;
    if (bd > 0) { kq.push({ chu: "… ", noiBat: false }); }
    gop.forEach(function (k) {
      if (k[0] > vt) { kq.push({ chu: doanText.slice(vt, k[0]), noiBat: false }); }
      kq.push({ chu: doanText.slice(k[0], k[1]), noiBat: true });
      vt = k[1];
    });
    if (vt < doanText.length) { kq.push({ chu: doanText.slice(vt), noiBat: false }); }
    if (kt < text.length) { kq.push({ chu: " …", noiBat: false }); }
    return kq;
  }

  // Đoạn chữ dùng để trình duyệt tô sáng và cuộn tới đúng chỗ (Text Fragment)
  function maTrichDan(text, viTri) {
    var bd = text.lastIndexOf(" ", viTri) + 1;
    var doan = text.slice(bd).split(" ").slice(0, 6).join(" ").replace(/[.,;:!?]+$/, "");
    return encodeURIComponent(doan).replace(/-/g, "%2D");
  }

  // ----- Tải dữ liệu: ưu tiên đọc trực tiếp các trang chương, dự phòng bằng chỉ mục có sẵn -----
  function taiChiMuc() {
    function duPhong() {
      return new Promise(function (xong) {
        if (goc.CHI_MUC_TINH) { xong(goc.CHI_MUC_TINH); return; }
        var s = document.createElement("script");
        s.src = "js/chi-muc-tinh.js";
        s.onload = function () { xong(goc.CHI_MUC_TINH || []); };
        s.onerror = function () { xong([]); };
        document.head.appendChild(s);
      });
    }
    if (location.protocol === "file:" || typeof goc.fetch !== "function") { return duPhong(); }
    var phan = new DOMParser();
    return goc.fetch("muc-luc.html").then(function (r) {
      if (!r.ok) { throw new Error("muc-luc"); }
      return r.text();
    }).then(function (html) {
      var doc = phan.parseFromString(html, "text/html");
      var thay = {}, cacChuong = [];
      Array.prototype.forEach.call(doc.querySelectorAll(".ds-chuong a"), function (a) {
        var m = (a.getAttribute("href") || "").match(/chuong-(\d+)\.html/);
        if (m && !thay[m[1]]) { thay[m[1]] = 1; cacChuong.push({ so: parseInt(m[1], 10), ten: a.textContent }); }
      });
      if (!cacChuong.length) { throw new Error("rong"); }
      return Promise.all(cacChuong.map(function (c) {
        return goc.fetch("chuong-" + c.so + ".html").then(function (r) {
          if (!r.ok) { throw new Error("chuong"); }
          return r.text();
        }).then(function (h) { return trichChuong(phan.parseFromString(h, "text/html"), c.so, c.ten); });
      }));
    }).catch(duPhong);
  }

  // ----- Giao diện -----
  function veKetQua(r, tu) {
    var m = r.muc;
    var li = document.createElement("li");
    li.className = "ket-qua-tim";

    var nhan = document.createElement("p");
    nhan.className = "nhan-tim";
    nhan.textContent = m.tieuDeChuong + (m.tieuDeMuc ? " › " + m.tieuDeMuc : "");
    li.appendChild(nhan);

    var trich = document.createElement("p");
    trich.className = "trich-tim";
    lamTrich(m.text, m.norm, tu, r.viTri).forEach(function (d) {
      if (d.noiBat) {
        var mk = document.createElement("mark");
        mk.textContent = d.chu;
        trich.appendChild(mk);
      } else {
        trich.appendChild(document.createTextNode(d.chu));
      }
    });
    li.appendChild(trich);

    var a = document.createElement("a");
    a.href = "chuong-" + m.chuong + ".html#:~:text=" + maTrichDan(m.text, r.viTri);
    a.textContent = "Đọc đoạn này";
    li.appendChild(a);
    return li;
  }

  function khoiDong() {
    var o = document.getElementById("o-tim");
    var ds = document.getElementById("ds-kq");
    var dem = document.getElementById("dem-kq");
    var goiY = document.getElementById("goi-y");
    var form = document.getElementById("form-tim");
    if (!o || !ds || !dem) { return; }

    var duLieu = null, soChuong = 0, hen = 0;

    function xoa() { while (ds.firstChild) { ds.removeChild(ds.firstChild); } }

    function tim(capNhatUrl) {
      var q = o.value;
      if (capNhatUrl && goc.history && goc.history.replaceState) {
        try { goc.history.replaceState(null, "", q.trim() ? "?q=" + encodeURIComponent(q.trim()) : goc.location.pathname); } catch (loi) { /* bỏ qua */ }
      }
      xoa();
      if (!duLieu) { return; }
      if (!q.trim()) {
        dem.textContent = "Gõ từ khóa để tìm trong " + soChuong + " chương. Bạn có thể gõ không dấu.";
        return;
      }
      var tu = tachTu(q);
      if (!tu.length) { dem.textContent = "Hãy nhập từ khóa có ít nhất 2 chữ cái."; return; }
      var kq = timKiem(duLieu, q);
      if (!kq.length) {
        dem.textContent = "Không tìm thấy “" + q.trim() + "”. Thử từ khóa ngắn hơn hoặc gõ không dấu.";
        return;
      }
      var cac = {};
      kq.forEach(function (r) { cac[r.muc.chuong] = 1; });
      dem.textContent = "Tìm thấy " + kq.length + " đoạn trong " + Object.keys(cac).length + " chương" +
        (kq.length > TOI_DA_HIEN ? " (hiện " + TOI_DA_HIEN + " đoạn đầu)" : "") + ".";
      kq.slice(0, TOI_DA_HIEN).forEach(function (r) { ds.appendChild(veKetQua(r, tu)); });
    }

    if (goiY) {
      GOI_Y.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chip-tim";
        b.textContent = t;
        b.addEventListener("click", function () { o.value = t; tim(true); o.focus(); });
        goiY.appendChild(b);
      });
    }
    o.addEventListener("input", function () {
      goc.clearTimeout(hen);
      hen = goc.setTimeout(function () { tim(true); }, 120);
    });
    if (form) { form.addEventListener("submit", function (e) { e.preventDefault(); tim(true); }); }

    dem.textContent = "Đang tải nội dung sách…";
    var q0 = "";
    try { q0 = new goc.URLSearchParams(goc.location.search).get("q") || ""; } catch (loi) { q0 = ""; }
    if (q0) { o.value = q0; }
    taiChiMuc().then(function (cm) {
      duLieu = lamPhang(cm);
      soChuong = cm.length;
      tim(false);
    });
  }

  goc.TimKiemSach = { chuanHoa: chuanHoa, boDau: boDau, trichChuong: trichChuong, lamPhang: lamPhang, timKiem: timKiem, tachTu: tachTu, lamTrich: lamTrich, maTrichDan: maTrichDan };
  if (goc.document && goc.document.getElementById("o-tim")) { khoiDong(); }
})(window);
