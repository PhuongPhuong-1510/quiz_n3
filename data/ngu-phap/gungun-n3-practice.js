/* Chuyển dữ liệu Gungun 157 thành bộ luyện theo bài, nhóm nghĩa và nhóm cấu trúc. */
(function () {
  const data = window.GUNGUN_N3_GRAMMAR;
  if (!data || !Array.isArray(data.grammar)) return;
  const grammar = data.grammar;
  const byId = new Map(grammar.map(entry => [entry.id, entry]));
  const meaningGroups = new Map((data.meaningGroups || []).map(group => [group.id, group]));
  const structureGroups = new Map((data.structureGroups || []).map(group => [group.id, group]));
  const sets = [];

  function addSet(kind, label, ids) {
    const pickerGroup = `Gungun 157 · ${kind}`;
    const name = `${pickerGroup} · ${label}`;
    sets.push({
      name, pickerGroup, shortName:label,
      words:ids.map(id => byId.get(id)).filter(Boolean).map(entry => ({
        kanji:entry.pattern, kana:'', romaji:'', meaning:entry.meaning,
        type:'Gungun N3 · Ngữ pháp theo nhóm', direction:'recall',
        contentKind:'gungun-grammar', contentId:`gungun-${entry.id}`,
        groupedGrammarId:entry.id, notebookLesson:name, setName:name,
        structure:entry.pattern, grammarMeaning:entry.meaning,
        grammarNote:entry.connection, groupedGrammar:entry,
      })),
    });
  }

  const lessons = new Map();
  for (const entry of grammar) {
    const key = `${entry.chapter}-${entry.lesson}`;
    if (!lessons.has(key)) lessons.set(key, {chapter:entry.chapter, lesson:entry.lesson, ids:[]});
    lessons.get(key).ids.push(entry.id);
  }
  for (const lesson of lessons.values()) addSet('Theo bài', `Chương ${lesson.chapter} - Bài ${lesson.lesson}`, lesson.ids);
  for (const group of meaningGroups.values()) addSet('Theo nghĩa', `${group.id} · ${group.name}`, group.grammarIds);
  for (const group of structureGroups.values()) addSet('Theo cấu trúc', `${group.id} · ${group.name}`, group.grammarIds);
  if (data.structureUngroupedIds?.length) addSet('Theo cấu trúc', 'S00 · Các mẫu chưa xếp họ cấu trúc', data.structureUngroupedIds);

  function textKey(value) {
    return String(value || '').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
  }

  function patternKey(value) {
    return textKey(value).replace(/\(\s*\d+\s*\)/g,'').replace(/[～〜~\s]/g,'');
  }

  function patternAliases(entry) {
    return [entry.pattern, ...(entry.variants || []).map(variant => variant.pattern)]
      .flatMap(pattern => [patternKey(pattern), ...String(pattern || '').split(/[／/]/).map(patternKey)]).filter(Boolean);
  }

  function relatedScore(target, candidate) {
    return (target.meaningGroupId === candidate.meaningGroupId ? 8 : 0)
      + (target.structureGroupIds || []).filter(id => (candidate.structureGroupIds || []).includes(id)).length * 5
      + (target.chapter === candidate.chapter ? 2 : 0)
      + (target.chapter === candidate.chapter && target.lesson === candidate.lesson ? 2 : 0);
  }

  function buildQuestion(entry, mode, random = Math.random) {
    const field = mode === 'gungun-pattern-vi' ? 'meaning'
      : mode === 'gungun-vi-pattern' ? 'pattern'
      : mode === 'gungun-pattern-connection' ? 'connection' : null;
    if (!entry || !field || !entry[field]) return null;
    const correctLabel = entry[field];
    const normalize = field === 'pattern' ? patternKey : textKey;
    const seen = new Set([normalize(correctLabel)]);
    const targetAliases = new Set(patternAliases(entry));
    const targetMeanings = new Set([textKey(entry.meaning), ...(entry.variants || []).map(variant => textKey(variant.meaning))]);
    const validConnections = new Set([textKey(entry.connection), ...(entry.variants || []).map(variant => textKey(variant.connection))]);
    const candidates = grammar.filter(candidate => candidate.id !== entry.id
      && !patternAliases(candidate).some(alias => targetAliases.has(alias))
      && !targetMeanings.has(textKey(candidate.meaning))
      && !(field === 'meaning' && targetMeanings.has(textKey(candidate[field])))
      && !(field === 'connection' && validConnections.has(textKey(candidate[field]))))
      .map(candidate => ({entry:candidate, score:relatedScore(entry,candidate), tie:random()}))
      .sort((a,b) => b.score - a.score || a.tie - b.tie);
    const choices = [{label:correctLabel, isCorrect:true, grammarId:entry.id}];
    for (const candidate of candidates) {
      const label = candidate.entry[field];
      const key = normalize(label);
      if (!key || seen.has(key)) continue;
      // Các biến thể chỉ khác số nghĩa (1)/(2) không trở thành hai lựa chọn riêng.
      if (field === 'pattern' && choices.some(choice => patternAliases(byId.get(choice.grammarId)).some(alias => patternAliases(candidate.entry).includes(alias)))) continue;
      seen.add(key);
      choices.push({label, isCorrect:false, grammarId:candidate.entry.id});
      if (choices.length === 4) break;
    }
    if (choices.length !== 4) return null;
    for (let i=choices.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [choices[i],choices[j]]=[choices[j],choices[i]];
    }
    return {
      prompt:field === 'pattern' ? `Chọn mẫu ngữ pháp có nghĩa:\n${entry.meaning}`
        : field === 'connection' ? `Chọn cách nối đầy đủ theo tài liệu:\n${entry.pattern}`
        : `Chọn nghĩa của mẫu ngữ pháp:\n${entry.pattern}`,
      isSentence:true, choices,
    };
  }

  function details(entry) {
    const notes = [];
    if (entry.tip) notes.push(`Lưu ý: ${entry.tip}`);
    if (meaningGroups.has(entry.meaningGroupId)) notes.push(`Nhóm nghĩa: ${meaningGroups.get(entry.meaningGroupId).name}`);
    const families=(entry.structureGroupIds || []).map(id=>structureGroups.get(id)?.name).filter(Boolean);
    if (families.length) notes.push(`Nhóm cấu trúc: ${families.join('; ')}`);
    for (const variant of entry.variants || []) notes.push(`Biến thể: ${variant.pattern} — ${variant.meaning}${variant.connection ? ' · '+variant.connection : ''}`);
    notes.push(`Nguồn: Chương ${entry.chapter} - Bài ${entry.lesson}; bài bắt đầu trang ${entry.lessonStartPage}.`);
    return notes.join('\n');
  }

  function explanation(entry) {
    return `${entry.pattern} — ${entry.meaning}\nCách nối: ${entry.connection}\n${details(entry)}`;
  }

  window.GUNGUN_N3_PRACTICE = {sets, grammar, textKey, patternKey, patternAliases, buildQuestion, details, explanation};
})();
