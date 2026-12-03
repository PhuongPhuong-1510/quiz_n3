// Cần kuromoji: npm install --no-save kuromoji
// Chạy từ thư mục dự án: node tools/generate-grammar-example-slots.cjs
// Từ điển chỉ dùng lúc tạo dữ liệu, không tải xuống trình duyệt người học.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const crypto=require('node:crypto');
const kuromoji=require('kuromoji');
const specs=require('./grammar-example-specs.cjs');
const {groupSources}=require('../build-data.js');
const root=path.resolve(__dirname,'..');
const ctx=vm.createContext({window:{}});
for(const url of groupSources(root,'ngu-phap','danh-sach-ngu-phap.js')) {
  if(/chuong-\d+-bai-\d+\.js$|gungun-n3-grammar-groups\.js$/.test(url))vm.runInContext(fs.readFileSync(path.resolve(root,url),'utf8'),ctx);
}
const source=ctx.window.GRAMMAR_SETS;
const digest=crypto.createHash('sha256').update(JSON.stringify(source)).digest('hex');
const records={}, missing=[], readings={};

function tokenInfo(sentence,tokenizer) {
  let cursor=0;
  return tokenizer.tokenize(sentence).map(token=>{
    const start=sentence.indexOf(token.surface_form,cursor);
    const end=start+token.surface_form.length;cursor=end;
    return {...token,start,end};
  });
}
function readingBoundaries(sentence,kana) {
  const hira=s=>s.normalize('NFKC').replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96));
  const units=[...sentence.matchAll(/[一-龯々0-9０-９]+|./gs)];
  const escaped=ch=>ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern=units.map(([unit])=>/^[一-龯々0-9０-９]/.test(unit)?'(.+?)':/\s/.test(unit)?'(\\s*)':'('+escaped(hira(unit))+')').join('');
  const normalized=hira(kana||''),match=normalized.match(new RegExp('^'+pattern+'$','i'));
  if(!match)return null;
  const boundaries=new Map();let at=0;
  units.forEach((unit,i)=>{boundaries.set(unit.index,at);at+=match[i+1].length;boundaries.set(unit.index+unit[0].length,at);});
  return (start,end)=>boundaries.has(start)&&boundaries.has(end)?normalized.slice(boundaries.get(start),boundaries.get(end)):null;
}
function extendEnd(tokens,end,sentence) {
  let index=tokens.findIndex(t=>t.start<end && t.end>=end);
  if(index<0)return end;
  end=tokens[index].end;
  // Chia động/tính từ của chính mẫu, gồm cả đuôi lịch sự và phủ định.
  for(let i=index+1;i<tokens.length;i++) {
    const t=tokens[i];
    if(t.start!==end)break;
    const aux=t.pos==='助動詞';
    const te=(t.surface_form==='て'||t.surface_form==='で')&&tokens[i-1]?.pos==='動詞';
    const dependent=t.pos==='動詞'&&t.pos_detail_1==='非自立';
    if(!aux&&!te&&!dependent)break;
    end=t.end;
  }
  return end;
}
function chooseLink(tokens,start,sentence,tokenizer) {
  // Tách lại phần trước ranh giới: từ điển có thể gộp cả mẫu vào một từ
  // (できっこない, 書き直す, 安っぽい…).
  const original=tokens;
  tokens=tokenInfo(sentence.slice(0,start),tokenizer);
  let index=tokens.findIndex(t=>t.start>=start)-1;
  if(index<0 && tokens.at(-1)?.end<=start)index=tokens.length-1;
  if(index<0)return null;
  let content=index;
  if(tokens[index]?.surface_form==='」') {
    const quote=sentence.lastIndexOf('「',start);
    if(quote>=0)return {start:quote,surface:sentence.slice(quote,start),type:'quote',stem:sentence.slice(quote,start),basic:'',kana:''};
  }
  while(content>=0 && ['助詞','助動詞'].includes(tokens[content].pos))content--;
  if(content<0)return null;
  let t=tokens[content];
  const inContext=original.find(x=>x.start===t.start&&x.end===t.end&&x.pos===t.pos);
  if(inContext&&t.pos==='動詞')t=inContext;
  if(!['動詞','形容詞','名詞','副詞'].includes(t.pos)) {
    const full=original.find(x=>x.start===t.start&&['動詞','形容詞','名詞'].includes(x.pos));
    if(!full)return null;
    t={...full,end:start};
  }
  // Các số/đơn vị và danh từ ghép được giữ thành một cụm, không cắt giữa １ + 年.
  if(t.pos==='名詞')while(content>0 && tokens[content-1].pos==='名詞' && !['非自立','代名詞','副詞可能'].includes(tokens[content-1].pos_detail_1)) {
    if(tokens[content-1].pos_detail_2==='助数詞'&&t.pos_detail_1!=='数')break;
    content--;t=tokens[content];
  }
  // Vている, Vない, Vた: lấy cả động từ gốc và các trợ động từ phía sau.
  if(t.pos==='動詞' && t.pos_detail_1==='非自立' && content>=2 && /^(て|で)$/.test(tokens[content-1].surface_form) && tokens[content-2].pos==='動詞') {
    content-=2;t=tokens[content];
  }
  while(t.pos==='動詞'&&['接尾','非自立'].includes(t.pos_detail_1)&&content>0&&['動詞','助動詞'].includes(tokens[content-1].pos)) {
    content--;t=tokens[content];
  }
  const startAt=t.start;
  const surface=sentence.slice(startAt,start);
  if(!surface || /[、。！？!?：:\n]/.test(surface))return null;
  let type=t.pos==='動詞'?'V':t.pos==='形容詞'?'Ai':t.pos_detail_1==='形容動詞語幹'?'Ana':'N';
  // Khi là từ ghép, căn cứ vào token cuối của cụm danh từ để nhận diện tính từ な.
  if(type==='N' && tokens[index]?.pos_detail_1==='形容動詞語幹')type='Ana';
  const contentEnd=t.end;
  const stem=sentence.slice(startAt,contentEnd);
  const basic=t.basic_form==='*'?stem:t.basic_form;
  // Từ dễ bị nhận nhầm thành danh từ khi tách ở giữa một từ ghép.
  const verbs={'始め':['始める','一段'],'受け入れ':['受け入れる','一段'],'耐え':['耐える','一段'],'いたし':['いたす','五段・サ行'],'忘れ':['忘れる','一段'],'飽き':['飽きる','一段'],'怒り':['怒る','五段・ラ行'],
    '咲き':['咲く','五段・カ行'],'歩き':['歩く','五段・カ行'],'考え':['考える','一段'],'洗い':['洗う','五段・ワ行'],'溶け':['溶ける','一段'],'あきらめ':['あきらめる','一段'],'疲れ':['疲れる','一段'],'つけ':['つける','一段'],'勝ち':['勝つ','五段・タ行']};
  const adjectives={'安':'安い','黒':'黒い','白':'白い'};
  const override=verbs[surface];
  if(override)return {start:startAt,surface,type:'V',stem:surface,basic:override[0],conjugation:override[1],form:'連用形',kana:tokens.slice(content,index+1).map(x=>x.reading||x.surface_form).join('').replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96))};
  if(adjectives[surface])type='Ai';
  return {start:startAt, surface, type, stem, basic:adjectives[surface]||basic, conjugation:t.conjugated_type, form:t.conjugated_form,
    kana:tokens.slice(content,index+1).map(x=>x.reading||x.surface_form).join('').replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96))};
}

kuromoji.builder({dicPath:path.join(path.dirname(require.resolve('kuromoji/package.json')),'dict')}).build((err,tokenizer)=>{
  if(err)throw err;
  let total=0;
  function rememberReading(text) {
    if(!text||readings[text])return;
    const tokens=tokenInfo(text,tokenizer);
    if(tokens.every(t=>!/[一-龯々]/.test(t.surface_form)||t.reading))readings[text]=tokens.map(t=>t.reading||t.surface_form).join('').replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96));
    for(const token of tokens)if(/[一-龯々]/.test(token.surface_form)&&token.reading) {
      const kana=token.reading.replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96));
      readings[token.surface_form]=kana;
      const leading=token.surface_form.match(/^[ぁ-ゖ]+/)?.[0]||'';
      const rest=token.surface_form.slice(leading.length), readRest=kana.startsWith(leading)?kana.slice(leading.length):kana;
      if(leading&&kana.startsWith(leading))readings[rest]=readRest;
      const trailing=rest.match(/[ぁ-ゖ]+$/)?.[0]||'';
      if(trailing&&readRest.endsWith(trailing))readings[rest.slice(0,-trailing.length)]=readRest.slice(0,-trailing.length);
    }
  }
  for(const entry of ctx.window.GUNGUN_N3_GRAMMAR.grammar) {
    rememberReading(entry.pattern);
    for(const v of entry.variants||[])rememberReading(v.pattern);
  }
  for(const set of source) {
    const numbers=set.name.match(/chương\s*(\d+)\s*bài\s*(\d+)/i);if(!numbers)continue;
    const chapter=Number(numbers[1]),lesson=Number(numbers[2]),key=`${chapter}-${lesson}`;
    for(let gi=0;gi<set.grammar.length;gi++) {
      const grammar=set.grammar[gi];
      rememberReading(grammar.pattern||grammar.structure);
      const expression=specs[key]?.[gi];
      for(let ei=0;ei<(grammar.examples||[]).length;ei++) {
        const example=grammar.examples[ei],sentence=example.kanji||'';
        const sourceReading=readingBoundaries(sentence,example.hiragana);
        const id=`${set.name}-${gi}-${ei}`;total++;
        const tokens=tokenInfo(sentence,tokenizer);
        for(const t of tokens) {rememberReading(t.surface_form);rememberReading(t.basic_form==='*'?'':t.basic_form);}
        const hits=expression?[...sentence.matchAll(new RegExp(expression,'g'))].filter(match=>tokens.some(t=>t.start===match.index||t.start<match.index&&t.end>match.index)):[];
        // Trong câu trích dẫn có Vって trước って; trong AということはBということだ
        // cần kiểm tra phần kết luận. きっと là phó từ, không phải hậu tố きる.
        const eligible=hits.filter(h=>!(/^き/.test(h[0])&&tokens.some(t=>t.start===h.index&&t.pos==='副詞')));
        let hit=chapter===1&&lesson===2&&gi!==1?eligible[0]:eligible.at(-1);
        if(!hit){missing.push({id,pattern:grammar.pattern,sentence});continue;}
        let start=hit.index,end=extendEnd(tokens,start+hit[0].length,sentence);
        let link=chooseLink(tokens,start,sentence,tokenizer);
        if(link&&sourceReading) {
          link.kana=sourceReading(link.start,start)||link.kana;
          link.stemKana=sourceReading(link.start,link.start+link.stem.length)||'';
        }
        if(link){rememberReading(link.surface);rememberReading(link.basic);}
        let negative=null;
        if(chapter===7&&lesson===2&&gi===4) {
          // ちっとも đứng đầu cụm; bẫy chia thể nằm ở vị ngữ phủ định phía sau.
          const neg=tokens.find(t=>t.start>=end&&/^(ない|なかっ|ませ|ん)$/.test(t.surface_form));
          const before=neg&&chooseLink(tokens,neg.start,sentence,tokenizer);
          if(before)negative={...before,end:extendEnd(tokens,neg.end,sentence),surface:sentence.slice(before.start,extendEnd(tokens,neg.end,sentence))};
          if(negative&&sourceReading)negative.kana=sourceReading(negative.start,negative.end)||'';
        }
        records[id]={sentence,chapter,lesson,order:gi+1,start,end,core:sentence.slice(start,end),coreKana:sourceReading?.(start,end)||tokens.filter(t=>t.start>=start&&t.end<=end).map(t=>t.reading||t.surface_form).join('').replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96)),link,...(negative?{negative}: {})};
      }
    }
  }
  const unusable=Object.entries(records).filter(([id,r])=>!r.link&&!r.negative).map(([id])=>id);
  if(process.env.GRAMMAR_MISSING_REPORT)fs.writeFileSync(path.resolve(process.env.GRAMMAR_MISSING_REPORT),JSON.stringify({missing,unusable},null,2));
  if(missing.length||unusable.length)throw new Error('Chưa tách đủ câu: '+JSON.stringify({missing,unusable}));
  Object.assign(readings,{'人':'ひと','日本':'にほん','日本人':'にほんじん','上手':'じょうず'});
  fs.writeFileSync(path.join(root,'data/ngu-phap/grammar-example-slots.js'),
    '// Tự tạo bằng tools/generate-grammar-example-slots.cjs; không tải từ điển trong trình duyệt.\nwindow.GRAMMAR_EXAMPLE_SLOTS = '+JSON.stringify({version:1,sourceHash:digest,records,readings})+';\n','utf8');
  console.log(JSON.stringify({total,matched:Object.keys(records).length,negativePredicates:Object.values(records).filter(r=>r.negative).length,missing:missing.length,unusable:unusable.length},null,2));
});
