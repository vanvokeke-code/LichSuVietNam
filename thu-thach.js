(function () {
  "use strict";

  // ===== NỘI DUNG: muốn thêm, sửa, xóa câu hỏi thì chỉ cần sửa danh sách này =====
  // chuong: số chương mà câu hỏi lấy nội dung
  // hoi: câu hỏi
  // dapAn: các đáp án. ĐÁP ÁN ĐÚNG LUÔN VIẾT ĐẦU TIÊN (trang sẽ tự xáo trộn khi hiển thị)
  // giaiThich: lời giải thích hiện ra sau khi người đọc chọn
  var CAU_HOI = [
    { chuong: 1, hoi: "Theo truyền thuyết, Lạc Long Quân và Âu Cơ sinh ra bao nhiêu người con?",
      dapAn: ["Một trăm người con", "Năm mươi người con", "Mười tám người con", "Mười lăm người con"],
      giaiThich: "Âu Cơ sinh một lần trăm người con. Năm mươi người theo mẹ lên núi, năm mươi người theo cha xuống biển." },
    { chuong: 1, hoi: "Trống đồng Đông Sơn thuộc nền văn hóa nào?",
      dapAn: ["Văn hóa Đông Sơn", "Văn hóa Sa Huỳnh", "Văn hóa Óc Eo", "Văn hóa Hòa Bình"],
      giaiThich: "Trống đồng Đông Sơn được tìm thấy ở miền Bắc, cùng niên đại với thời Hồng Bàng, thể hiện một nền văn hóa đồ đồng rất phát triển." },

    { chuong: 2, hoi: "An Dương Vương đóng đô ở đâu?",
      dapAn: ["Phong Khê, vùng Cổ Loa", "Hoa Lư", "Thăng Long", "Phú Xuân"],
      giaiThich: "Nhà vua cho xây thành Cổ Loa với nhiều vòng thành xoáy ốc, vừa là kinh đô vừa là công trình phòng thủ kiên cố." },
    { chuong: 2, hoi: "Năm nào Triệu Đà đánh chiếm nước Âu Lạc?",
      dapAn: ["Năm 179 trước Công nguyên", "Năm 257 trước Công nguyên", "Năm 111 trước Công nguyên", "Năm 40"],
      giaiThich: "Âu Lạc mất vào tay Nam Việt của Triệu Đà năm 179 trước Công nguyên. Đến năm 111 trước Công nguyên, nhà Hán mới chiếm Nam Việt." },

    { chuong: 3, hoi: "Hai Bà Trưng khởi nghĩa ở Mê Linh vào năm nào?",
      dapAn: ["Năm 40", "Năm 248", "Năm 544", "Năm 938"],
      giaiThich: "Năm 40, Trưng Trắc và Trưng Nhị nhanh chóng giành lại nhiều thành trì. Đến năm 43, nhà Hán cử Mã Viện sang đàn áp." },
    { chuong: 3, hoi: "Ai là người lập ra nước Vạn Xuân?",
      dapAn: ["Lý Bí (Lý Nam Đế)", "Triệu Quang Phục", "Mai Thúc Loan", "Phùng Hưng"],
      giaiThich: "Lý Bí khởi binh năm 542, đến năm 544 lên ngôi và đặt tên nước là Vạn Xuân." },
    { chuong: 3, hoi: "Sau khi Phùng Hưng mất, nhân dân tôn ông là gì?",
      dapAn: ["Bố Cái Đại Vương", "Mai Hắc Đế", "Triệu Việt Vương", "Trưng Vương"],
      giaiThich: "Phùng Hưng nổi dậy chiếm thành Tống Bình. Nhân dân tôn ông là Bố Cái Đại Vương để tưởng nhớ công lao." },

    { chuong: 4, hoi: "Năm 905, ai chiếm giữ thành Tống Bình và tự xưng là Tiết độ sứ, mở đầu nền tự chủ của họ Khúc?",
      dapAn: ["Khúc Thừa Dụ", "Dương Đình Nghệ", "Kiều Công Tiễn", "Ngô Quyền"],
      giaiThich: "Khúc Thừa Dụ nhân lúc nhà Đường suy yếu giành quyền tự chủ. Nhà Đường buộc phải công nhận chức vị này trên thực tế." },
    { chuong: 4, hoi: "Ngô Quyền đánh bại quân Nam Hán trên sông Bạch Đằng năm 938 bằng cách nào?",
      dapAn: ["Đóng cọc nhọn ngầm dưới sông rồi đợi nước triều rút", "Dùng hỏa công đốt thuyền giặc", "Mai phục trong rừng để chặn đường bộ", "Cố thủ trong thành Cổ Loa"],
      giaiThich: "Thuyền giặc mắc vào bãi cọc khi thủy triều rút, không thể xoay trở, bị quân ta tấn công từ hai bên bờ." },

    { chuong: 5, hoi: "Năm 968, Đinh Bộ Lĩnh lên ngôi hoàng đế và đặt tên nước là gì?",
      dapAn: ["Đại Cồ Việt", "Đại Việt", "Đại Ngu", "Vạn Xuân"],
      giaiThich: "Ông xưng là Đinh Tiên Hoàng và đóng đô ở Hoa Lư. Đây là lần đầu người Việt có vua xưng đế." },
    { chuong: 5, hoi: "Ai lên ngôi năm 980 để lãnh đạo cuộc kháng chiến chống quân Tống lần thứ nhất?",
      dapAn: ["Lê Hoàn", "Đinh Liễn", "Ngô Xương Văn", "Dương Tam Kha"],
      giaiThich: "Lê Hoàn lập ra nhà Tiền Lê và đánh bại quân Tống năm 981." },

    { chuong: 6, hoi: "Năm 1010, Lý Thái Tổ dời đô về đâu?",
      dapAn: ["Thành Đại La, sau đổi tên là Thăng Long", "Hoa Lư", "Cổ Loa", "Phú Xuân"],
      giaiThich: "Thăng Long chính là Hà Nội ngày nay. Hoa Lư là vùng núi non chật hẹp, khó mở mang lâu dài." },
    { chuong: 6, hoi: "Quốc hiệu Đại Việt được đặt vào năm 1054 dưới thời vua nào?",
      dapAn: ["Lý Thánh Tông", "Lý Thái Tổ", "Lý Nhân Tông", "Lý Huệ Tông"],
      giaiThich: "Tên gọi Đại Việt được các triều đại sau tiếp tục sử dụng trong nhiều thế kỷ." },
    { chuong: 6, hoi: "Trong cuộc kháng chiến chống Tống lần hai, Lý Thường Kiệt chặn quân giặc trên phòng tuyến nào?",
      dapAn: ["Sông Như Nguyệt", "Sông Bạch Đằng", "Sông Thao", "Sông Gianh"],
      giaiThich: "Phòng tuyến nằm trên bờ nam sông Như Nguyệt, nay là sông Cầu. Bài thơ Nam quốc sơn hà, tương truyền do Lý Thường Kiệt sáng tác, được truyền tụng ở đây." },

    { chuong: 7, hoi: "Ai được giao làm Quốc công tiết chế, thống lĩnh quân đội trong cuộc kháng chiến chống Mông - Nguyên lần hai?",
      dapAn: ["Trần Hưng Đạo (Trần Quốc Tuấn)", "Trần Thủ Độ", "Trần Khánh Dư", "Trần Bình Trọng"],
      giaiThich: "Trước đó, năm 1284, ông đã viết Hịch tướng sĩ để khích lệ tinh thần chiến đấu của quân sĩ." },
    { chuong: 7, hoi: "Hội nghị Diên Hồng họp vào cuối năm 1284 nhằm mục đích gì?",
      dapAn: ["Hỏi ý kiến các bô lão nên hòa hay đánh giặc", "Phong chức cho các tướng lĩnh", "Bàn việc dời đô", "Duyệt binh trước ngày xuất quân"],
      giaiThich: "Theo sử cũ, các bô lão đều đồng thanh trả lời “đánh”." },
    { chuong: 7, hoi: "Ai đã đánh tan đoàn thuyền lương của quân Nguyên ở Vân Đồn đầu năm 1288?",
      dapAn: ["Trần Khánh Dư", "Trần Nhật Duật", "Trần Thủ Độ", "Lê Văn Hưu"],
      giaiThich: "Mất lương thực, quân Nguyên lâm vào cảnh thiếu đói. Sau đó đạo thủy quân của Ô Mã Nhi bị tiêu diệt ở Bạch Đằng." },

    { chuong: 8, hoi: "Năm 1396, Hồ Quý Ly cho phát hành loại tiền giấy nào?",
      dapAn: ["Thông bảo hội sao", "Hồng Đức thông bảo", "Cảnh Hưng thông bảo", "Quang Trung thông bảo"],
      giaiThich: "Ông còn ban hành chính sách hạn điền và hạn nô để giảm thế lực của tầng lớp quyền quý." },
    { chuong: 8, hoi: "Thành nhà Hồ (thành Tây Đô) được xây dựng năm 1397 ở tỉnh nào?",
      dapAn: ["Thanh Hóa", "Ninh Bình", "Nghệ An", "Hà Tĩnh"],
      giaiThich: "Đến nay vẫn còn nhiều đoạn tường đá đồ sộ của Thành nhà Hồ." },

    { chuong: 9, hoi: "Lê Lợi dựng cờ khởi nghĩa Lam Sơn vào năm nào?",
      dapAn: ["Năm 1418", "Năm 1407", "Năm 1427", "Năm 1428"],
      giaiThich: "Cuộc khởi nghĩa kéo dài đến năm 1427. Năm 1428, Lê Lợi lên ngôi, mở đầu triều Hậu Lê." },
    { chuong: 9, hoi: "Trong khởi nghĩa Lam Sơn, ai được nhắc đến là người dâng kế sách đánh giặc bằng lòng nhân nghĩa và mưu lược?",
      dapAn: ["Nguyễn Trãi", "Nguyễn Chích", "Lê Thánh Tông", "Nguyễn Thiếp"],
      giaiThich: "Nguyễn Trãi là người tài đứng bên cạnh Lê Lợi suốt cuộc kháng chiến." },
    { chuong: 9, hoi: "Bộ luật Hồng Đức ra đời dưới thời vua nào?",
      dapAn: ["Lê Thánh Tông", "Lê Thái Tổ", "Lý Thái Tông", "Gia Long"],
      giaiThich: "Thời Lê Thánh Tông là đỉnh cao của triều Lê sơ, với nhiều cải cách và nền giáo dục khoa cử phát triển mạnh." },

    { chuong: 10, hoi: "Chiến thắng Ngọc Hồi - Đống Đa năm 1789 do ai chỉ huy?",
      dapAn: ["Quang Trung (Nguyễn Huệ)", "Nguyễn Nhạc", "Nguyễn Ánh", "Nguyễn Lữ"],
      giaiThich: "Quân Tây Sơn đánh bất ngờ vào các đồn Hà Hồi, Ngọc Hồi và Đống Đa. Tôn Sĩ Nghị bỏ chạy về nước." },
    { chuong: 10, hoi: "Năm 1785, Nguyễn Huệ đánh tan quân Xiêm ở đâu?",
      dapAn: ["Rạch Gầm - Xoài Mút", "Bạch Đằng", "Chi Lăng", "Tốt Động - Chúc Động"],
      giaiThich: "Trận địa nằm trên khúc sông Tiền thuộc vùng Tiền Giang. Quân Xiêm bị đánh bất ngờ và tan rã gần hết." },
    { chuong: 10, hoi: "Khi lên ngôi hoàng đế ở Phú Xuân, Nguyễn Huệ lấy niên hiệu là gì?",
      dapAn: ["Quang Trung", "Thái Đức", "Cảnh Thịnh", "Gia Long"],
      giaiThich: "Thái Đức là niên hiệu của Nguyễn Nhạc. Cảnh Thịnh là niên hiệu của Nguyễn Quang Toản." },

    { chuong: 11, hoi: "Nguyễn Ánh lên ngôi hoàng đế, lấy niên hiệu Gia Long, mở đầu nhà Nguyễn vào năm nào?",
      dapAn: ["Năm 1802", "Năm 1788", "Năm 1820", "Năm 1858"],
      giaiThich: "Nhà Nguyễn là triều đại phong kiến cuối cùng của Việt Nam, kéo dài đến năm 1945." },
    { chuong: 11, hoi: "Thực dân Pháp nổ súng tấn công Đà Nẵng, mở đầu cuộc xâm lược Việt Nam vào năm nào?",
      dapAn: ["Năm 1858", "Năm 1862", "Năm 1873", "Năm 1884"],
      giaiThich: "Gặp sự chống cự ở Đà Nẵng, năm 1859 Pháp chuyển vào đánh chiếm Gia Định." },
    { chuong: 11, hoi: "Hiệp ước nào năm 1884 chính thức thừa nhận quyền bảo hộ của Pháp trên toàn lãnh thổ Việt Nam?",
      dapAn: ["Hiệp ước Pa-tơ-nốt", "Hiệp ước Nhâm Tuất", "Hiệp ước Giáp Tuất", "Hiệp ước Hác-măng"],
      giaiThich: "Hiệp ước Pa-tơ-nốt được ký thay cho Hiệp ước Hác-măng năm 1883. Từ đây nhà Nguyễn mất quyền độc lập về chính trị và ngoại giao." },
    { chuong: 11, hoi: "Ai đã đưa vua Hàm Nghi ra khỏi kinh thành và ban chiếu Cần Vương năm 1885?",
      dapAn: ["Tôn Thất Thuyết", "Phan Đình Phùng", "Nguyễn Tri Phương", "Hoàng Diệu"],
      giaiThich: "Phong trào Cần Vương lan rộng khắp Trung Kỳ và Bắc Kỳ, nổi bật là khởi nghĩa Hương Khê của Phan Đình Phùng." },

    { chuong: 12, hoi: "Đảng Cộng sản Việt Nam được thành lập ngày 3 tháng 2 năm 1930 ở đâu?",
      dapAn: ["Hương Cảng (Hồng Kông)", "Pác Bó (Cao Bằng)", "Quảng Châu (Trung Quốc)", "Hà Nội"],
      giaiThich: "Nguyễn Ái Quốc chủ trì hội nghị hợp nhất các tổ chức cộng sản trong nước." },
    { chuong: 12, hoi: "Năm 1911, Nguyễn Tất Thành ra đi tìm đường cứu nước từ bến cảng nào?",
      dapAn: ["Bến Nhà Rồng", "Cảng Hải Phòng", "Cảng Đà Nẵng", "Cảng Cam Ranh"],
      giaiThich: "Sau nhiều năm bôn ba qua nhiều nước, ông lấy tên Nguyễn Ái Quốc." },
    { chuong: 12, hoi: "Ngày 2 tháng 9 năm 1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ở đâu?",
      dapAn: ["Quảng trường Ba Đình, Hà Nội", "Dinh Độc Lập", "Nhà hát Lớn Hà Nội", "Cung điện Huế"],
      giaiThich: "Bản Tuyên ngôn tuyên bố khai sinh nước Việt Nam Dân chủ Cộng hòa." },

    { chuong: 13, hoi: "Chiến dịch Điện Biên Phủ năm 1954 kéo dài bao nhiêu ngày đêm?",
      dapAn: ["56 ngày đêm", "45 ngày đêm", "66 ngày đêm", "75 ngày đêm"],
      giaiThich: "Chiến dịch diễn ra từ ngày 13 tháng 3 đến ngày 7 tháng 5 năm 1954." },
    { chuong: 13, hoi: "Hiệp định Pa-ri về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký vào năm nào?",
      dapAn: ["Năm 1973", "Năm 1954", "Năm 1968", "Năm 1975"],
      giaiThich: "Hiệp định được ký ngày 27 tháng 1 năm 1973." },
    { chuong: 13, hoi: "Đại hội lần thứ VI của Đảng quyết định đường lối Đổi mới vào năm nào?",
      dapAn: ["Năm 1986", "Năm 1975", "Năm 1991", "Năm 1995"],
      giaiThich: "Đường lối Đổi mới chuyển từ cơ chế kế hoạch hóa tập trung bao cấp sang kinh tế nhiều thành phần theo cơ chế thị trường." },
    { chuong: 13, hoi: "Việt Nam trở thành thành viên chính thức của Tổ chức Thương mại Thế giới (WTO) vào năm nào?",
      dapAn: ["Năm 2007", "Năm 1995", "Năm 2001", "Năm 2015"],
      giaiThich: "Năm 1995, Việt Nam bình thường hóa quan hệ với Hoa Kỳ và gia nhập ASEAN." }
  ];

  // ===== PHẦN CHẠY: không cần sửa =====
  var TOI_DA = 10;
  var TEN_PHAN = { 0: "Tất cả", 1: "Phần I", 2: "Phần II", 3: "Phần III", 4: "Phần IV" };

  var khu = document.getElementById("khu-choi");
  if (!khu) {
    return;
  }

  var phamVi = 0;
  var danhSach = [];
  var viTri = 0;
  var diem = 0;
  var cauSai = [];

  function phanCuaChuong(c) {
    if (c <= 2) { return 1; }
    if (c <= 4) { return 2; }
    if (c <= 11) { return 3; }
    return 4;
  }

  function xaoTron(mang) {
    var b = mang.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function tao(ten, lop, chu) {
    var e = document.createElement(ten);
    if (lop) { e.className = lop; }
    if (chu !== undefined) { e.textContent = chu; }
    return e;
  }

  function lienKetChuong(chuong, chu) {
    var a = tao("a", null, chu);
    a.href = "chuong-" + chuong + ".html";
    return a;
  }

  function dem(phan) {
    return CAU_HOI.filter(function (c) { return phan === 0 || phanCuaChuong(c.chuong) === phan; }).length;
  }

  function xoaKhu() {
    while (khu.firstChild) { khu.removeChild(khu.firstChild); }
  }

  // ----- Màn hình mở đầu -----
  function manHinhDau() {
    xoaKhu();
    khu.appendChild(tao("p", "gioi-thieu-tt", "Kiểm tra xem bạn nhớ được bao nhiêu sau khi đọc sách. Mỗi lượt có tối đa " + TOI_DA + " câu hỏi ngẫu nhiên. Trả lời xong mỗi câu, bạn sẽ thấy lời giải thích và chương để đọc lại."));

    var hang = tao("div", "pham-vi");
    hang.setAttribute("role", "group");
    hang.setAttribute("aria-label", "Chọn phạm vi câu hỏi");
    var soCau = tao("p", "so-cau");

    function capNhat() {
      Array.prototype.forEach.call(hang.children, function (nut) {
        var dang = Number(nut.getAttribute("data-phan")) === phamVi;
        nut.classList.toggle("dang-chon", dang);
        nut.setAttribute("aria-pressed", dang ? "true" : "false");
      });
      var n = dem(phamVi);
      soCau.textContent = "Phạm vi này có " + n + " câu, mỗi lượt chơi " + Math.min(TOI_DA, n) + " câu.";
    }

    [0, 1, 2, 3, 4].forEach(function (p) {
      var nut = tao("button", null, TEN_PHAN[p]);
      nut.type = "button";
      nut.setAttribute("data-phan", String(p));
      nut.addEventListener("click", function () { phamVi = p; capNhat(); });
      hang.appendChild(nut);
    });

    khu.appendChild(hang);
    khu.appendChild(soCau);

    var bat = tao("button", "nut-chinh", "Bắt đầu");
    bat.type = "button";
    bat.addEventListener("click", batDau);
    khu.appendChild(bat);
    capNhat();
  }

  // ----- Bắt đầu một lượt -----
  function batDau() {
    var pool = CAU_HOI.filter(function (c) { return phamVi === 0 || phanCuaChuong(c.chuong) === phamVi; });
    danhSach = xaoTron(pool).slice(0, Math.min(TOI_DA, pool.length)).map(function (c) {
      return {
        goc: c,
        luaChon: xaoTron(c.dapAn.map(function (chu, i) { return { chu: chu, dung: i === 0 }; }))
      };
    });
    viTri = 0;
    diem = 0;
    cauSai = [];
    hienCau();
  }

  // ----- Hiển thị từng câu -----
  function hienCau() {
    xoaKhu();
    var cau = danhSach[viTri];
    var tong = danhSach.length;

    var dau = tao("div", "dau-cau");
    dau.appendChild(tao("span", null, "Câu " + (viTri + 1) + " / " + tong));
    dau.appendChild(tao("span", null, "Đúng: " + diem));
    khu.appendChild(dau);

    var khung = tao("div", "thanh-tien-do");
    var vach = tao("div", "tien-do");
    vach.style.width = (viTri / tong * 100) + "%";
    khung.appendChild(vach);
    khu.appendChild(khung);

    var hoi = tao("h3", "cau-hoi", cau.goc.hoi);
    hoi.tabIndex = -1;
    khu.appendChild(hoi);

    var ds = tao("ul", "lua-chon");
    var giaiThich = tao("div", "giai-thich");
    giaiThich.setAttribute("aria-live", "polite");
    giaiThich.hidden = true;

    var cacNut = [];
    cau.luaChon.forEach(function (lc) {
      var li = tao("li");
      var nut = tao("button", null, lc.chu);
      nut.type = "button";
      nut.addEventListener("click", function () { traLoi(nut, lc, cau, cacNut, giaiThich); });
      cacNut.push({ nut: nut, lc: lc });
      li.appendChild(nut);
      ds.appendChild(li);
    });
    khu.appendChild(ds);
    khu.appendChild(giaiThich);
    hoi.focus();
  }

  function traLoi(nutChon, lcChon, cau, cacNut, giaiThich) {
    cacNut.forEach(function (x) {
      x.nut.disabled = true;
      if (x.lc.dung) { x.nut.classList.add("dung"); }
    });
    var dung = lcChon.dung;
    if (dung) {
      diem += 1;
    } else {
      nutChon.classList.add("sai");
      cauSai.push(cau);
    }

    giaiThich.hidden = false;
    giaiThich.appendChild(tao("strong", null, dung ? "Chính xác! " : "Chưa đúng. "));
    giaiThich.appendChild(document.createTextNode(cau.goc.giaiThich + " "));
    giaiThich.appendChild(lienKetChuong(cau.goc.chuong, "Đọc lại chương " + cau.goc.chuong));

    var cuoi = viTri === danhSach.length - 1;
    var tiep = tao("button", "nut-chinh", cuoi ? "Xem kết quả" : "Câu tiếp theo");
    tiep.type = "button";
    tiep.addEventListener("click", function () {
      if (cuoi) { ketQua(); } else { viTri += 1; hienCau(); }
    });
    khu.appendChild(tiep);
    tiep.focus();
  }

  // ----- Kết quả -----
  function ketQua() {
    xoaKhu();
    var tong = danhSach.length;
    var tiLe = diem / tong;
    var loi;
    if (tiLe >= 0.9) { loi = "Xuất sắc! Bạn nắm rất vững lịch sử."; }
    else if (tiLe >= 0.7) { loi = "Rất tốt! Chỉ còn vài chỗ cần ôn lại."; }
    else if (tiLe >= 0.4) { loi = "Khá ổn. Đọc lại các chương bên dưới sẽ giúp bạn nhớ tốt hơn."; }
    else { loi = "Đừng nản. Hãy đọc lại các chương bên dưới rồi thử lại nhé."; }

    var tieuDe = tao("h3", "cau-hoi", "Kết quả");
    tieuDe.tabIndex = -1;
    khu.appendChild(tieuDe);
    khu.appendChild(tao("p", "diem-so", diem + " / " + tong));
    khu.appendChild(tao("p", "gioi-thieu-tt", loi));

    if (cauSai.length > 0) {
      khu.appendChild(tao("h3", "cau-hoi", "Những câu cần ôn lại"));
      var ds = tao("ul", "cau-sai");
      cauSai.forEach(function (c) {
        var li = tao("li");
        li.appendChild(tao("p", "cau-sai-hoi", c.goc.hoi));
        li.appendChild(tao("p", "cau-sai-dap", "Đáp án đúng: " + c.goc.dapAn[0]));
        li.appendChild(lienKetChuong(c.goc.chuong, "Đọc lại chương " + c.goc.chuong));
        ds.appendChild(li);
      });
      khu.appendChild(ds);
    }

    var lai = tao("button", "nut-chinh", "Chơi lại");
    lai.type = "button";
    lai.addEventListener("click", manHinhDau);
    khu.appendChild(lai);
    tieuDe.focus();
  }

  manHinhDau();
})();
