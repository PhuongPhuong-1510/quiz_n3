// Cần jsdom 31 cho kiểm tra giao diện; dữ liệu sinh câu không gọi mạng.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {groupSources}=require('../build-data.js');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{}});
for(const url of groupSources(root,'ngu-phap','danh-sach-ngu-phap.js')) {
  if(/danh-sach|mondai/.test(url))continue;
  vm.runInContext(fs.readFileSync(path.resolve(root,url),'utf8'),ctx,{filename:url});
}
const bank=ctx.window.GRAMMAR_EXAMPLE_SLOTS,engine=ctx.window.GRAMMAR_EXAMPLE_PRACTICE;
assert.equal(bank.sourceHash,crypto.createHash('sha256').update(JSON.stringify(ctx.window.GRAMMAR_SETS)).digest('hex'),'slot metadata matches the current source examples');
const items=ctx.window.GRAMMAR_SETS.flatMap(set=>set.grammar.flatMap((g,gi)=>(g.examples||[]).map((e,ei)=>({...e,kana:e.hiragana,contentId:`${set.name}-${gi}-${ei}`,structure:g.pattern||g.structure,grammarMeaning:g.meaning,grammarConnections:g.connections||[]}))));
assert.equal(items.length,988);
const stats={questions:0,formTypes:{},matchedGungun:0};
const audit=[];
for(const item of items) {
  const d=engine.descriptor(item);
  assert.ok(d,item.contentId);
  if(d.target.entry)stats.matchedGungun++;
  const type=d.slot.negative?'negative':d.slot.link?.type;
  stats.formTypes[type]=(stats.formTypes[type]||0)+1;
  for(const mode of engine.modes) {
    assert.ok(engine.canBuild(item,mode));
    for(let repeat=0;repeat<3;repeat++) {
      const q=engine.buildQuestion(item,mode);
      assert.ok(q,`${item.contentId} ${mode}`);
      assert.equal(q.prompt,item.kanji.slice(0,q.range.start)+'（　　　）'+item.kanji.slice(q.range.end),'only the sentence and blank are shown, without an instruction header');
      assert.ok(!/[À-ỹĐđ]|Ý cần|Chọn|theo mẫu/.test(q.prompt),'the question has no Vietnamese or grammar-name hints');
      assert.ok(q.choices.every(o=>!/[À-ỹĐđ]/.test(o.label)),'answer labels have no Vietnamese annotations');
      assert.equal(q.choices.length,4);
      assert.equal(q.choices.filter(o=>o.isCorrect).length,1);
      assert.equal(new Set(q.choices.map(o=>o.label)).size,4,`${item.contentId}: unique options`);
      assert.ok(q.choices.every(o=>o.explanation&&o.kana&&!/[一-龯々]/.test(o.kana)),`${item.contentId}: explanation and kana for every option: ${JSON.stringify(q.choices.filter(o=>!o.kana))}`);
      assert.ok(q.explanation.includes(item.meaning));
      const correct=q.choices.find(o=>o.isCorrect);
      assert.equal(item.kanji.slice(0,q.range.start)+correct.label+item.kanji.slice(q.range.end),item.kanji,'the correct choice fills the blank directly in both modes');
      if(mode==='gram-example-form') {
        assert.equal(item.kanji.slice(0,q.range.start)+correct.label+item.kanji.slice(q.range.end),item.kanji);
        assert.ok(q.choices.some(o=>!o.isCorrect&&o.errorKind==='pattern')||d.slot.negative);
        for(const wrong of q.choices.filter(o=>!o.isCorrect))assert.ok(!(item.acceptedJapanese||[]).includes(item.kanji.slice(0,q.range.start)+wrong.label+item.kanji.slice(q.range.end)),'an accepted source alternative is never marked wrong');
      } else {
        for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert.ok(!engine.equivalent(q.choices[i].label,q.choices[j].label),'synonyms and aliases are not separate answers');
        assert.ok(q.choices.filter(o=>!o.isCorrect).every(o=>o.grammarId),'grammar distractors use the Gungun file');
      }
      if(repeat===0&&mode==='gram-example-form')audit.push({id:item.contentId,sentence:item.kanji,pattern:item.structure,link:d.slot.link,core:d.slot.core,question:q});
      stats.questions++;
    }
  }
}
if(process.env.GRAMMAR_AUDIT)fs.writeFileSync(process.env.GRAMMAR_AUDIT,JSON.stringify(audit,null,2));
const byId=(chapter,lesson,gi,ei)=>items.find(item=>item.contentId===`chương ${chapter} bài ${lesson}-${gi}-${ei}`);
const form=item=>engine.buildQuestion(item,'gram-example-form');
const polite=form(byId(7,1,4,0));
assert.ok(!polite.choices.some(o=>!o.isCorrect&&o.label==='いただけるでしょうか'),'a valid change in politeness is not a conjugation error');
assert.equal(bank.records[byId(1,2,2,1).contentId].core,'って','quote particle is selected, rather than って inside 言っていた');
assert.ok(!form(byId(3,1,4,0)).choices.some(o=>o.label==='したならどう'),'do not treat conditional なら as an adjective な error');
const person=form(byId(1,3,3,0));
assert.equal(person.choices.find(o=>o.isCorrect).kana,'ひとにたいして','source hiragana disambiguates 人');
const gatai=form(byId(8,2,1,2));
assert.ok(gatai.choices.find(o=>o.isCorrect).explanation.startsWith('Động từ: 耐える'));
const begin=engine.buildQuestion(byId(2,2,2,0),'gram-example-pattern');
assert.ok(!begin.choices.some(o=>!o.isCorrect&&['終わる','続ける'].includes(o.label)),'without a meaning hint, do not mark another valid V-stem completion as wrong');
assert.ok(!form(byId(1,1,6,1)).choices.some(o=>o.errorKind==='meaning'),'conjugation distractors do not require a hidden translation to disambiguate Vたばかり');
for(const r of audit) {
  if(/^こと|^ところ|^とたん/.test(r.core))assert.ok(r.question.choices.every(o=>!o.label.includes('こを')&&!o.label.includes('をころ')&&!o.label.includes('をたん')),'a lexical と inside a grammar word is not mutated as a particle');
}

async function uiChecks() {
  const {open,chooseLesson,changeSelect}=require('./remember-notebooks.cjs');
  let app=await open('tracnghiem',{japaneseQuizActiveQuizMode_v1:'gram-example-form'});
  try {
    app.click('dayPickerToggle');app.click('btnSelectAllDays');app.click('btnApplyDays');
    assert.equal(app.run('getModeSource().length'),988,'each source example is available, including repeated sentences in different lessons');
    chooseLesson(app,0);changeSelect(app,'batchSize','3');
    assert.equal(app.run('getModeSource().length'),46);
    const ids=()=>Array.from(app.run('currentBatch.map(w=>w.contentId)'));
    const original=ids();
    app.click('btnImportantStar');
    let attempts=0;
    while(!app.run('sessionComplete')) {
      const item=app.run('order[idx]');
      assert.equal(app.w.getComputedStyle(app.el('typeDisplay')).display,'none','the old direction/type hint is actually hidden by CSS');
      assert.ok(!/[À-ỹĐđ]|Ý cần|theo mẫu/.test(app.el('kanjiDisplay').textContent));
      assert.equal(app.el('clozeChoiceMeanings').hidden,true,'explanations stay hidden until an answer is chosen');
      app.el('quizChoices').querySelector(`[data-correct="${attempts>0}"]`).click();
      assert.equal(app.el('ansMeaning').textContent,item.meaning);
      assert.equal(app.el('ansWord').textContent,item.kanji);
      assert.equal(app.el('clozeChoiceMeanings').hidden,false);
      assert.equal(app.el('clozeMeaningList').querySelectorAll('.cloze-meaning-row').length,4);
      assert.ok(app.el('clozeChoiceMeanings').textContent.includes('Giải thích từng đáp án'));
      app.click('btnNext');attempts++;assert.ok(attempts<10);
    }
    assert.equal(attempts,4,'a wrong question retries and the batch finishes');
    app.click('btnReplayBatch');assert.deepEqual(ids(),original);
    const saved=app.storage();app.w.close();app=await open('tracnghiem',saved);
    assert.deepEqual(ids(),original,'replay batch survives reload');
    app.w.document.querySelector('[data-quiz-mode="gram-example-pattern"]').click();
    assert.equal(app.el('importantCountBadge').textContent,'0','new modes have separate remembered questions');
    chooseLesson(app,1);assert.equal(app.el('importantCountBadge').textContent,'0');
    app.click('btnStartExam');
    const total=app.run('examState.questions.length');assert.ok(total>0);
    for(let i=0;i<total;i++) {
      assert.ok(!/[À-ỹĐđ]/.test(app.el('examArea').querySelector('.exam-q-prompt').textContent),'exam prompts are Japanese-only too');
      const correct=app.run('examState.questions[examState.currentIdx].data.choices.findIndex(c=>c.isCorrect)');
      app.el('examArea').querySelectorAll('.quiz-choice')[correct].click();
      app.el('examArea').querySelector('.card > .actions button:last-child').click();
    }
    assert.ok(app.el('examArea').textContent.includes('Dịch:'));
    assert.ok(app.el('examArea').textContent.includes('Cách nối:'));
    assert.equal(app.errors.length,0);
  } finally {app.w.close();}
}
uiChecks().then(()=>console.log(JSON.stringify(stats))).catch(err=>{console.error(err);process.exitCode=1;});
