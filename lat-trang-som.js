// Chạy sớm trong <head>: nếu vừa bấm một liên kết điều hướng thì trang mới sẽ "lật vào".
(function () {
  try {
    var luu = sessionStorage.getItem("sach-lat");
    if (!luu) { return; }
    sessionStorage.removeItem("sach-lat");
    var phan = luu.split("|");
    var cu = Date.now() - Number(phan[1] || 0) > 4000;
    if (cu || (phan[0] !== "tien" && phan[0] !== "lui")) { return; }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    document.documentElement.classList.add("lat-vao", phan[0] === "lui" ? "lat-vao-lui" : "lat-vao-tien");
  } catch (loi) {
    // Không có sessionStorage thì bỏ qua hiệu ứng
  }
})();
