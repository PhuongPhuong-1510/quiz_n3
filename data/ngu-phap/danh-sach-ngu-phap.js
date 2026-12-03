/* Chỉ thêm tên file ngữ pháp vào danh sách này. */
const GRAMMAR_DATA_FILES = [
  "chuong-1-bai-1.js",
  "chuong-1-bai-2.js",
  "chuong-1-bai-3.js",
  "chuong-2-bai-1.js",
  "chuong-2-bai-2.js",
  "chuong-2-bai-3.js",
  "chuong-3-bai-1.js",
  "chuong-3-bai-2.js",
  "chuong-3-bai-3.js",
  "chuong-4-bai-1.js",
  "chuong-4-bai-2.js",
  "chuong-4-bai-3.js",
  "chuong-5-bai-1.js",
  "chuong-5-bai-2.js",
  "chuong-5-bai-3.js",
  "chuong-6-bai-1.js",
  "chuong-6-bai-2.js",
  "chuong-6-bai-3.js",
  "chuong-7-bai-1.js",
  "chuong-7-bai-2.js",
  "chuong-7-bai-3.js",
  "chuong-8-bai-1.js",
  "chuong-8-bai-2.js",
  "chuong-8-bai-3.js",
  "chuong-9-bai-1.js",
  "chuong-9-bai-2.js",

  "mondai-4-nghe-hieu.js",
  "gungun-n3-grammar-groups.js",
  "gungun-n3-practice.js",
  "grammar-example-slots.js",
  "grammar-example-practice.js",
];

GRAMMAR_DATA_FILES.forEach((fileName) => {
  document.write('<script src="./data/ngu-phap/' + fileName + '"><\/script>');
});
