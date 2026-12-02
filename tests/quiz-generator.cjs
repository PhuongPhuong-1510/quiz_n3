// Chạy: node tests/quiz-generator.cjs (không cần cài thư viện).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'form_luyen_ngu_phap_3_buoc_romaji.html'), 'utf8');
for (const [, script] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(script);
const ctx = vm.createContext({ window: {}, Intl, console, localStorage: { getItem: () => null } });
const run = (code) => vm.runInContext(code, ctx);
for (const [folder, list] of [['tu-vung', 'danh-sach-tu-vung.js'], ['cau-vi-du', 'danh-sach-cau-vi-du.js'], ['ngu-phap', 'danh-sach-ngu-phap.js']]) {
  const manifest = fs.readFileSync(path.join(root, 'data', folder, list), 'utf8');
  for (const [, file] of manifest.matchAll(/^\s*"([^"]+\.js)"/gm)) {
    run(fs.readFileSync(path.join(root, 'data', folder, file), 'utf8'));
  }
}
run('const REMEMBER_WORDS = []; const REMEMBER_SET = { words: [] }; const contentType = "quiz"; let quizMode = "kanji-kana";');
run(html.slice(html.indexOf('    const VOCAB_SETS = window.'), html.indexOf('    const BOOK_QUIZ_SETS =')));
run('let CONTENT_SETS = VOCAB_SETS;');
run(html.slice(html.indexOf('    let clozeCache ='), html.indexOf('    function isChoiceQuizMode()')));
for (const name of ['CLOZE_STOPWORDS', 'NEGATIVE_ADVERBS', 'DAKUTEN_MAP', 'YOON_EXPAND']) {
  const start = html.indexOf(`    const ${name} =`);
  const end = html.indexOf(name.endsWith('MAP') || name === 'YOON_EXPAND' ? '\n    };' : '\n    ]);', start);
  run(html.slice(start, end + (name.endsWith('MAP') || name === 'YOON_EXPAND' ? 7 : 8)));
}
run('const gramClozeCache = new WeakMap(); let cachedAllWordsRef = null, cachedAllWordsRemLen = -1, cachedAllWordsList = null;');
for (const name of [
  'removeDuplicateWords', 'normJapanese', 'stripAccents', 'kanjiKey', 'wordKey', 'shuffle',
  'meaningPartsAccented', 'hasSharedMeaning', 'normalizeWordTypeGroup', 'isCompatibleTypeGroup',
  'findWholeTokenRange', 'blankAtRange', 'extractOkurigana', 'generateKanaDistractors', 'countKanjiChars',
  'scoreKanjiDistractor', 'findClozeTarget', 'selectClozeTarget', 'buildVocabClozeChoices', 'cleanAdvTerm', 'isAdverbWord',
  'advShapeGroup', 'isNegativeSentence', 'getAllAdverbVocab', 'findAdvClozeTarget',
  'inferGrammarConnectionType', 'findGrammarClozeTarget', 'extractGrammarCore', 'grammarCoreCandidates',
  'hasDistinctKanjiForm', 'kanaScriptGroup', 'buildKanaOnlyQuizData', 'buildQuizData', 'getAllWords',
]) {
  const start = html.indexOf(`    function ${name}(`);
  assert.notEqual(start, -1, name);
  run(html.slice(start, html.indexOf('\n    }', start) + 6));
}
assert.equal(run('quizScope("Chương 3 - Bài 1 - Từ vựng")'), run('quizScope("chương 3 bài 1")'));
assert.equal(run('quizScope("chương 3 bài 1 trang 151")'), 'c3b1p151');
assert.equal(run('normalizeWordTypeGroup("(Aな)")'), 'Ana');
assert.equal(run('normalizeWordTypeGroup("(Aい)")'), 'Ai');
assert.equal(run('hasSharedMeaning({meaning:"HỒI - thu gom"}, {meaning:"thu gom"})'), true);
assert.equal(run('findWholeTokenRange("習慣を身につける。", "慣")'), null);
assert.equal(run('findWholeTokenRange("習慣を身につける。", "習慣").start'), 0);
assert.equal(run('pickQuizDistractors([{label:"a",score:100},{label:"b",score:90},{label:"c",score:80},{label:"d",score:1}], "z")[0].label'), 'a');
assert.equal(run('findClozeTarget(SENTENCE_SETS.find(s => quizScope(s.name) === "c3b1p151").words[0]).matchedText'), '未来');
assert.equal(run('grammarCoreCandidates("N + など／なんか／なんて（nêu ví dụ）").length'), 3);
assert.equal(run('quizInflections({kanji:"回す",kana:"まわす",type:"(V)"})[0].text'), '回して');
assert.equal(run('quizInflections({kanji:"続ける",kana:"つづける",type:"(V)"})[0].text'), '続けて');
assert.equal(run('quizInflections({kanji:"帰る",kana:"かえる",type:"(V)"}).length'), 0);
assert.equal(run('quizInflections({kanji:"行く",kana:"いく",type:"(V)"})[0].text'), '行って');
assert.equal(run('quizMatches("つまみを回して火をつける。").some(h => h.word.kanji === "回す" && h.matchedText === "回して")'), true);
run(`const verbHit = quizMatches("つまみを回して火をつける。").find(h => h.word.kanji === "回す" && h.matchedText === "回して");
  const verbChoices = buildVocabClozeChoices({kanji:"つまみを回して火をつける。"}, {...verbHit, targetWord:verbHit.word});`);
assert.equal(run('verbChoices.length'), 4);
assert.equal(run('verbChoices.find(c => c.isCorrect).kana'), 'まわして');
assert.equal(run('verbChoices.every(c => quizInflections(c.word).some(s => s.key === "te" && s.text === c.label))'), true);
run(`const alternativeReadings = getQuizLexicon().readings.get("生物") || new Set();
  getQuizLexicon().readings.set("生物", new Set([...alternativeReadings, "せいぶつ", "なまもの"]));`);
assert.equal(run('generateKanaDistractors("せいぶつ", "生物").includes("なまもの")'), false);

const reports = [];
for (const mode of ['kanji-kana', 'kana-kanji', 'vocab-cloze', 'adv-cloze', 'gram-cloze']) {
  run(`quizMode = ${JSON.stringify(mode)}; CONTENT_SETS = ${mode === 'gram-cloze' ? 'GRAMMAR_SETS' : /cloze/.test(mode) ? 'SENTENCE_SETS' : 'VOCAB_SETS'};`);
  const pool = run(/cloze/.test(mode) ? 'CONTENT_SETS.flatMap(s => s.words).filter(w => w.direction !== "recall")' : 'getQuizLexicon().words.filter(hasDistinctKanjiForm)');
  let generated = 0, contexts = 0;
  const start = performance.now();
  for (let i = 0; i < Math.min(100, pool.length); i++) {
    ctx.testItem = pool[Math.floor(i * pool.length / Math.min(100, pool.length))];
    const data = run('buildQuizData(testItem)');
    if (!data) continue;
    generated++;
    if (data.underline) contexts++;
    assert.equal(data.choices.length, 4, `${mode}: four choices`);
    assert.equal(data.choices.filter(c => c.isCorrect).length, 1, `${mode}: one marked answer`);
    assert.equal(new Set(data.choices.map(c => c.label.normalize('NFKC'))).size, 4, `${mode}: unique choices`);
    assert.ok(data.choices.every(c => c.label && !/[／/]/.test(c.label)), `${mode}: no combined alternatives`);
    if (mode === 'kanji-kana') {
      assert.ok(data.choices.every(c => /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(c.label)), 'Readings contain only kana');
      for (const choice of data.choices.filter(c => !c.isCorrect)) {
        ctx.testLabel = choice.label;
        assert.equal(run('getQuizLexicon().readings.get(normJapanese(testItem.kanji)).has(normJapanese(testLabel))'), false);
      }
    }
    if (mode === 'vocab-cloze' || mode === 'adv-cloze') {
      assert.ok(data.prompt.includes('（   ）'));
      assert.equal(data.choices.find(c => c.isCorrect).label, run(mode === 'vocab-cloze' ? 'findClozeTarget(testItem).matchedText' : 'findAdvClozeTarget(testItem).matchedText'));
    }
  }
  reports.push({ mode, sampled: Math.min(100, pool.length), generated, contexts, ms: Math.round(performance.now() - start) });
}
console.table(reports);
assert.ok(reports.every(r => r.generated > 0));
if (process.argv.includes('--examples')) {
  for (const mode of ['kanji-kana', 'kana-kanji', 'vocab-cloze', 'adv-cloze', 'gram-cloze']) {
    run(`quizMode = ${JSON.stringify(mode)};`);
    const pool = run(mode === 'gram-cloze' ? 'GRAMMAR_SETS.flatMap(s => s.words).filter(w => w.direction !== "recall")' : /cloze/.test(mode) ? 'SENTENCE_SETS.flatMap(s => s.words)' : 'getQuizLexicon().words.filter(hasDistinctKanjiForm)');
    for (const item of pool) {
      ctx.testItem = item;
      const data = run('buildQuizData(testItem)');
      if (!data) continue;
      console.log(mode, JSON.stringify({ prompt: data.prompt, choices: data.choices.map(c => c.label), target: data.targetWord?.kanji }));
      break;
    }
  }
}
// Không có câu ví dụ thì không đưa từ đồng âm khác vào làm đáp án sai.
run('quizMode = "kana-kanji"; getQuizLexicon().contexts = new WeakMap();');
ctx.testItem = { kanji: '習慣', kana: 'しゅうかん', type: '(N)', meaning: 'thói quen' };
run('getQuizLexicon().contexts.set(testItem, null);');
const noContext = run('buildQuizData(testItem)');
if (noContext) assert.ok(noContext.choices.filter(c => !c.isCorrect).every(c => c.label !== '週間'));
console.log('PASS: syntax, scope, target selection, ranking, alternatives and real-data questions.');
