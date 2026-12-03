// Cần jsdom 31. Chạy: node tests/replay-batch.cjs
const assert = require('node:assert/strict');
const { open, chooseLesson } = require('./remember-notebooks.cjs');

function keys(app, expression = 'order') {
  return Array.from(app.run(`${expression}.map(wordKey)`));
}

function queue(app) {
  return app.w.localStorage.getItem(app.run('BATCH_QUEUE_STORE_KEY'));
}

function setBatchSize(app, count) {
  app.el('batchSize').value = count;
  app.el('batchSize').dispatchEvent(new app.w.Event('change'));
}

function finish(app, {wrongFirst = false} = {}) {
  let steps = 0;
  while (!app.run('sessionComplete')) {
    assert.ok(steps < 150, 'the batch completes without an endless retry');
    if (app.run('contentType === "quiz"')) {
      app.el('quizChoices').querySelector(`[data-correct="${!wrongFirst || steps > 0}"]`).click();
    } else if (app.run('isReadOnlyReviewMode()')) {
      app.click('btnCheck');
    } else {
      app.el('inputReading').value = app.run('order[idx].romaji');
      app.el('inputMeaning').value = app.run('order[idx].meaning');
      if (wrongFirst && steps === 0) app.el('inputReading').value = 'incorrect fixture';
      app.click('btnCheck');
    }
    assert.equal(app.el('btnNext').disabled, false, 'the answer is accepted and the next card is available');
    app.click('btnNext');
    steps++;
  }
  assert.ok(app.el('btnReplayBatch'), 'completion offers replay');
  return steps;
}

async function main() {
  for (const count of [20,30,40]) {
    let app = await open();
    try {
      const bigLesson = app.run(`CONTENT_SETS.findIndex(set => set.words.length >= ${count * 2 + 1}
        && new Set(set.words.map(wordKey)).size === set.words.length)`);
      assert.ok(bigLesson >= 0, 'use an actual lesson with enough distinct items for two batches');
      chooseLesson(app, bigLesson);
      setBatchSize(app, count);
      const original = keys(app);
      assert.equal(original.length, count);
      const beforeReplayQueue = queue(app);
      assert.equal(finish(app, {wrongFirst:count === 20}), count + (count === 20 ? 1 : 0));
      assert.deepEqual(keys(app,'replayBatchItems()'), original, 'automatic wrong-answer retries are excluded from the replay list');
      app.click('btnReplayBatch');
      assert.deepEqual(keys(app), original, 'replay uses the same items in the same order');
      assert.equal(queue(app), beforeReplayQueue, 'replay never consumes the next batch');
      assert.equal(app.el('statCorrect').textContent, '0');
      assert.equal(app.el('statWrong').textContent, '0');
      assert.equal(app.el('statAnswered').textContent, '0');
      assert.equal(app.el('statTotal').textContent, String(count));
      finish(app);
      app.click('btnReplayBatch');
      assert.deepEqual(keys(app), original, 'replay can be repeated again');
      finish(app);
      const saved = app.storage();
      app.dom.window.close();
      app = await open('tuvung', saved);
      assert.ok(app.el('btnReplayBatch'), 'completed batch can be replayed after a reload');
      app.click('btnReplayBatch');
      assert.deepEqual(keys(app), original);
      finish(app);
      app.click('btnRestart');
      const next = keys(app);
      assert.equal(next.length, count);
      assert.ok(next.every(key => !original.includes(key)), 'continuing moves on to new items after any number of replays');
      assert.equal(app.run('sessionComplete'), false);
      assert.deepEqual(app.errors.map(error => error.message), []);
    } finally { app.dom.window.close(); }
  }

  // Câu hỏi JLPT: các câu sai có thể được hỏi lại, nhưng lượt luyện lại vẫn giữ đúng danh sách ban đầu.
  let app = await open('tracnghiem', {japaneseQuizActiveQuizMode_v1:'vocab-vi'});
  try {
    setBatchSize(app, 3);
    const original = keys(app);
    const originalQueue = queue(app);
    assert.equal(finish(app,{wrongFirst:true}),4);
    app.click('btnReplayBatch');
    assert.deepEqual(keys(app), original);
    assert.equal(queue(app),originalQueue);
    finish(app);
    app.click('btnRestart');
    assert.ok(keys(app).every(key=>!original.includes(key)));
    assert.deepEqual(app.errors.map(error=>error.message),[]);
  } finally { app.dom.window.close(); }

  // Danh sách hay sai có thể rỗng sau khi trả lời đúng: lịch sử của lượt vẫn phải khôi phục được.
  app = await open();
  try {
    setBatchSize(app,3);
    app.run('order.forEach(item=>wrongSet.add(wrongWordKey(item))); saveWrongSet(); updateWrongBadge();');
    app.click('modeWrong');
    const original=keys(app);
    finish(app);
    assert.equal(app.run('getModeSource().length'),0);
    const saved=app.storage();
    app.dom.window.close();
    app=await open('tuvung',saved);
    app.run('mode="wrong"; setModeButtons(); init();');
    app.click('btnReplayBatch');
    assert.deepEqual(keys(app),original, 'replay survives reload even after the source wrong list is cleared');
    finish(app);
    app.click('btnRestart');
    assert.equal(app.el('btnReplayBatch'),null,'empty batches do not offer replay');
  } finally { app.dom.window.close(); }

  // Lượt cũ chưa có batchKeys vẫn có thể luyện lại; không nhân đôi các câu từng bị hỏi lại.
  app=await open();
  try {
    setBatchSize(app,3);
    const original=keys(app);
    finish(app,{wrongFirst:true});
    const saved=app.storage();
    const storeKey=app.run('SESSION_STORE_KEY');
    const sessions=JSON.parse(saved[storeKey]);
    Object.values(sessions).forEach(session=>delete session.batchKeys);
    saved[storeKey]=JSON.stringify(sessions);
    app.dom.window.close();
    app=await open('tuvung',saved);
    app.click('btnReplayBatch');
    assert.deepEqual(keys(app),original);
    app.run('idx=order.length; showDone();');
    app.click('btnRestart');
    app.click('btnStar');
    const withoutSkipped=keys(app);
    finish(app);
    app.click('btnReplayBatch');
    assert.deepEqual(keys(app),withoutSkipped,'a skipped card is excluded from the replay');
  } finally { app.dom.window.close(); }

  for (const part of ['cau','nguphap']) {
    app=await open(part,{vocabRetryWrongEnabled_v1:'false'});
    try {
      setBatchSize(app,3);
      const original=keys(app);
      finish(app);
      app.click('btnReplayBatch');
      assert.deepEqual(keys(app),original,`${part}: sentence replay retains the same questions`);
      finish(app);
      assert.deepEqual(app.errors.map(error=>error.message),[]);
    } finally { app.dom.window.close(); }
  }

  app=await open();
  try {
    setBatchSize(app,3);
    const original=keys(app);
    finish(app);
    app.click('btnReplayBatch');
    app.el('inputReading').value=app.run('order[idx].romaji');
    app.el('inputMeaning').value=app.run('order[idx].meaning');
    app.click('btnCheck');app.click('btnNext');
    const saved=app.storage();
    const remainingQueue=queue(app);
    app.dom.window.close();
    app=await open('tuvung',saved);
    assert.equal(app.el('statAnswered').textContent,'1','reloading an unfinished replay preserves progress');
    assert.deepEqual(keys(app,'currentBatch'),original);
    assert.equal(queue(app),remainingQueue);
    assert.equal(finish(app),2);
    app.click('btnReplayBatch');
    assert.deepEqual(keys(app),original,'the next replay still contains all items, including those answered before reload');
    assert.deepEqual(app.errors.map(error=>error.message),[]);
  } finally { app.dom.window.close(); }
  console.log('PASS: 20/30/40 items, repeat replay, next queue, wrong-answer retries, score reset, completed/unfinished reload, legacy sessions, skipped/empty batches, JLPT, sentences and grammar.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
