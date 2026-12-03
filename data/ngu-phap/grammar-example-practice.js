/* Hai kiểu luyện theo câu ví dụ. Dùng dữ liệu tĩnh, không gọi mạng khi tạo câu hỏi. */
(function () {
  const bank = window.GRAMMAR_EXAMPLE_SLOTS;
  const grouped = window.GUNGUN_N3_PRACTICE;
  if (!bank || !grouped) return;
  const modes = ['gram-example-form', 'gram-example-pattern'];
  const key = value => String(value || '').normalize('NFKC').replace(/[（(][^）)]*[）)]/g, '').replace(/[^\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々]/gu, '');
  const aliases = value => String(value || '').split(/[／/]/).map(part=>key(part.split(/[＋+]/).at(-1).replace(/^[VNA](?:ます|る|ない|た|て|い|な)?/i,''))).filter(Boolean);
  const hira = value => value.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0)-96));
  const cache = new Map();
  const readingCache = new Map(), readingIndex = new Map();
  const readKeys = Object.keys(bank.readings).filter(s => /[一-龯々]/.test(s)).sort((a,b)=>b.length-a.length);
  for(const text of readKeys) {
    if(!readingIndex.has(text[0]))readingIndex.set(text[0],[]);
    readingIndex.get(text[0]).push(text);
  }
  function reading(text) {
    if (bank.readings[text]) return bank.readings[text];
    if (readingCache.has(text)) return readingCache.get(text);
    let result='', rest=text;
    while (rest) {
      const word=readingIndex.get(rest[0])?.find(w=>rest.startsWith(w));
      if (!word) {
        if (/^[一-龯々]/.test(rest)) return '';
        result+=rest[0];rest=rest.slice(1);continue;
      }
      result+=bank.readings[word];rest=rest.slice(word.length);
    }
    const value=hira(result);readingCache.set(text,value);return value;
  }
  function contextualReading(text, slot) {
    const hints=[[slot.negative?.surface,slot.negative?.kana],[slot.link?.surface,slot.link?.kana],[slot.link?.stem,slot.link?.stemKana],[slot.core,slot.coreKana]]
      .filter(([surface,kana])=>surface&&kana&&!/[一-龯々]/.test(kana)).sort((a,b)=>b[0].length-a[0].length);
    let remaining=text,result='';
    while(remaining) {
      const hint=hints.find(([surface])=>remaining.startsWith(surface));
      if(hint){result+=hint[1];remaining=remaining.slice(hint[0].length);continue;}
      const nextHint=hints.map(([surface])=>remaining.indexOf(surface)).filter(i=>i>0).sort((a,b)=>a-b)[0]||remaining.length;
      const chunk=remaining.slice(0,nextHint), value=reading(chunk);
      if(!value)return '';
      result+=value;remaining=remaining.slice(nextHint);
    }
    return hira(result);
  }
  function shuffle(values, random) {
    const result=values.slice();
    for(let i=result.length-1;i>0;i--) {const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  }
  const equivalents = [
    ['に違いない','に相違ない','に決まっている','はずだ'], ['はずがない','わけがない','っこない'],
    ['ばかりでなく','だけでなく','ばかりではなく','だけではなく','はもちろんも','はもちろん'],
    ['てしかたがない','てしょうがない','て仕方がない','てたまらない'],
    ['よりほかない','ほかない','しかない'], ['というと','といえば','といったら'],
    ['について','に関して'], ['を通して','を通じて'], ['なんか','など','なんて'],
    ['そうにない','そうもない','そうにもない'], ['って','という'],
    ['とともに','につれて','にしたがって','に従って'],
    // Cũng loại các cặp thường cùng dùng được trong một ví dụ ngắn.
    ['ように','ために'], ['ようなら','としたら'], ['たびに','ごとに'],
    ['といい','ばいい','たらいい','ほうがいい','ことだ'],
    ['途中で','途中に','最中に','最中'],
  ];
  function equivalent(left, right) {
    const a=aliases(left), b=aliases(right);
    return a.some(x=>b.includes(x)) || equivalents.some(group=>a.some(x=>group.includes(x))&&b.some(x=>group.includes(x)));
  }
  function targetFor(item, slot) {
    let pattern=item.structure, meaning=item.grammarMeaning;
    // Có câu dùng biến thể khác nhãn của mục trong dữ liệu gốc.
    if (/^ことにして/.test(slot.core) && /ことにな/.test(pattern)) {
      pattern='～ことにしている'; meaning='Duy trì quyết định hoặc thói quen do bản thân đặt ra';
    }
    if (/^とともに/.test(slot.core) && /につれ/.test(pattern)) pattern='～とともに';
    if (/^のよう/.test(slot.core) && /かのよう/.test(pattern)) pattern='～ように';
    const entries=grouped.grammar.map(entry=>{
      const overlap=[entry.pattern,...(entry.variants||[]).map(v=>v.pattern)].some(p=>aliases(p).some(a=>aliases(pattern).includes(a)));
      const suffixMatch=aliases(entry.pattern).some(a=>a.length>=2&&aliases(pattern).some(p=>p.endsWith(a)));
      const sameLesson=entry.chapter===slot.chapter&&entry.lesson===slot.lesson;
      const numberedMatch=String(entry.pattern).normalize('NFKC').replace(/[～〜~\s]/g,'')===String(pattern).normalize('NFKC').replace(/[～〜~\s]/g,'');
      return {entry,score:(overlap?100:suffixMatch?80:0)+(numberedMatch?20:0)+(sameLesson?5:0)+(entry.meaning===meaning?15:0)};
    }).sort((a,b)=>b.score-a.score);
    const entry=entries[0]?.score>=80?entries[0].entry:null;
    const connection=(item.grammarConnections||[]).map(c=>c.answer).filter(Boolean).join('\n') || entry?.connection || '';
    return {pattern,meaning,entry,connection};
  }
  function descriptor(item) {
    const id=item.contentId;
    if (cache.has(id)) return cache.get(id);
    const slot=bank.records[id];
    // Dữ liệu câu thay đổi phải tạo lại ranh giới, không dùng vị trí đã cũ.
    const value=slot && slot.sentence===item.kanji && item.meaning ? {slot,target:targetFor(item,slot)} : null;
    cache.set(id,value);return value;
  }
  function forms(link) {
    const base=link.basic, ending=base.slice(-1), head=base.slice(0,-1);
    if (/サ変/.test(link.conjugation)||base==='する') return {dictionary:base,stem:base.slice(0,-2)+'し',te:base.slice(0,-2)+'して'};
    if (/カ変/.test(link.conjugation)||base==='来る') return {dictionary:base,stem:base.slice(0,-1),te:base.slice(0,-1)+'て'};
    if (/一段/.test(link.conjugation)) return {dictionary:base,stem:head,te:head+'て'};
    const rows={'う':['い','って'],'く':['き','いて'],'ぐ':['ぎ','いで'],'す':['し','して'],'つ':['ち','って'],'ぬ':['に','んで'],'ぶ':['び','んで'],'む':['み','んで'],'る':['り','って']};
    const row=rows[ending];
    return row ? {dictionary:base,stem:head+row[0],te:head+(/行く$/.test(base)?'って':row[1])} : {dictionary:base,stem:link.surface,te:link.surface+'て'};
  }
  function corruptPattern(core, following) {
    // Sai trợ từ bên trong mẫu hoặc chia đuôi của chính mẫu theo loại từ khác.
    // と trong こと／ところ／ごとに／とたん là một phần của từ, không phải trợ từ.
    const particle=core.match(/に|を|^と(?=いう|いえ|いっ|し|とも|は|思|言)/);
    if(particle) {
      const replacement=particle[0]==='を'?'に':'を';
      return {text:core.slice(0,particle.index)+replacement+core.slice(particle.index+1),why:`Đã đổi trợ từ 「${particle[0]}」 trong mẫu thành 「${replacement}」. Phải giữ dạng 「${core}」 để diễn đạt ý đang hỏi.`};
    }
    const polite=core.match(/(?:ました|ません|ます)/);
    if(polite) return {text:core.slice(0,polite.index)+'る'+core.slice(polite.index),why:'Không nối dạng từ điển kết thúc bằng る trực tiếp với ます／ました／ません; phải dùng thân ます.'};
    if(/い(?:です)?$/.test(core))return {text:core.replace(/い(?=(?:です)?$)/,'いな'),why:'Đã gắn な sau đuôi い của mẫu. Dạng tính từ い này không nối bằng いな.'};
    if(/る$/.test(core))return {text:core+'ます',why:'Không ghép đuôi từ điển る với ます. Nếu dùng lịch sự phải chia động từ sang thân ます trước.'};
    if(/だ$/.test(core))return {text:core.slice(0,-1)+'な',why:'Đuôi だ kết thúc vị ngữ; な dùng khi bổ nghĩa cho danh từ và không thay được だ ở vị trí này.'};
    if(/な$/.test(core))return {text:core.slice(0,-1)+'だ',why:'Trước phần bổ nghĩa phía sau phải dùng な; không giữ だ tại ranh giới này.'};
    // Thêm の có thể vẫn đúng ở cụm N向け商品 → N向けの商品. Dùng đuôi lịch sự
    // khi phía sau là danh từ, thay vì đưa hai cách bổ nghĩa hợp lệ vào cùng câu.
    const tail=/^[一-龯々ァ-ヶA-Za-z]/.test(following)?'です':'の';
    return {text:core+tail,why:`Đã chèn thêm ${tail} vào sau 「${core}」. Cách nối trong câu này không có ${tail} ở ranh giới đó; cần giữ 「${core}」.`};
  }
  function negativeQuestion(item, slot, target) {
    const n=slot.negative;
    if(!n)return null;
    const correct=n.surface;
    const affirmative=/ありません/.test(correct)?correct.replace('ありません','あります')
      : /ではない|じゃない/.test(correct)?correct.replace(/ではない|じゃない/,'だ')
      : /がない/.test(correct)?correct.replace('がない','がある')
      : /ていない|でいない/.test(correct)?correct.replace('ない','る')
      : /なかった/.test(correct)?forms(n).te.replace(/て$/,'た').replace(/で$/,'だ') : n.basic;
    const wrong=[
      {label:affirmative,explanation:`「${slot.core}」 mang nghĩa “hoàn toàn không”, phải đi với vị ngữ phủ định. Dạng này đã bỏ phủ định, làm ngược ý câu.`},
      {label:correct.replace(/ません|なかった|ない/g,'ないでした'),explanation:'Đây là cách ghép sai đuôi phủ định và quá khứ. Dạng thông thường dùng ～ない／～なかった; dạng lịch sự dùng ～ません／～ませんでした.'},
      {label:correct+'な',explanation:'Không thêm な vào sau vị ngữ phủ định hoàn chỉnh ở vị trí này. Phải giữ đúng dạng phủ định của câu gốc.'},
    ];
    const choices=[{label:correct,isCorrect:true,explanation:`「${slot.core}」 cần vị ngữ phủ định: 「${correct}」. Nghĩa là ${target.meaning}.`},...wrong.map(o=>({...o,isCorrect:false,errorKind:'connection'}))];
    return makeQuestion(item,n.start,n.end,choices,target,'form');
  }
  function formQuestion(item, {slot,target}) {
    if(slot.negative)return negativeQuestion(item,slot,target);
    const link=slot.link;
    if(!link)return null;
    const {core}=slot, correct=link.surface+core, candidates=[];
    const typeName={V:'Động từ',N:'Danh từ',Ai:'Tính từ い',Ana:'Tính từ な',quote:'Nội dung trích dẫn'}[link.type];
    const rule=`${typeName}: ${link.basic||link.surface} → ${link.surface}.\nTrong câu: 「${link.surface} ＋ ${core}」 để diễn đạt “${target.meaning}”.${target.connection?'\nCách nối: '+target.connection:''}`;
    function add(prefix,why,suffix=core,errorKind='connection') {
      const label=prefix+suffix;
      if(label!==correct && !candidates.some(c=>c.label===label) && !(item.acceptedJapanese||[]).includes(item.kanji.slice(0,link.start)+label+item.kanji.slice(slot.end)))
        candidates.push({label,isCorrect:false,errorKind,explanation:why+` Cần 「${link.surface} ＋ ${core}」 trong câu này.`});
    }
    if(link.type==='Ai') {
      const basic=link.basic;
      if(link.surface===basic.slice(0,-1)) {
        add(basic,'Mẫu này cần bỏ い của tính từ trước khi nối; lựa chọn này còn giữ い.');
        add(link.surface+'く','Ở vị trí này dùng thân tính từ bỏ い, không đổi thành く.');
      } else {
        add(link.surface+'な','Tính từ い không gắn な như tính từ な ở cách nối này.');
        add(link.surface+'の','Không chèn の sau dạng tính từ đang dùng trước mẫu này.');
      }
    } else if(link.type==='N'||link.type==='Ana') {
      const stem=link.surface.replace(/(?:である|だった|でした|です|ではない|じゃない|だ|な|の)$/,'');
      const ending=link.surface.slice(stem.length);
      if(ending==='の') {
        add(stem+'な','Đã dùng cách nối な thay cho の của danh từ trong mẫu đang luyện.');
        add(stem+'だ','Không dùng だ thay cho の ở vị trí bổ nghĩa này.');
      } else if(ending==='な') {
        add(stem+'だ','Ở cách nối này phải đổi だ thành な trước danh từ hình thức của mẫu.');
        add(stem+'です','Không dùng đuôi lịch sự です trực tiếp tại vị trí bổ nghĩa này.');
      } else if(ending==='だ'||ending==='だった') {
        add(stem+'な','Ở đây cần một mệnh đề kết thúc bằng だ／だった; な không thay thế được vị ngữ đó.');
        add(stem+'の','の là cách nối bổ nghĩa của danh từ, không thay cho だ／だった trong mệnh đề này.');
      } else if(ending) {
        add(stem+'です','です là đuôi lịch sự; không đặt trực tiếp trước danh từ hình thức trong cách nối này.');
        add(stem+'だ','Mẫu này cần dạng bổ nghĩa, không dùng だ trực tiếp ở vị trí này.');
      } else {
        add(stem+'な','Mẫu này nối trực tiếp với từ đứng trước, không chèn な.');
        const why=/^という/.test(core)?'Nという ở đây dùng gọi tên. Nだという chuyển sang trích dẫn một mệnh đề “nói rằng là N”, khác ý gọi tên đang hỏi.'
          : /^として/.test(core)?'Nとして nêu vai trò/tư cách. Nだとして chuyển sang ý giả định “giả sử là N”, khác ý đang hỏi.'
          : /^って/.test(core)?'Nって ở đây nêu chủ đề. Thêm だ có thể chuyển sang Nだって “ngay cả N” hoặc trích dẫn Nだ; khác chức năng đang luyện trong câu.'
          : 'Mẫu đang luyện nối trực tiếp với từ đứng trước; không chèn だ trong cách nối này.';
        add(stem+'だ',why);
      }
    } else if(link.type==='quote') {
      add(link.surface+'の','Sau nội dung trích dẫn, nối trực tiếp って; không thêm の.');
      add(link.surface+'な','Sau nội dung trích dẫn, nối trực tiếp って; không thêm な.');
    } else {
      const f=forms(link);
      if(/^たばかり/.test(core)) {
        const rest=core.slice(1);
        add(f.dictionary,'Không ghép た trực tiếp sau thể từ điển. Phải chia động từ sang Vた trước ばかり.');
        add(f.stem+'ました','Trước ばかり dùng Vた thông thường, không dùng đuôi quá khứ lịch sự ました.',rest);
      } else if(/^とたん/.test(core)||/^らどう/.test(core)) {
        add(f.dictionary,'Mẫu này cần Vた; thể từ điển không thay được Vた ở vị trí này.');
        add(f.te,'Mẫu này cần Vた, không dùng Vて trước phần mẫu còn lại.');
      } else if(/^ず/.test(core)) {
        add(link.surface+'ない','ず thay cho đuôi ない của dạng phủ định; không giữ cả ない rồi thêm ず. Với する dùng せず.');
        add(link.surface+'ます','Không nối ます trực tiếp với ず. Phải chia theo dạng phủ định bỏ ない＋ず.');
      } else if(/^(?:そう|始め|終わ|続け|直|かけ|き[るりっれら]|がち|っぱなし|かね|がた|っこ|っぽ)/.test(core)) {
        add(f.dictionary,'Mẫu này cần thân ます (bỏ ます), không dùng thể từ điển ở vị trí nối.');
        add(f.te,'Thể て không thay cho thân ます trước hậu tố này.');
      } else if(/^(?:よう|う)と/.test(core)) {
        add(f.dictionary,'Vようとする／Vようとしない cần thể ý chí; không ghép thể từ điển với đuôi ý chí.');
        add(link.surface+'ます','Không ghép đuôi lịch sự ます với đuôi thể ý chí よう／う.');
      } else if(/^(?:て|で)/.test(core)&&!/^でしょう/.test(core)) {
        add(f.dictionary,'Phải chia đúng thể て／で trước phần mẫu; không thêm て／で trực tiếp sau thể từ điển.');
        add(link.surface+'ます','Không nối ます trực tiếp với て／で của mẫu.');
      } else if(/^が/.test(core)&&/た$/.test(link.surface)) {
        add(link.surface+'い','Vたがる được tạo từ Vたい bỏ い rồi thêm がる; lựa chọn này chưa bỏ い.');
        add(f.dictionary,'Diễn tả mong muốn của người khác bằng Vたい bỏ い＋がる, không dùng Vる＋がる.');
      } else if(/[てで]$/.test(link.surface)&&(/て/.test(target.pattern)||/^以来/.test(core))) {
        add(f.dictionary,'Mẫu này cần Vて／Vで; không nối thể từ điển trực tiếp với phần mẫu còn lại.');
        add(f.stem,'Thân ます chưa phải thể て／で. Phải chia sang Vて／Vで trước khi nối.');
      } else if(/ば$/.test(link.surface)&&/^よかった/.test(core)) {
        add(f.dictionary,'Diễn đạt tiếc nuối “giá như đã…” bằng Vば＋よかった, không dùng Vる＋よかった.');
        add(f.stem+'ます','Không nối ます với よかった. Mẫu này dùng dạng điều kiện ば trước よかった.');
      } else {
        add(link.surface+'だ','Không chèn だ sau dạng động từ trước mẫu này.');
        add(link.surface+'な','Không dùng な của tính từ な để nối dạng động từ này.');
      }
    }
    const changed=corruptPattern(core,item.kanji.slice(slot.end));
    let malformed={label:link.surface+changed.text,isCorrect:false,errorKind:'pattern',explanation:changed.why+` Dạng đúng trong câu là 「${correct}」.`};
    if(malformed.label===correct||candidates.some(c=>c.label===malformed.label))malformed={...malformed,label:correct+'を',explanation:`Đã gắn thêm を sau mẫu hoàn chỉnh. Vị trí này cần 「${correct}」.`};
    const choices=[{label:correct,isCorrect:true,explanation:rule,meaning:target.meaning},...candidates.slice(0,2),malformed];
    if(choices.length!==4)return null;
    return makeQuestion(item,link.start,slot.end,choices,target,'form');
  }
  // Khi không còn gợi ý nghĩa, tránh đưa các mẫu cùng cách nối và cùng có thể
  // điền vào câu làm đáp án sai (ví dụ 吸い始める／吸い続ける／吸い終わる).
  // Chỉ lấy bẫy có yêu cầu kết nối khác với phần câu đang để nguyên.
  const attachmentRules = [
    {kind:'stem',patterns:['始める','終わる','続ける','直す','かける','きる','かねる','かねない','がたい','っこない','っぱなし']},
    {kind:'noun',patterns:['にとって','において','における','によって','について','に関して','を通して','を通じて','を中心に','を込めて','にわたって','に比べて','として','につき','向き','向け','だらけ','ぬきで','をもとに']},
    {kind:'plain',patterns:['べきだ','ことはない','ことにする','ことになっている','わけにはいかない']},
  ];
  const attachmentChoices=attachmentRules.flatMap(rule=>rule.patterns.map(surface=>({
    surface,kind:rule.kind,entry:grouped.grammar.find(g=>aliases(g.pattern).includes(surface)),
  }))).filter(c=>c.entry);
  function prefixKind(slot) {
    const link=slot.link;
    if(!link)return 'other';
    if(/^ず/.test(slot.core))return 'stem';
    if(link.type==='N'||link.type==='Ana')return 'noun';
    if(link.type==='Ai')return 'adjective';
    if(link.type==='quote')return 'quote';
    if(/[てで]$/.test(link.surface))return 'te';
    if(link.surface===forms(link).stem || /連用|未然/.test(link.form)&&!/(?:ない|なかった|た|ている|でいる)$/.test(link.surface))return 'stem';
    return 'plain';
  }
  function difference(target, candidate) {
    const a=key(target.pattern), b=key(candidate.pattern);
    const pairs=[
      ['ところ','ばかり','ところ nhấn mạnh đúng thời điểm ngay trước/đang/ngay sau hành động; たばかり nhấn mạnh cảm giác “mới làm”, khoảng thời gian có thể dài hơn.'],
      ['ことにする','ことになる','ことにする nói quyết định của chủ thể; ことになる nói kết quả hoặc quyết định do hoàn cảnh/tổ chức.'],
      ['としたら','としても','としたら đặt giả thiết “nếu”; としても nhượng bộ “dù có… thì vẫn…”.'],
      ['向き','向け','向き nói sự phù hợp; 向け nói đối tượng được nhắm tới khi thiết kế hoặc cung cấp.'],
      ['かねる','かねない','かねる là khó/không thể làm; かねない cảnh báo có khả năng xảy ra điều không mong muốn.'],
      ['にとって','に対して','にとって nêu góc nhìn/đánh giá; に対して nêu đối tượng tác động, thái độ hoặc sự đối lập.'],
      ['はず','わけ','はず là dự đoán có căn cứ; わけだ giải thích kết luận hợp lý từ điều vừa biết.'],
      ['ために','ように','ために thường nêu mục đích có chủ ý; ように thường nêu mục tiêu về khả năng hoặc trạng thái cần đạt.'],
    ];
    return pairs.find(([x,y])=>a.includes(x)&&b.includes(y)||a.includes(y)&&b.includes(x))?.[2] || '';
  }
  function patternQuestion(item, {slot,target}, random) {
    const entry=target.entry;
    const prefix=prefixKind(slot);
    const pool=attachmentChoices.filter(c=>c.kind!==prefix
      && !(prefix==='noun'&&c.kind==='plain')
      && !(prefix==='adjective'&&c.kind==='plain')
      && !(prefix==='noun'&&['始める','終わる','続ける','直す','かける','きる'].includes(c.surface))
      && !equivalent(target.pattern,c.entry.pattern)&&!equivalent(slot.core,c.entry.pattern)
      && !slot.core.includes(c.surface)&&!c.surface.includes(slot.core))
      .map(c=>{const g=c.entry;return {...c,score:(entry&&g.meaningGroupId===entry.meaningGroupId?20:0)
        +(entry?(g.structureGroupIds||[]).filter(id=>(entry.structureGroupIds||[]).includes(id)).length*8:0)
        +(difference(target,g)?12:0)+(g.chapter===slot.chapter?2:0),tie:random()};})
      .sort((a,b)=>b.score-a.score||a.tie-b.tie);
    const choices=[{label:slot.core,isCorrect:true,grammarId:entry?.id,meaning:target.meaning,
      explanation:`Câu cần diễn đạt “${target.meaning}”. Dạng thực tế là 「${slot.core}」.${target.connection?'\nCách nối: '+target.connection:''}${entry?.tip?'\nLưu ý: '+entry.tip:''}`}];
    for(const {entry:g,surface,kind} of pool) {
      if(choices.some(c=>equivalent(c.label,surface)||c.grammarId===g.id))continue;
      // Không dùng biến thể được câu gốc chấp nhận làm đáp án sai.
      const surfaces=aliases(g.pattern);
      if((item.acceptedJapanese||[]).some(s=>s!==item.kanji&&surfaces.some(p=>s.includes(p))))continue;
      const requirement=kind==='stem'?'thân ます của động từ':kind==='noun'?'danh từ nối trực tiếp':'động từ ở dạng thông thường phù hợp với mẫu';
      choices.push({label:surface,isCorrect:false,grammarId:g.id,meaning:g.meaning,errorKind:'connection',
        explanation:`「${g.pattern}」 diễn đạt: ${g.meaning}.\nCách nối: ${g.connection}.\nLựa chọn này cần ${requirement}; không nối trực tiếp với 「${slot.link?.surface||item.kanji.slice(0,slot.start)}」 như phần câu đang cho. ${difference(target,g)}`});
      if(choices.length===4)break;
    }
    if(choices.length!==4)return null;
    return makeQuestion(item,slot.start,slot.end,choices,target,'pattern');
  }
  function makeQuestion(item,start,end,choices,target,kind) {
    const d=descriptor(item);
    const options=choices.map(c=>({...c,kana:kind==='form'?contextualReading(c.label,d.slot):reading(c.label)}));
    return {prompt:item.kanji.slice(0,start)+'（　　　）'+item.kanji.slice(end),
      isSentence:true,grammarExample:true,kind,targetPattern:target.pattern,range:{start,end},choices:options,
      explanation:`${item.kanji}\n${item.kana||item.hiragana||''}\nDịch: ${item.meaning}\n\n`+options.map(c=>`${c.isCorrect?'Đúng':'Sai'} — ${c.label}${c.kana?' ['+c.kana+']':''}: ${c.explanation}`).join('\n\n')};
  }
  function buildQuestion(item, mode, random=Math.random) {
    const d=descriptor(item);
    if(!d||!modes.includes(mode))return null;
    const q=mode===modes[0]?formQuestion(item,d):patternQuestion(item,d,random);
    return q?{...q,choices:shuffle(q.choices,random)}:null;
  }
  function canBuild(item,mode) {
    const d=descriptor(item);
    return Boolean(d && (mode===modes[1] || mode===modes[0]&&(d.slot.link||d.slot.negative)));
  }
  window.GRAMMAR_EXAMPLE_PRACTICE={modes,buildQuestion,canBuild,equivalent,reading,descriptor};
})();
