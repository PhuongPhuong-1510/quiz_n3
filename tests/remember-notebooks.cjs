// Cần jsdom 31: npm install --no-save jsdom@31
// Chạy: node tests/remember-notebooks.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { JSDOM, requestInterceptor, VirtualConsole } = require('jsdom');
const root = path.resolve(__dirname, '..');
// STUDY_BUNDLE_ROOT trỏ đến thư mục output của build-data.js để thử đúng bản deploy.
const bundleRoot = process.env.STUDY_BUNDLE_ROOT;
const filename = 'form_luyen_ngu_phap_3_buoc_romaji.html';
const html = fs.readFileSync(path.join(root, filename), 'utf8');
const WORDS_KEY = 'japaneseQuizRememberWords_scoped_v2';
const OLD_WORDS_KEY = 'japanesePersonalRememberWords_v1';
const OLD_STARS_KEY = 'vocabImportantWords_v1';
const sampleWord = { kanji: '約束', kana: 'やくそく', romaji: 'yakusoku', meaning: 'lời hứa' };

const localFiles = requestInterceptor(request => {
    const parsed = new URL(request.url);
    if (parsed.hostname !== 'kanji.test') return new Response('');
    const isBuiltAsset = bundleRoot && (parsed.pathname === '/data/study-bundles.js' || parsed.pathname.startsWith('/data/bundles/'));
    const assetRoot = isBuiltAsset ? path.resolve(bundleRoot) : root;
    const file = path.resolve(assetRoot, '.' + decodeURIComponent(parsed.pathname));
    assert.ok(file.startsWith(assetRoot + path.sep));
    return new Response(fs.readFileSync(file), { headers:{'Content-Type':'application/javascript; charset=utf-8'} });
});

async function open(part = 'tuvung', seed = {}) {
  const errors = [];
  const logs = new VirtualConsole();
  logs.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(html, {
    url: `http://kanji.test/${filename}?phan=${part}`,
    runScripts: 'dangerously', resources: {interceptors:[localFiles]}, virtualConsole: logs,
    pretendToBeVisual: true,
    beforeParse(w) {
      Object.entries(seed).forEach(([key, value]) => w.localStorage.setItem(key, value));
      w.fetch = async () => { throw new Error('Offline dictionary fixture'); };
      w.alert = message => { throw new Error('Unexpected alert: ' + message); };
      w.confirm = () => true;
      w.HTMLElement.prototype.scrollIntoView = () => {};
      // jsdom chưa triển khai dialog; mô phỏng để kiểm tra luồng mở thiết lập / thi thử.
      if (w.HTMLDialogElement && !w.HTMLDialogElement.prototype.showModal) {
        w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open',''); };
        w.HTMLDialogElement.prototype.close = function () {
          this.removeAttribute('open'); this.dispatchEvent(new w.Event('close'));
        };
      }
    },
  });
  await new Promise(resolve => dom.window.addEventListener('load', resolve, { once: true }));
  assert.deepEqual(errors.map(e => e.message), [], 'page starts without runtime errors');
  const w = dom.window;
  return {
    w, dom, errors,
    run: code => w.eval(code),
    el: id => w.document.getElementById(id),
    click: id => w.document.getElementById(id).click(),
    storage: () => Object.fromEntries(Object.keys(w.localStorage).map(key => [key, w.localStorage.getItem(key)])),
  };
}

function chooseLesson(app, index) {
  app.click('dayPickerToggle');
  app.click('btnDeselectAllDays');
  app.w.document.querySelector(`#dayChecklist input[value="${index}"]`).click();
  app.click('btnApplyDays');
  assert.equal(app.run('selectedDays.size'), 1);
}

function saveWord(app, word = sampleWord) {
  if (app.el('lookupOverlay').hidden) app.click('btnLookupWord');
  for (const [id, value] of Object.entries({ lookupWord:word.kanji, lookupKana:word.kana,
    lookupRomaji:word.romaji, lookupMeaning:word.meaning })) app.el(id).value = value;
  app.click('lookupSave');
  assert.equal(app.el('lookupStatus').dataset.kind, 'ok');
}

function changeSelect(app, id, value) {
  app.el(id).value = value;
  app.el(id).dispatchEvent(new app.w.Event('change', { bubbles:true }));
}

async function main() {
  let app = await open();
  assert.notEqual(app.w.getComputedStyle(app.el('btnLookupWord')).display, 'none');
  chooseLesson(app, 0);
  const firstWord = app.run('CONTENT_SETS[0].words[0]');
  const firstLesson = app.run('CONTENT_SETS[0].name');
  const secondLesson = app.run('CONTENT_SETS[1].name');
  app.click('btnImportantStar');
  assert.equal(app.el('importantCountBadge').textContent, '1');
  saveWord(app);
  app.click('btnLookupClose');
  assert.equal(app.el('rememberCountBadge').textContent, '1');
  chooseLesson(app, 1);
  assert.equal(app.el('importantCountBadge').textContent, '0', 'stars do not leak between lessons');
  assert.equal(app.el('rememberCountBadge').textContent, '0', 'saved words do not leak between lessons');
  saveWord(app);
  saveWord(app);
  assert.equal(app.run('REMEMBER_WORDS.length'), 2, 'same word can be saved separately, no duplicate inside a lesson');
  assert.equal(app.el('rememberCountBadge').textContent, '1');
  app.click('lookupTabSaved');
  assert.equal(app.el('lookupSavedList').children.length, 1);
  assert.ok(app.el('lookupSavedList').textContent.includes(secondLesson));
  app.el('lookupSavedList').querySelectorAll('button')[1].click();
  app.el('lookupMeaning').value = 'lời hứa đã sửa';
  app.click('lookupSave');
  assert.equal(app.run('REMEMBER_WORDS.length'), 2, 'editing replaces a word without removing another lesson');
  assert.equal(app.run('scopedRememberWords()[0].meaning'), 'lời hứa đã sửa');
  app.click('btnLookupClose');
  chooseLesson(app, 0);
  assert.equal(app.run('scopedRememberWords()[0].meaning'), sampleWord.meaning);
  app.click('modeSaved');
  app.click('lookupPractice');
  assert.equal(app.el('statTotal').textContent, '1', 'saved practice uses only selected lesson');
  assert.equal(app.run('order[0].notebookLesson'), firstLesson);
  const snapshot = app.storage();
  app.dom.window.close();

  app = await open('tuvung', snapshot);
  app.click('dayPickerToggle');
  app.click('btnDeselectAllDays');
  for (const index of [0, 1]) app.w.document.querySelector(`#dayChecklist input[value="${index}"]`).click();
  app.click('btnApplyDays');
  assert.equal(app.el('rememberCountBadge').textContent, '2');
  app.click('modeSaved');
  assert.equal(app.el('lookupSavedList').querySelectorAll('.lookup-saved-row').length, 2);
  changeSelect(app, 'lookupLessonFilter', secondLesson);
  assert.equal(app.el('lookupSavedList').querySelectorAll('.lookup-saved-row').length, 1);
  const deletion = [...app.el('lookupSavedList').querySelectorAll('button')].find(b => b.textContent === 'Xóa');
  deletion.click();
  assert.equal(app.run('REMEMBER_WORDS.length'), 1);
  assert.equal(app.run('scopedRememberWords().length'), 1);
  assert.equal(app.run('REMEMBER_WORDS[0].notebookLesson'), firstLesson, 'deleting a row only affects its lesson');
  changeSelect(app, 'lookupLegacyLesson', secondLesson);
  const importedFile = { size:100, text:async () => JSON.stringify([sampleWord, sampleWord]) };
  Object.defineProperty(app.el('lookupImportFile'), 'files', {value:[importedFile],configurable:true});
  app.el('lookupImportFile').dispatchEvent(new app.w.Event('change'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.run('REMEMBER_WORDS.length'), 2, 'JSON import targets one lesson and deduplicates');
  app.click('btnLookupClose');
  app.click('btnLookupWord');
  app.run(`window.originalStorageSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key,value) {
      if(key === '${WORDS_KEY}') throw new Error('Quota fixture');
      return window.originalStorageSet.call(this,key,value);
    };`);
  app.el('lookupWord').value = '試験'; app.el('lookupKana').value = 'しけん';
  app.el('lookupRomaji').value = 'shiken'; app.el('lookupMeaning').value = 'kỳ thi';
  app.click('lookupSave');
  assert.equal(app.el('lookupStatus').dataset.kind, 'error');
  assert.equal(app.run('REMEMBER_WORDS.length'), 2, 'failed saves roll back in-memory changes');
  app.run('Storage.prototype.setItem = window.originalStorageSet;');
  const otherTabWord = {...sampleWord, notebookScope:'sentence',notebookLesson:'other tab'};
  app.w.localStorage.setItem(WORDS_KEY, JSON.stringify([...JSON.parse(app.w.localStorage.getItem(WORDS_KEY)), otherTabWord]));
  app.click('lookupSave');
  assert.equal(app.run('REMEMBER_WORDS.length'), 4, 'saving preserves a different notebook written by another tab');
  app.dom.window.close();

  app = await open('tuvung', snapshot);
  assert.equal(app.el('rememberCountBadge').textContent, '1');
  assert.equal(app.el('importantCountBadge').textContent, '1', 'scoped stars survive reload');
  app.click('btnLookupWord');
  app.el('lookupQuery').value = '平均';
  await app.run('doLookupSearch()');
  assert.ok(app.el('lookupResults').textContent.includes('Hiragana: へいきん'));
  assert.ok(app.el('lookupLocationsList').textContent.includes('Hiragana: へいきん'));
  app.el('lookupQuery').value = '均';
  await app.run('doLookupSearch()');
  assert.ok(app.el('lookupResults').textContent.includes('へいきん'), 'similar Kanji results show readings');
  assert.equal(app.el('lookupLocationsList').querySelectorAll('.lookup-loc-reading').length,
    app.el('lookupLocationsList').querySelectorAll('.lookup-loc-row').length);
  app.dom.window.close();

  for (const part of ['cau', 'nguphap']) {
    app = await open(part, snapshot);
    assert.equal(app.el('rememberCountBadge').textContent, '0', `${part} has its own notebook`);
    app.click('btnImportantStar');
    assert.equal(app.el('importantCountBadge').textContent, '1');
    saveWord(app);
    app.click('btnLookupClose');
    app.click('modeSaved');
    assert.equal(app.el('lookupOverlay').hidden, false, 'word notebook is accessible in sentence/grammar sections');
    assert.equal(app.el('lookupSavedList').children.length, 1);
    app.click('btnLookupClose');
    chooseLesson(app, 1);
    assert.equal(app.el('importantCountBadge').textContent, '0');
    assert.equal(app.el('rememberCountBadge').textContent, '0');
    app.dom.window.close();
  }

  app = await open('tracnghiem', { ...snapshot, japaneseQuizActiveQuizMode_v1:'vocab-vi' });
  chooseLesson(app, 0);
  app.click('btnImportantStar');
  saveWord(app);
  app.click('btnLookupClose');
  app.w.document.querySelector('[data-quiz-mode="vi-vocab"]').click();
  assert.equal(app.el('importantCountBadge').textContent, '0', 'quiz modes have separate stars');
  assert.equal(app.el('rememberCountBadge').textContent, '0', 'quiz modes have separate word notebooks');
  app.w.document.querySelector('[data-quiz-mode="vocab-vi"]').click();
  assert.equal(app.el('importantCountBadge').textContent, '1');
  assert.equal(app.el('rememberCountBadge').textContent, '1');
  for (const mode of ['vocab-cloze', 'adv-cloze', 'gram-pattern-vi', 'book-quiz']) {
    app.w.document.querySelector(`[data-quiz-mode="${mode}"]`).click();
    assert.equal(app.el('importantCountBadge').textContent, '0');
    assert.equal(app.el('rememberCountBadge').textContent, '0');
    saveWord(app);
    assert.equal(app.el('rememberCountBadge').textContent, '1');
    app.click('btnLookupClose');
    assert.deepEqual(app.errors.map(e => e.message), [], `no runtime errors in ${mode}`);
  }
  app.dom.window.close();

  app = await open('tuvung', {
    [OLD_WORDS_KEY]:JSON.stringify([sampleWord]),
    [OLD_STARS_KEY]:JSON.stringify([`${firstWord.kanji}\u0000${firstWord.kana}`]),
  });
  chooseLesson(app, 0);
  assert.equal(app.el('rememberCountBadge').textContent, '0', 'legacy words are not silently assigned');
  app.click('modeSaved');
  changeSelect(app, 'lookupLessonFilter', 'legacy');
  assert.equal(app.el('lookupSavedList').children.length, 1, 'legacy words remain accessible');
  const transfer = [...app.el('lookupSavedList').querySelectorAll('button')].find(b => b.textContent === 'Gán vào bài');
  transfer.click();
  assert.equal(app.el('rememberCountBadge').textContent, '1');
  app.click('lookupImportLegacyStars');
  assert.equal(app.el('importantCountBadge').textContent, '1');
  assert.equal(app.el('lookupImportLegacyStars').hidden, true);
  const migrated = app.storage();
  assert.equal(JSON.parse(migrated[WORDS_KEY]).length, 1);
  assert.equal(JSON.parse(migrated[OLD_WORDS_KEY]).length, 1, 'legacy backup stays intact');
  app.dom.window.close();
  app = await open('tuvung', migrated);
  assert.equal(app.run('REMEMBER_WORDS.length'), 1, 'legacy data is not duplicated on reload');
  chooseLesson(app, 1);
  assert.equal(app.el('rememberCountBadge').textContent, '0');
  assert.equal(app.el('importantCountBadge').textContent, '0');
  app.dom.window.close();
  console.log('PASS: lesson/section/quiz isolation, persistence, editing, deletion, import, duplicates, legacy transfer, quota rollback, concurrent writes, practice and Hiragana.');
}
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { open, chooseLesson, saveWord, changeSelect };
