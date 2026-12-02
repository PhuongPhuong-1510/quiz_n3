// Chạy: node tests/data-loading.cjs (không cần thư viện ngoài).
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const {buildStudyData, groupSources, GROUPS} = require('../build-data.js');
const root = path.resolve(__dirname, '..');
const output = fs.mkdtempSync(path.join(os.tmpdir(), 'n3-bundles-'));
const result = buildStudyData(root, output);

function execute(sources) {
  const context = vm.createContext({window:{}});
  for (const source of sources) vm.runInContext(source, context, {timeout:5000});
  return JSON.stringify(context.window);
}

for (const [name, folder, list] of GROUPS) {
  const urls = groupSources(root, folder, list);
  const source = urls.map(url => fs.readFileSync(path.resolve(root, url), 'utf8'));
  const bundleUrl = result.manifest[`./data/${folder}/${list}`];
  const bundle = fs.readFileSync(path.resolve(output, bundleUrl), 'utf8');
  assert.equal(execute([bundle]), execute(source), `${name}: all sets, questions and their order remain identical`);
}
assert.deepEqual(buildStudyData(root, output), result, 'unchanged data generates identical names');

const loader = fs.readFileSync(path.join(root, 'data/danh-sach-data.js'), 'utf8');
for (const [part, count] of [['tuvung',1],['cau',2],['nguphap',2],['tracnghiem',4],['tailieu',1]]) {
  for (const bundled of [false, true]) {
    const written = [];
    vm.runInNewContext(loader, {
      URLSearchParams, location:{search:`?phan=${part}`},
      window:{STUDY_DATA_BUNDLES:bundled ? result.manifest : null},
      document:{write:html => written.push(html)},
    });
    const markup = written.join('');
    const scripts = [...markup.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
    const preloads = [...markup.matchAll(/<link rel="preload" as="script" href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(scripts.length, count, `${part}: expected number of section scripts`);
    assert.deepEqual(preloads, scripts, 'all data URLs can start loading before their scripts execute');
    for (const url of scripts) assert.equal(url.includes('/bundles/'), bundled);
  }
}

const cacheBuild = spawnSync(process.execPath, [path.join(root, 'gen-cache.js')], {cwd:output,encoding:'utf8'});
assert.equal(cacheBuild.status, 0, cacheBuild.stderr);
const offline = {self:{}};
vm.runInNewContext(fs.readFileSync(path.join(output,'offline-files.js'),'utf8'),offline);
for (const url of Object.values(result.manifest)) assert.ok(offline.self.OFFLINE_FILES.includes(url));
const oldVersion = offline.self.OFFLINE_VERSION;
fs.appendFileSync(path.join(output,'data/study-bundles.js'), '\n// new deployment\n');
assert.equal(spawnSync(process.execPath,[path.join(root,'gen-cache.js')],{cwd:output}).status,0);
vm.runInNewContext(fs.readFileSync(path.join(output,'offline-files.js'),'utf8'),offline);
assert.notEqual(offline.self.OFFLINE_VERSION,oldVersion,'service worker updates when the manifest changes');

const fixture = fs.mkdtempSync(path.join(os.tmpdir(),'n3-bundle-source-'));
for (const [name, folder, list] of GROUPS) {
  const dir=path.join(fixture,'data',folder);fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,list),`document.write('<script src="./data/${folder}/example.js"><\\/script>');`);
  fs.writeFileSync(path.join(dir,'example.js'),`window.${name.replace('-','_')} = 1;`);
}
const first=buildStudyData(fixture);
fs.appendFileSync(path.join(fixture,'data/tu-vung/example.js'),'\nwindow.vocab = 2;');
const changed=buildStudyData(fixture);
const vocabKey='./data/tu-vung/danh-sach-tu-vung.js';
assert.notEqual(first.manifest[vocabKey],changed.manifest[vocabKey],'content changes invalidate only the changed bundle');
for (const key of Object.keys(first.manifest).filter(key=>key!==vocabKey)) assert.equal(first.manifest[key],changed.manifest[key]);
assert.equal(fs.existsSync(path.resolve(fixture,first.manifest[vocabKey])),false,'obsolete generated files are removed');
assert.ok(fs.existsSync(path.join(fixture,'data/tu-vung/example.js')),'source data is preserved');

const config=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));
assert.ok(config.buildCommand.indexOf('build-data.js') < config.buildCommand.indexOf('gen-cache.js'));
const headerFor=source=>config.headers.find(h=>h.source===source).headers.find(h=>h.key==='Cache-Control').value;
assert.ok(headerFor('/data/bundles/:path*').includes('immutable'));
assert.ok(headerFor('/data/study-bundles.js').includes('must-revalidate'));
const html=fs.readFileSync(path.join(root,'form_luyen_ngu_phap_3_buoc_romaji.html'),'utf8');
assert.ok(!html.includes('Danh sách cần nhớ chỉ gồm phạm vi này'));
assert.ok(!html.includes('id="memoryScopeHint"'));
console.table(result.reports);
console.log('PASS: bundle parity/order, local fallback, section selection, parallel hints, content hashes, offline version, cache policy and hidden scope description.');
console.log('BUNDLE_TEST_OUTPUT='+output);
