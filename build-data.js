const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const GROUPS = [
  ['vocab', 'tu-vung', 'danh-sach-tu-vung.js'],
  ['sentence', 'cau-vi-du', 'danh-sach-cau-vi-du.js'],
  ['grammar', 'ngu-phap', 'danh-sach-ngu-phap.js'],
  ['book-quiz', 'de-jlpt', 'danh-sach-de-jlpt.js'],
];

function groupSources(sourceRoot, folder, list) {
  const urls = [];
  vm.runInNewContext(fs.readFileSync(path.join(sourceRoot, 'data', folder, list), 'utf8'), {
    document: { write(markup) {
      const match = markup.match(/<script\s+src="([^"]+)"/);
      if (!match) throw new Error(`Thẻ dữ liệu không hợp lệ trong ${list}`);
      urls.push(match[1]);
    } },
  }, { filename:list, timeout:5000 });
  return urls;
}

function buildStudyData(sourceRoot = __dirname, outputRoot = sourceRoot) {
  sourceRoot = path.resolve(sourceRoot);
  outputRoot = path.resolve(outputRoot);
  const outputDir = path.join(outputRoot, 'data', 'bundles');
  fs.mkdirSync(outputDir, {recursive:true});
  const manifest = {};
  const reports = [];
  const generated = new Set();
  for (const [name, folder, list] of GROUPS) {
    const urls = groupSources(sourceRoot, folder, list);
    const contents = urls.map(url => {
      const file = path.resolve(sourceRoot, url);
      if (!file.startsWith(sourceRoot + path.sep)) throw new Error(`Đường dẫn dữ liệu không hợp lệ: ${url}`);
      return `\n;\n// ${url}\n${fs.readFileSync(file, 'utf8')}\n`;
    }).join('');
    new vm.Script(contents, {filename:name});
    const hash = crypto.createHash('sha256').update(contents).digest('hex').slice(0,12);
    const filename = `${name}.${hash}.js`;
    fs.writeFileSync(path.join(outputDir, filename), contents, 'utf8');
    generated.add(filename);
    manifest[`./data/${folder}/${list}`] = `./data/bundles/${filename}`;
    reports.push({group:name, filesBefore:urls.length + 1, filesAfter:1, bytes:Buffer.byteLength(contents)});
  }
  // Chỉ dọn các gói do chính script này tạo; không xóa dữ liệu nguồn.
  for (const filename of fs.readdirSync(outputDir)) {
    if (/^(vocab|sentence|grammar|book-quiz)\.[a-f0-9]{12}\.js$/.test(filename) && !generated.has(filename)) {
      fs.unlinkSync(path.join(outputDir, filename));
    }
  }
  fs.writeFileSync(path.join(outputRoot, 'data', 'study-bundles.js'),
    '// Tự tạo bởi build-data.js; tên gói đổi khi nội dung thay đổi.\nwindow.STUDY_DATA_BUNDLES = ' + JSON.stringify(manifest, null, 2) + ';\n', 'utf8');
  return {manifest, reports};
}

if (require.main === module) console.table(buildStudyData().reports);
module.exports = {buildStudyData, groupSources, GROUPS};
