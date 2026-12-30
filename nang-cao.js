/* Chức năng nâng cao: mục trong chương, thời gian đọc, lưu vị trí, giãn dòng, in.
   Đặt tại js/nang-cao.js */
(function () {
  function khoiDong() {
    var goc = document.querySelector('main') || document.body;
    var laChuong = /chuong-\d+/.test(location.pathname);
    var KHOA = 'sv-vi-tri', KHOA_GIAN = 'sv-gian-dong';

    function doc(k, md) { try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? md : v; } catch (e) { return md; } }
    function ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    function tao(the, chu, lop) { var x = document.createElement(the); if (chu) x.textContent = chu; if (lop) x.className = lop; return x; }

    var css = tao('style');
    css.textContent =
      '.nc-mo{position:fixed;left:14px;bottom:14px;z-index:1000;padding:10px 16px;border-radius:24px;border:1px solid #8a6d3b;background:#5c1f14;color:#fff;font:inherit;cursor:pointer}' +
      '.nc-bang{position:fixed;left:14px;bottom:68px;z-index:1000;width:min(320px,calc(100vw - 28px));max-height:70vh;overflow:auto;box-sizing:border-box;padding:14px 16px;border:1px solid #8a6d3b;border-radius:10px;background:#fbf3df;color:#2b2016;text-align:left;line-height:1.5}' +
      '.nc-bang[hidden]{display:none}.nc-bang h4{margin:14px 0 6px}' +
      '.nc-bang button{font:inherit;cursor:pointer;background:transparent;color:inherit;border:1px solid #8a6d3b;border-radius:6px;padding:5px 10px;margin:2px}' +
      '.nc-bang a{color:#7a2a18}.nc-muc{display:block;padding:4px 0}' +
      'body.nc-gian-1 p,body.nc-gian-1 li{line-height:2}body.nc-gian-2 p,body.nc-gian-2 li{line-height:2.35}' +
      '@media print{.nc-mo,.nc-bang,button{display:none!important}body{background:#fff!important;color:#000!important}}';
    document.head.appendChild(css);

    var nut = tao('button', '☰ Tiện ích', 'nc-mo');
    var bang = tao('div', '', 'nc-bang');
    bang.hidden = true;
    nut.setAttribute('aria-expanded', 'false');
    function mo(hien) { bang.hidden = !hien; nut.setAttribute('aria-expanded', String(hien)); }
    nut.onclick = function () { mo(bang.hidden); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') mo(false); });

    /* 1. Thời gian đọc và mục trong chương */
    if (laChuong) {
      var soTu = goc.innerText.trim().split(/\s+/).length;
      bang.appendChild(tao('div', 'Thời gian đọc: khoảng ' + Math.max(1, Math.round(soTu / 220)) + ' phút'));
      var ds = goc.querySelectorAll('h2, h3');
      if (ds.length) {
        bang.appendChild(tao('h4', 'Trong chương này'));
        ds.forEach(function (h, i) {
          if (!h.id) h.id = 'muc-' + (i + 1);
          var a = tao('a', h.textContent, 'nc-muc');
          a.href = '#' + h.id;
          a.onclick = function () { mo(false); };
          bang.appendChild(a);
        });
      }
    }

    /* 2. Lưu nhiều vị trí đang đọc */
    bang.appendChild(tao('h4', 'Vị trí đã lưu'));
    var khung = tao('div');
    function cao() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }
    function ve() {
      khung.textContent = '';
      var ds = doc(KHOA, []);
      if (!ds.length) khung.appendChild(tao('div', 'Chưa lưu vị trí nào.'));
      ds.forEach(function (m, i) {
        var dong = tao('div');
        var a = tao('a', m.ten + ' (' + Math.round(m.tiLe * 100) + '%)');
        a.href = m.trang + '?vt=' + m.tiLe.toFixed(4);
        var xoa = tao('button', 'Xóa');
        xoa.onclick = function () { ds.splice(i, 1); ghi(KHOA, ds); ve(); };
        dong.appendChild(a); dong.appendChild(xoa); khung.appendChild(dong);
      });
    }
    var luu = tao('button', 'Lưu vị trí này');
    luu.onclick = function () {
      var ds = doc(KHOA, []);
      ds.unshift({ trang: location.pathname, ten: document.title, tiLe: Math.min(1, scrollY / cao()) });
      if (!ghi(KHOA, ds.slice(0, 10))) alert('Trình duyệt không cho lưu.');
      ve();
    };
    bang.appendChild(luu); bang.appendChild(khung); ve();

    /* 3. Giãn dòng */
    bang.appendChild(tao('h4', 'Giãn dòng'));
    function gian(n) {
      document.body.classList.remove('nc-gian-1', 'nc-gian-2');
      if (n) document.body.classList.add('nc-gian-' + n);
      ghi(KHOA_GIAN, n);
    }
    ['Mặc định', 'Thoáng', 'Rất thoáng'].forEach(function (ten, n) {
      var b = tao('button', ten); b.onclick = function () { gian(n); }; bang.appendChild(b);
    });
    gian(doc(KHOA_GIAN, 0));

    /* 4. In hoặc lưu PDF */
    bang.appendChild(tao('h4', 'Khác'));
    var inTrang = tao('button', 'In / lưu PDF trang này');
    inTrang.onclick = function () { mo(false); window.print(); };
    bang.appendChild(inTrang);

    document.body.appendChild(bang);
    document.body.appendChild(nut);

    /* Mở lại đúng vị trí đã lưu */
    var vt = parseFloat(new URLSearchParams(location.search).get('vt'));
    if (vt >= 0) setTimeout(function () { scrollTo(0, vt * cao()); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong);
  else khoiDong();
})();
