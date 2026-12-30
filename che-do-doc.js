(function () {
  var trang = document.querySelector(".trang-giay");
  if (!trang) {
    return;
  }

  var KHOA_CHE_DO = "sach-che-do";
  var KHOA_CO_CHU = "sach-co-chu";
  var CO_NHO_NHAT = 15;
  var CO_LON_NHAT = 26;
  var CO_MAC_DINH = 18;

  function docLuu(khoa) {
    try {
      return localStorage.getItem(khoa);
    } catch (loi) {
      return null;
    }
  }

  function ghiLuu(khoa, giaTri) {
    try {
      localStorage.setItem(khoa, giaTri);
    } catch (loi) {
      // Không lưu được thì bỏ qua, trang vẫn chạy bình thường
    }
  }

  var cheDo = docLuu(KHOA_CHE_DO) || "giay";
  var coChu = parseInt(docLuu(KHOA_CO_CHU), 10) || CO_MAC_DINH;

  var thanh = document.createElement("div");
  thanh.className = "thanh-doc";

  var nutCheDo = {};

  function taoNut(chu, hanhDong) {
    var nut = document.createElement("button");
    nut.type = "button";
    nut.textContent = chu;
    nut.addEventListener("click", hanhDong);
    thanh.appendChild(nut);
    return nut;
  }

  function apDung() {
    document.body.classList.remove("che-do-sang", "che-do-toi");
    if (cheDo === "sang") {
      document.body.classList.add("che-do-sang");
    } else if (cheDo === "toi") {
      document.body.classList.add("che-do-toi");
    }

    document.documentElement.style.setProperty("--co-chu", coChu + "px");

    for (var ten in nutCheDo) {
      nutCheDo[ten].classList.toggle("dang-chon", ten === cheDo);
    }
  }

  function chonCheDo(ten) {
    cheDo = ten;
    ghiLuu(KHOA_CHE_DO, ten);
    apDung();
  }

  function doiCoChu(buoc) {
    var moi = coChu + buoc;
    if (moi < CO_NHO_NHAT || moi > CO_LON_NHAT) {
      return;
    }
    coChu = moi;
    ghiLuu(KHOA_CO_CHU, String(coChu));
    apDung();
  }

  nutCheDo.giay = taoNut("Giấy cũ", function () { chonCheDo("giay"); });
  nutCheDo.sang = taoNut("Sáng", function () { chonCheDo("sang"); });
  nutCheDo.toi = taoNut("Tối", function () { chonCheDo("toi"); });
  taoNut("A-", function () { doiCoChu(-1); });
  taoNut("A+", function () { doiCoChu(1); });

  trang.insertBefore(thanh, trang.firstChild);
  apDung();
})();
