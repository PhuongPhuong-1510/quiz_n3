/*
  DANH SÁCH TỔNG
  Tự động chỉ nạp đúng phần dữ liệu cần thiết theo tham số ?phan= để giảm tải trên điện thoại.
*/
(function () {
  const phan = new URLSearchParams(location.search).get("phan");

  const VOCAB = "./data/tu-vung/danh-sach-tu-vung.js";
  const SENTENCE = "./data/cau-vi-du/danh-sach-cau-vi-du.js";
  const GRAMMAR = "./data/ngu-phap/danh-sach-ngu-phap.js";
  const BOOK_QUIZ = "./data/de-jlpt/danh-sach-de-jlpt.js";

  let sectionLists;
  if (!phan || phan === "tuvung") {
    sectionLists = [VOCAB];
  } else if (phan === "cau") {
    // Cần thêm VOCAB cho tính năng tra từ và sửa từ sai trong câu
    sectionLists = [VOCAB, SENTENCE];
  } else if (phan === "nguphap") {
    sectionLists = [VOCAB, GRAMMAR];
  } else if (phan === "tracnghiem") {
    // Chỉ tải bộ đề Point & Practice khi người dùng mở tab trắc nghiệm.
    sectionLists = [VOCAB, SENTENCE, GRAMMAR, BOOK_QUIZ];
  } else {
    sectionLists = [VOCAB];
  }

  const bundles = window.STUDY_DATA_BUNDLES || {};
  const scripts = sectionLists.map(listFile => bundles[listFile] || listFile);
  // Khai báo trước tất cả URL để trình duyệt tải song song; thứ tự thực thi vẫn giữ nguyên.
  scripts.forEach(src => {
    document.write('<link rel="preload" as="script" href="' + src + '">');
  });
  document.write(scripts.map(src => '<script src="' + src + '"><\/script>').join(''));
})();
