// Cần jsdom 31. Chạy: node tests/gungun-grammar.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {open,chooseLesson} = require('./remember-notebooks.cjs');
const root=path.resolve(__dirname,'..');
const ctx=vm.createContext({window:{}});
for (const name of ['gungun-n3-grammar-groups.js','gungun-n3-practice.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,'data/ngu-phap',name),'utf8'),ctx);
}
const data=ctx.window.GUNGUN_N3_GRAMMAR;
const practice=ctx.window.GUNGUN_N3_PRACTICE;
const modes=['gungun-pattern-vi','gungun-vi-pattern','gungun-pattern-connection'];
assert.equal(data.grammar.length,157);
assert.equal(new Set(data.grammar.map(g=>g.id)).size,157);
assert.equal(data.structureGroups.length,38);
assert.equal(data.meaningGroups.length,38);
assert.equal(practice.sets.filter(set=>set.pickerGroup.endsWith('Theo bài')).length,26);
assert.equal(practice.sets.filter(set=>set.pickerGroup.endsWith('Theo nghĩa')).length,38);
assert.equal(practice.sets.filter(set=>set.pickerGroup.endsWith('Theo cấu trúc')).length,39);
for (const group of [...data.structureGroups,...data.meaningGroups]) {
  assert.equal(group.count,group.grammarIds.length);
  assert.ok(group.grammarIds.every(id=>data.grammar.some(g=>g.id===id)));
}
const byId=new Map(data.grammar.map(g=>[g.id,g]));
let generated=0;
for (const entry of data.grammar) {
  for (const mode of modes) {
    const field=mode==='gungun-pattern-vi'?'meaning':mode==='gungun-vi-pattern'?'pattern':'connection';
    for (let repeat=0;repeat<3;repeat++) {
      const question=practice.buildQuestion(entry,mode);
      assert.ok(question,`${entry.id}: ${mode} has a question`);
      assert.equal(question.choices.length,4);
      assert.equal(question.choices.filter(c=>c.isCorrect).length,1);
      const normalize=field==='pattern'?practice.patternKey:practice.textKey;
      assert.equal(new Set(question.choices.map(c=>normalize(c.label))).size,4);
      assert.equal(question.choices.find(c=>c.isCorrect).label,entry[field]);
      for (const option of question.choices) assert.equal(option.label,byId.get(option.grammarId)[field]);
      if (field==='pattern') {
        for (let i=0;i<4;i++) for(let j=i+1;j<4;j++) {
          const left=practice.patternAliases(byId.get(question.choices[i].grammarId));
          const right=practice.patternAliases(byId.get(question.choices[j].grammarId));
          assert.ok(left.every(alias=>!right.includes(alias)),'numbered meanings and overlapping aliases are not separate answers');
        }
      }
      generated++;
    }
  }
}

function setBatch(app,n) {
  app.el('batchSize').value=n;
  app.el('batchSize').dispatchEvent(new app.w.Event('change'));
}
function finish(app,wrongFirst=false) {
  let attempts=0;
  while(!app.run('sessionComplete')) {
    assert.ok(attempts<50);
    const entry=app.run('order[idx].groupedGrammar');
    app.el('quizChoices').querySelector(`[data-correct="${!wrongFirst || attempts>0}"]`).click();
    assert.equal(app.el('ansWord').textContent,entry.pattern);
    assert.equal(app.el('ansKana').textContent,entry.meaning);
    assert.equal(app.el('ansRomaji').textContent,entry.connection);
    assert.ok(app.el('ansMeaning').textContent.includes(`Chương ${entry.chapter} - Bài ${entry.lesson}`));
    app.click('btnNext');attempts++;
  }
  return attempts;
}
function ids(app,expression='order') {
  return Array.from(app.run(`${expression}.map(item=>item.groupedGrammarId)`));
}

async function main() {
  let app=await open('tracnghiem',{japaneseQuizActiveQuizMode_v1:modes[0]});
  try {
    assert.equal(app.run('getAllWords().length'),157);
    assert.equal(app.run('CONTENT_SETS.length'),103);
    assert.equal(app.run('currentUnitLabel()'),'mẫu');
    app.click('dayPickerToggle');
    assert.equal(app.el('dayChecklist').querySelectorAll('.day-group').length,3);
    app.click('btnSelectAllDays');app.click('btnApplyDays');
    assert.equal(app.run('getDailyWords().length'),157,'selecting overlapping groups does not duplicate entries');
    setBatch(app,20);
    const original=ids(app);
    app.click('btnImportantStar');
    const queued=app.w.localStorage.getItem(app.run('BATCH_QUEUE_STORE_KEY'));
    assert.equal(finish(app,true),21);
    app.click('btnReplayBatch');
    assert.deepEqual(ids(app),original);
    assert.equal(app.w.localStorage.getItem(app.run('BATCH_QUEUE_STORE_KEY')),queued);
    finish(app);
    app.click('btnRestart');
    assert.ok(ids(app).every(id=>!original.includes(id)));
    for (const mode of modes.slice(1)) {
      app.w.document.querySelector(`[data-quiz-mode="${mode}"]`).click();
      assert.equal(app.el('importantCountBadge').textContent,'0','memory is separate for each question mode');
      setBatch(app,3);finish(app);
    }
    const meaningIndex=app.run('CONTENT_SETS.findIndex(set=>set.shortName.startsWith("M01 ·"))');
    const structureIndex=app.run('CONTENT_SETS.findIndex(set=>set.shortName.startsWith("S01 ·"))');
    app.click('dayPickerToggle');app.click('btnDeselectAllDays');
    for(const index of [meaningIndex,structureIndex])app.w.document.querySelector(`#dayChecklist input[value="${index}"]`).click();
    app.click('btnApplyDays');
    const expected=app.run(`new Set([...CONTENT_SETS[${meaningIndex}].words,...CONTENT_SETS[${structureIndex}].words].map(w=>w.groupedGrammarId)).size`);
    assert.equal(app.run('getDailyWords().length'),expected);
    chooseLesson(app,meaningIndex);
    assert.deepEqual(ids(app).sort(),Array.from(data.meaningGroups[0].grammarIds).sort());
    finish(app);
    const saved=app.storage();app.dom.window.close();
    app=await open('tracnghiem',saved);
    assert.equal(app.run('quizMode'),modes[2]);
    assert.ok(app.el('btnReplayBatch'));
    app.click('btnReplayBatch');
    assert.deepEqual(ids(app).sort(),Array.from(data.meaningGroups[0].grammarIds).sort());
    app.click('btnStartExam');
    const total=app.run('examState.questions.length');
    for (let i=0;i<total;i++) {
      const correct=app.run('examState.questions[examState.currentIdx].data.choices.findIndex(c=>c.isCorrect)');
      app.el('examArea').querySelectorAll('.quiz-choice')[correct].click();
      app.el('examArea').querySelector('.card > .actions button:last-child').click();
    }
    assert.equal(app.run('examState.score'),total);
    assert.ok(app.el('examArea').querySelector('.exam-review-exp').textContent.includes('Cách nối:'));
    app.w.document.querySelector('[data-quiz-mode="gram-pattern-vi"]').click();
    assert.ok(app.run('CONTENT_SETS === GRAMMAR_SETS'));
    assert.ok(app.run('getAllWords().every(item=>!item.groupedGrammar)'));
    assert.deepEqual(app.errors.map(error=>error.message),[]);
  } finally {app.dom.window.close();}
  console.log(`PASS: 157 entries, ${generated} generated questions, aliases, 103 lesson/group selections, 4 choices, explanations, scope isolation, replay, next batch, reload, exam and original grammar modes.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
