(function () {
  // ===== NỘI DUNG: muốn thêm, sửa, xóa mốc thời gian thì chỉ cần sửa danh sách này =====
  // nam: năm hiển thị | tieuDe: tên sự kiện | noiDung: một câu giải thích
  // chuong: số chương có kể về sự kiện | phan: thuộc Phần mấy (1 đến 4)
  var CAC_MOC = [
    { nam: "2879 TCN", tieuDe: "Kinh Dương Vương lập nước Xích Quỷ", noiDung: "Theo truyền thuyết, đây là khởi đầu của họ Hồng Bàng.", chuong: 1, phan: 1 },
    { nam: "257 TCN", tieuDe: "Nước Âu Lạc ra đời", noiDung: "Thục Phán hợp nhất Tây Âu và Lạc Việt, xưng là An Dương Vương.", chuong: 2, phan: 1 },
    { nam: "179 TCN", tieuDe: "Triệu Đà chiếm Âu Lạc", noiDung: "Nước Âu Lạc mất vào tay Nam Việt.", chuong: 2, phan: 1 },

    { nam: "111 TCN", tieuDe: "Nhà Hán đặt ách đô hộ", noiDung: "Mở đầu thời Bắc thuộc kéo dài hơn một nghìn năm.", chuong: 3, phan: 2 },
    { nam: "40", tieuDe: "Hai Bà Trưng khởi nghĩa", noiDung: "Trưng Trắc, Trưng Nhị dựng cờ ở Mê Linh, đánh đuổi thái thú Tô Định.", chuong: 3, phan: 2 },
    { nam: "248", tieuDe: "Bà Triệu nổi dậy", noiDung: "Triệu Thị Trinh khởi nghĩa ở vùng Cửu Chân chống nhà Ngô.", chuong: 3, phan: 2 },
    { nam: "544", tieuDe: "Lý Nam Đế lập nước Vạn Xuân", noiDung: "Lý Bí lên ngôi sau khi đánh đuổi quân đô hộ.", chuong: 3, phan: 2 },
    { nam: "905", tieuDe: "Khúc Thừa Dụ giành quyền tự chủ", noiDung: "Họ Khúc dựng nền tự chủ khi nhà Đường suy yếu.", chuong: 4, phan: 2 },
    { nam: "938", tieuDe: "Ngô Quyền thắng trận Bạch Đằng", noiDung: "Chiến thắng khép lại thời Bắc thuộc.", chuong: 4, phan: 2 },

    { nam: "968", tieuDe: "Đinh Tiên Hoàng lên ngôi", noiDung: "Đặt tên nước là Đại Cồ Việt, đóng đô ở Hoa Lư.", chuong: 5, phan: 3 },
    { nam: "981", tieuDe: "Lê Hoàn đánh bại quân Tống", noiDung: "Cuộc kháng chiến chống Tống lần thứ nhất thắng lợi.", chuong: 5, phan: 3 },
    { nam: "1010", tieuDe: "Lý Thái Tổ dời đô ra Thăng Long", noiDung: "Kinh đô chuyển từ Hoa Lư về thành Đại La.", chuong: 6, phan: 3 },
    { nam: "1054", tieuDe: "Quốc hiệu Đại Việt", noiDung: "Lý Thánh Tông đổi tên nước thành Đại Việt.", chuong: 6, phan: 3 },
    { nam: "1076 - 1077", tieuDe: "Kháng chiến chống Tống lần hai", noiDung: "Lý Thường Kiệt chặn quân Tống trên sông Như Nguyệt.", chuong: 6, phan: 3 },
    { nam: "1225", tieuDe: "Nhà Trần lên nắm quyền", noiDung: "Trần Cảnh lên ngôi sau khi Lý Chiêu Hoàng nhường ngôi.", chuong: 7, phan: 3 },
    { nam: "1258", tieuDe: "Kháng chiến chống Mông - Nguyên lần một", noiDung: "Quân ta phản công ở Đông Bộ Đầu, đánh bại quân Mông Cổ.", chuong: 7, phan: 3 },
    { nam: "1285", tieuDe: "Kháng chiến chống Mông - Nguyên lần hai", noiDung: "Các chiến thắng Hàm Tử, Chương Dương, Tây Kết giải phóng Thăng Long.", chuong: 7, phan: 3 },
    { nam: "1287 - 1288", tieuDe: "Kháng chiến chống Mông - Nguyên lần ba", noiDung: "Trần Hưng Đạo đánh tan thủy quân giặc trên sông Bạch Đằng.", chuong: 7, phan: 3 },
    { nam: "1400", tieuDe: "Hồ Quý Ly lập nhà Hồ", noiDung: "Đổi quốc hiệu thành Đại Ngu và tiến hành nhiều cải cách.", chuong: 8, phan: 3 },
    { nam: "1407", tieuDe: "Nhà Hồ sụp đổ", noiDung: "Đất nước rơi vào thời thuộc Minh.", chuong: 8, phan: 3 },
    { nam: "1418", tieuDe: "Khởi nghĩa Lam Sơn", noiDung: "Lê Lợi dựng cờ khởi nghĩa ở Thanh Hóa.", chuong: 9, phan: 3 },
    { nam: "1428", tieuDe: "Lê Thái Tổ lên ngôi", noiDung: "Mở đầu triều Hậu Lê; Nguyễn Trãi viết Bình Ngô đại cáo.", chuong: 9, phan: 3 },
    { nam: "1460 - 1497", tieuDe: "Thời Lê Thánh Tông", noiDung: "Đỉnh cao của triều Lê sơ, bộ luật Hồng Đức ra đời.", chuong: 9, phan: 3 },
    { nam: "1527", tieuDe: "Mạc Đăng Dung lập nhà Mạc", noiDung: "Mở đầu cảnh đối đầu giữa Nam triều và Bắc triều.", chuong: 9, phan: 3 },
    { nam: "1771", tieuDe: "Khởi nghĩa Tây Sơn", noiDung: "Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ ở Bình Định.", chuong: 10, phan: 3 },
    { nam: "1785", tieuDe: "Chiến thắng Rạch Gầm - Xoài Mút", noiDung: "Nguyễn Huệ đánh tan quân Xiêm trên sông Tiền.", chuong: 10, phan: 3 },
    { nam: "1789", tieuDe: "Chiến thắng Ngọc Hồi - Đống Đa", noiDung: "Quang Trung đại phá quân Thanh.", chuong: 10, phan: 3 },
    { nam: "1802", tieuDe: "Gia Long lập nhà Nguyễn", noiDung: "Triều đại phong kiến cuối cùng của Việt Nam.", chuong: 11, phan: 3 },
    { nam: "1858", tieuDe: "Pháp tấn công Đà Nẵng", noiDung: "Mở đầu cuộc xâm lược của thực dân Pháp.", chuong: 11, phan: 3 },
    { nam: "1884", tieuDe: "Hiệp ước Pa-tơ-nốt", noiDung: "Triều Nguyễn thừa nhận quyền bảo hộ của Pháp.", chuong: 11, phan: 3 },
    { nam: "1885", tieuDe: "Chiếu Cần Vương", noiDung: "Vua Hàm Nghi kêu gọi văn thân và nhân dân đứng lên cứu nước.", chuong: 11, phan: 3 },

    { nam: "1930", tieuDe: "Đảng Cộng sản Việt Nam ra đời", noiDung: "Hội nghị hợp nhất các tổ chức cộng sản họp ở Hương Cảng.", chuong: 12, phan: 4 },
    { nam: "1945", tieuDe: "Cách mạng tháng Tám và Tuyên ngôn Độc lập", noiDung: "Ngày 2 tháng 9, nước Việt Nam Dân chủ Cộng hòa ra đời.", chuong: 12, phan: 4 },
    { nam: "1954", tieuDe: "Chiến thắng Điện Biên Phủ", noiDung: "Hiệp định Giơ-ne-vơ chấm dứt chiến tranh ở Đông Dương.", chuong: 13, phan: 4 },
    { nam: "1973", tieuDe: "Hiệp định Pa-ri", noiDung: "Chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.", chuong: 13, phan: 4 },
    { nam: "1975", tieuDe: "Giải phóng miền Nam", noiDung: "Ngày 30 tháng 4, đất nước thống nhất về mặt lãnh thổ.", chuong: 13, phan: 4 },
    { nam: "1986", tieuDe: "Công cuộc Đổi mới", noiDung: "Đại hội VI quyết định chuyển sang kinh tế nhiều thành phần.", chuong: 13, phan: 4 },
    { nam: "2007", tieuDe: "Gia nhập WTO", noiDung: "Việt Nam trở thành thành viên chính thức của Tổ chức Thương mại Thế giới.", chuong: 13, phan: 4 }
  ];

  var TEN_PHAN = {
    1: "Phần I: Thời dựng nước",
    2: "Phần II: Thời Bắc thuộc",
    3: "Phần III: Các triều đại phong kiến",
    4: "Phần IV: Cận đại và hiện đại"
  };

  // ===== PHẦN CHẠY: không cần sửa =====
  var danhSach = document.getElementById("danh-sach-moc");
  var boLoc = document.getElementById("bo-loc");
  if (!danhSach || !boLoc) {
    return;
  }

  var phanDangLoc = 0; // 0 là hiện tất cả
  var nutLoc = [];

  function veDanhSach() {
    danhSach.innerHTML = "";
    CAC_MOC.forEach(function (moc) {
      if (phanDangLoc !== 0 && moc.phan !== phanDangLoc) {
        return;
      }

      var muc = document.createElement("li");
      muc.className = "moc p" + moc.phan;

      var nam = document.createElement("span");
      nam.className = "nam";
      nam.textContent = moc.nam;
      muc.appendChild(nam);

      var tieuDe = document.createElement("h3");
      tieuDe.textContent = moc.tieuDe;
      muc.appendChild(tieuDe);

      var noiDung = document.createElement("p");
      noiDung.textContent = moc.noiDung;
      muc.appendChild(noiDung);

      var lienKet = document.createElement("a");
      lienKet.href = "chuong-" + moc.chuong + ".html";
      lienKet.textContent = "Đọc chương " + moc.chuong;
      muc.appendChild(lienKet);

      danhSach.appendChild(muc);
    });
  }

  function chonPhan(phan) {
    phanDangLoc = phan;
    nutLoc.forEach(function (nut) {
      var dangChon = Number(nut.getAttribute("data-phan")) === phan;
      nut.classList.toggle("dang-chon", dangChon);
      nut.setAttribute("aria-pressed", dangChon ? "true" : "false");
    });
    veDanhSach();
  }

  function taoNutLoc(chu, phan) {
    var nut = document.createElement("button");
    nut.type = "button";
    nut.textContent = chu;
    nut.setAttribute("data-phan", String(phan));
    nut.addEventListener("click", function () { chonPhan(phan); });
    boLoc.appendChild(nut);
    nutLoc.push(nut);
  }

  taoNutLoc("Tất cả", 0);
  taoNutLoc("Phần I", 1);
  taoNutLoc("Phần II", 2);
  taoNutLoc("Phần III", 3);
  taoNutLoc("Phần IV", 4);

  chonPhan(0);
})();
