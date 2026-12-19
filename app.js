const shelf = [
  ["snowy","재희공주의 스노위를 찾아라!","Where’s Snowy?"],
  ["rhythm","재희공주와 DJ 캣닢의 음악회","DJ Catnip’s Concert"],
  ["astronaut","우주비행사 재희","Space Adventure"],
  ["cinderella","재희 신데렐라","Cinderella"],
  ["snowwhite","재희 백설공주","Snow White"],
  ["mermaid","재희 인어공주","The Little Mermaid"],
  ["rapunzel","라푼젤 재희 공주","Rapunzel"],
  ["dinosaur","공룡 탐험가 재희 공주","Dinosaur Adventure"],
  ["president","대통령 재희 공주","President Jaehee"],
  ["lawyer","변호사 재희 공주","Lawyer Jaehee"],
  ["clinic","재희 의사 선생님","Doctor Jaehee"],
  ["doctor","재희의 장난감 병원","Jaehee’s Toy Clinic"],
  ["sleepingBeauty","잠자는 숲속의 재희 공주","Sleeping Beauty"],
  ["ballerina","발레리나 재희 공주","Ballerina Princess"],
  ["mealtime",stories.mealtime.title,"I Can Feed Myself!"],
  ["brushing",stories.brushing.title,"I Can Brush My Teeth!"]
];
// Keep the two everyday routines together, one left tap from the first shelf.
const shelves = [];
for (let i=0; i<shelf.length;) {
  const books = shelf.slice(i,i+(shelf.length-i===4 ? 2 : 3));
  shelves.push(books);
  i += books.length;
}
const decks = {};
shelf.forEach(([key]) => {
  decks[key] = [];
  stories[key].scenes.forEach((item, i) => {
    item.words = [{key, en:item.word, ko:item.wordKo, emoji:item.wordEmoji}];
    const extra = extraWords[key][i+1];
    if (extra) item.words.push({key, en:extra[0], ko:extra[1], emoji:extra[2]});
    decks[key].push(...item.words);
  });
});

const stage = document.getElementById("screen");
const $ = selector => stage.querySelector(selector);
const state = {page:0, book:0, chapter:0, view:"home", auto:null};
function bookKey(){ return shelf[state.book][0]; }
function scenes(){ return stories[bookKey()].scenes; }
function current(){ return scenes()[state.chapter]; }
function retrieve(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key,JSON.stringify(value)); return true; } catch (_) { return false; }
}
// Only the local device knows the optional prefix. Never put it in markup or URLs.
function localName() {
  const prefix = retrieve("storyPrefix");
  return typeof prefix==="string" && /^[가-힣]{1,2}$/.test(prefix) ? prefix+"재희" : "재희";
}
function storyLine(item) {
  return state.chapter===0 && !["cinderella","snowwhite","mermaid","sleepingBeauty","ballerina","doctor"].includes(bookKey())
    ? item.ko.replace("재희",localName()) : item.ko;
}

// Import the old "furthest chapter" once. New stars belong to individual chapters.
const legacy = retrieve("fairyEnglishProgressV2") || {};
const saved = retrieve("fairyStars") || {};
const stars = {};
shelf.forEach(([key]) => {
  stars[key] = stories[key].scenes.map((_,i) => Array.isArray(saved[key]) ? !!saved[key][i] : i < legacy[key]);
});
const count = key => stars[key].filter(Boolean).length;
// Awards are cumulative, even when an older tab is still open.
function mergeStars() {
  const latest = retrieve("fairyStars") || {};
  shelf.forEach(([key]) => {
    if (Array.isArray(latest[key])) {
      stars[key] = stars[key].map((got,i) => got || !!latest[key][i]);
    }
  });
}
const bookmarks = {};
function remember(index) {
  const key = bookKey();
  bookmarks[key] = {index, unsaved:!save("fairyPage:"+key,index)};
}
function storedPage(key) {
  const index = retrieve("fairyPage:"+key);
  if (Array.isArray(stars[key]) && Number.isInteger(index) && index>=0 && index<stars[key].length) return index;
}
function resumeAt() {
  const key = bookKey();
  const local = bookmarks[key];
  // Storage may still return an older page after a failed write.
  if (local && local.unsaved) return local.index;
  const index = storedPage(key);
  if (index!==undefined) return index;
  if (local) return local.index;
  // Before the first visit after the update, keep the old starting point.
  const next = stars[bookKey()].indexOf(false);
  return next < 0 ? 0 : next;
}
let muted = retrieve("fairyMuted") === true;
setMuted(muted);
function shuffle(values) {
  const copy = values.slice();
  for (let i = copy.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}

const paths = {
  play: '<path fill="currentColor" stroke="none" d="M6 4Q6 1 9 3L21 10Q24 12 21 14L9 21Q6 23 6 20Z"/>',
  pause:'<path stroke-width="5" d="M8 5v14M16 5v14"/>',
  left:'<path stroke-width="4" d="M15 5l-7 7 7 7"/>',
  right:'<path stroke-width="4" d="M9 5l7 7-7 7"/>',
  home:'<path d="M2 11l10-9 10 9M4 10v10q0 1 1 1h4v-7h6v7h4q1 0 1-1V10"/>',
  sound:'<path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2z"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/>',
  mute:'<path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2z"/><path d="M16 9l6 6m-6 0l6-6"/>',
  gear:'<path fill="currentColor" fill-rule="evenodd" stroke-width="1" d="M10 1h4l.8 3 2 .8 2.7-1.3 2.5 3.8-2 2.2.4 2.3 2.3 1.8-1.4 4.2-3-.2-1.8 1.6-.1 2.8H8l-.4-2.9-1.7-1.6-3 .3-1.5-4.2L4 11.7l.3-2.2-2-2.2 2.5-3.8 2.6 1.3 2-.8zM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/>',
  star:'<path fill="#ffcf36" stroke="#f39a25" stroke-width="1.4" d="M10 3q2-4 4 0l2 4.5 5 .7q4 .5 1 3.5l-3.8 3.5.8 5q.6 3.7-2.8 1.8L12 19.7 7.8 22q-3.4 1.9-2.8-1.8l.8-5L2 11.7Q-1 8.7 3 8.2l5-.7Z"/><path d="M11 6l-1.3 2.7-3 .5" stroke="#fff6b3" stroke-width="1.8"/>',
  spark:'<path stroke="#fff6be" stroke-width=".7" fill="#ffd450" d="M12 1Q13 10 21 12Q13 13 12 23Q11 13 3 12Q11 10 12 1"/>',
  talk:'<path d="M5 18C-3 10 4 3 12 3c13 0 14 16 0 16H9l-5 3z"/><path d="M8 11h.1m4 0h.1m4 0h.1"/>',
  find:'<circle cx="10" cy="10" r="7"/><path stroke-width="4" d="M15 15l6 6"/>',
  note:'<path d="M10 17V5l11-2v12M10 9l11-2"/><ellipse cx="6.6" cy="18" rx="3.6" ry="2.8" fill="currentColor"/><ellipse cx="17.6" cy="16" rx="3.6" ry="2.8" fill="currentColor"/>',
  cards:'<g stroke-width="1.3" stroke="#a34a94"><rect x="3" y="4" width="12" height="16" rx="2.5" fill="#aa83ff" transform="rotate(-17 9 12)"/><g transform="rotate(13 15 12)"><rect x="9" y="3" width="13" height="18" rx="2.5" fill="#ff7cac"/><path d="M15.5 16C4 7 16 6 15.5 10C16 6 26 7 15.5 16" fill="white" stroke="none"/></g></g>'
};
function icon(name) {
  return `<svg aria-hidden="true" class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
function button(action,label,inside,style="") {
  return `<button class="${style}" aria-label="${label}" data-do="${action}">${inside}</button>`;
}
function round(action,label,symbol) {
  return button(action,label,icon(symbol),"round");
}
function soundButton() {
  return round("sound",muted?"소리 켜기":"소리 끄기",muted?"mute":"sound");
}
function header(title,back="home",progress="") {
  const goBack = back==="home" ? "" : round(back,back==="library"?"목차":"이야기","left");
  return `<header><div>${round("home","처음으로","home")}${goBack}</div><h1>${title}</h1><div>${progress?`<span class="meter">${progress}</span>`:""}${soundButton()}</div></header>`;
}
function show(view,html) {
  clearTimeout(waiting);
  stopSpeech();
  state.view = view;
  state.auto = null;
  stage.className = view;
  stage.innerHTML = html;
}
function picturePath(i) { return `art/${bookKey()}-${i}.webp`; }
// Use the object's actual colour in the story for colour questions and games.
// Each entry selects a square detail from an existing 360 x 318 illustration.
const details = {
  snowy: {"🦋":["snowy-2",370,97,3]},
  doctor: {"🦆":["doctor-7",340,41,63]},
  rapunzel: {"🐦":["rapunzel-1",219,4,5]},
  sleepingBeauty: {"🐦":["rapunzel-1",219,4,5],"🛞":["sleepingBeauty-3",220,100,50]},
  dinosaur: {"🪁":["dinosaur-4",290,91,0],"🎀":["dinosaur-6",230,87,75]},
  lawyer: {"⚽":["lawyer-1",320,50,87]},
  president: {"🛝":["president-6",221,26,29]},
  mealtime: {"🦆":["mealtime-1",416,52,85]}
};
function storyPicture(key,emoji) {
  if (emoji==="🪥") return `<span class="pink-brush">${picture(emoji)}</span>`;
  const detail = details[key] && details[key][emoji];
  if (!detail) return picture(emoji);
  const [file,size,x,y] = detail;
  return `<i class="pic detail" aria-hidden="true" style="background:url(art/${file}.webp) no-repeat ${x}% ${y}% / ${size}%"></i>`;
}
function wordPicture(word) {
  return word.en==="coach"
    ? '<img class="coach" alt="" src="art/cinderella-3.webp">'
    : storyPicture(word.key,word.emoji);
}
function goHome() {
  const total = shelf.reduce((sum,[key])=>sum+count(key),0);
  const page = shelves[state.page];
  const books = page.map(book=>{
    const [key,title,en] = book;
    const n = count(key);
    return `<button class="book ${key}" data-do="book" data-i="${shelf.indexOf(book)}">
      <span class="cover"><img alt="" draggable="false" src="art/${key}.webp">${n ? `<span class="earned">${icon("star")}${n}</span>` : ""}</span>
      <span class="book-title"><span>${title}<small lang="en">${en}</small></span><i>${icon("play")}</i></span>
    </button>`;
  }).join("");
  const surprise = page.length===2 ? button("surprise","아무 책이나 열기",icon("star")+"깜짝 동화!","book surprise") : "";
  show("home",`<header>
      <div><a class="round entrance" href="index.html" aria-label="놀이터 선택">${icon("home")}</a>
      ${button("stars","내 별 모음",`${icon("star")}${total} <small>/ ${shelf.length*10}</small>`,"score")}</div>
      <h1>${icon("spark")} <span class="title-name">재희</span>의 동화 놀이터 ${icon("spark")}</h1>
      <div>${soundButton()}${round("settings","목소리와 속도","gear")}</div>
    </header>
    <div class="shelf">${round("prevShelf","이전 책장","left")}${books}${surprise}${round("nextShelf","다음 책장","right")}</div>
    <nav aria-label="책장">${shelves.map((_,i)=>`<button data-do="shelf" data-i="${i}" aria-label="${i+1}번 책장" aria-pressed="${state.page===i}"><i></i></button>`).join("")}</nav>
    <div class="daily">${button("daily","오늘의 짝꿍 찾기",`${icon("cards")} 오늘의 짝꿍 찾기 ${icon("right")}`,"gold")}
      <a class="hangul-link pink" href="hangul.html"><b>가</b>한글 놀이터</a></div>`);
  $(".title-name").textContent = localName();
}
function turnShelf(n) {
  const pages = shelves.length;
  state.page = (n+pages)%pages;
  goHome();
  fairyAudio.cue("tap");
}
function showStars() {
  const page = shelves[state.page];
  show("album",`${header("내가 모은 별")}<div class="collection${page.length===2?" duo":""}">${page.map(([key,title],i)=>`
    <button data-do="book" data-i="${shelf.indexOf(page[i])}">
      <img src="art/${key}${count(key)===10?"-10":""}.webp" alt="">
      <span>${title}<span class="constellation">${stars[key].map(got=>`<i class="${got?"lit":""}">${icon("star")}</i>`).join("")}</span></span>
    </button>`).join("")}</div><footer>${round("albumPrev","이전 별","left")}<span>그림을 눌러 별을 모아 봐!</span>${round("albumNext","다음 별","right")}</footer>`);
}

function library() {
  const key = bookKey();
  const next = resumeAt();
  const title = shelf[state.book][1];
  show("library",`${header(title,"home",icon("star")+count(key)+"/10")}
    <div class="chapters">${scenes().map((item,i)=>`
      <button data-do="chapter" data-i="${i}" class="chapter ${i===next?"bookmark":""}">
        <span class="thumb"><img src="${picturePath(i)}" alt=""><b>${i+1}</b>${stars[key][i]?icon("star"):""}</span>
        <span>${item.title}</span>
      </button>`).join("")}</div>
    <footer>
      <button class="pink" data-do="chapter" data-i="${next}">${icon("play")}${next?"이어서":"시작하기"}</button>
      <button data-do="readEn" aria-label="영어 먼저 전체 듣기" ${muted?"disabled":""}>${icon("sound")}영어 먼저</button>
      <button data-do="readKo" aria-label="한국어 먼저 전체 듣기" ${muted?"disabled":""}>${icon("sound")}한국어 먼저</button>
      <button class="gold" data-do="practice">${icon("find")}단어 놀이</button>
    </footer>`);
}
function langs(en,ko) {
  return `<div class="langs">
    <button class="purple" data-do="${en}">${icon("sound")}영어 → 한국어</button>
    <button class="peach" data-do="${ko}">${icon("sound")}한국어 → 영어</button>
  </div>`;
}
function chapter(index, auto="") {
  state.chapter = index;
  remember(index);
  const item = current();
  const last = index===scenes().length-1;
  show("reader",`${header(item.title,"library",`${index+1} / ${scenes().length}`)}
    <div class="page">
      <button class="painting" aria-label="장면 다시 듣기" data-do="both"><img src="${picturePath(index)}" alt="${item.title}">${icon("sound")}</button>
      <div class="text-box">
        <div><p lang="en">${item.en}</p><p class="story-ko"></p></div>
        ${langs("en","ko")}
        <div class="vocab">${item.words.map((w,i)=>`
          <button data-do="word" data-i="${i}"><i>${wordPicture(w)}</i><span lang="en">${w.en}<small lang="ko">${w.ko}</small></span></button>`).join("")}
        </div>
      </div>
    </div>
    <footer>
      ${button(index?"previous":"library",index?"이전 장":"목차",icon("left")+(index?"이전":"목차"))}
      ${button("talk","대화하기",icon("talk")+"대화하기","pink")}
      ${button("quiz","그림 찾기",icon("find")+"그림 찾기","gold")}
      ${button(last?"library":"next",last?"목차":"다음 장",(last?"목차":"다음")+icon("right"))}
    </footer>`);
  $(".story-ko").textContent = storyLine(item);
  if (!auto) {
    if (!muted) readChapter(firstLanguage);
    return;
  }
  state.auto = {lang:auto, button:$('[data-do="'+auto+'"]'), paused:true};
  resumeBook();
}
function resumeBook() {
  const run = state.auto;
  if (!run || !run.paused || muted) return;
  run.paused = false;
  run.button.dataset.do = "pause";
  run.button.innerHTML = icon("pause")+"멈춤";
  if (run.next) return chapter(state.chapter+1,run.lang);
  run.pause = readChapter(run.lang,ok=>{
    if (state.auto!==run || run.paused) return;
    if (!ok || state.chapter===scenes().length-1) {
      run.button.dataset.do = run.lang;
      run.button.innerHTML = icon("sound")+(run.lang==="en"?"영어 → 한국어":"한국어 → 영어");
      state.auto = null;
      if (ok) remember(0);
      return;
    }
    run.next = true;
    waiting = setTimeout(()=>chapter(state.chapter+1,run.lang),650);
  },run.position);
}
function pauseBook() {
  const run = state.auto;
  if (!run || run.paused) return;
  clearTimeout(waiting);
  run.paused = true;
  if (!run.next && run.pause) run.position = run.pause();
  run.button.dataset.do = "resume";
  run.button.innerHTML = icon("play")+"이어 듣기";
}
let firstLanguage = retrieve("storyFirst") === "ko" ? "ko" : "en";
function setLanguage(lang) {
  if (firstLanguage===lang) return;
  firstLanguage = lang;
  save("storyFirst",lang);
}
function both(en,ko,done,lang=firstLanguage,position) {
  const lines = [[en,"en"],[ko,"ko"]];
  return readLines(lang==="ko" ? lines.reverse() : lines,done,position);
}
function readChapter(lang,done,position) {
  setLanguage(lang);
  return both(current().en,storyLine(current()),done,lang,position);
}
function ask(lang) {
  setLanguage(lang);
  both(current().ask,lines()[0]);
}
function sayWord(word,lang) { both(word.en,word.ko,null,lang); }

function lines(){ return conversations[bookKey()][state.chapter]; }
function talk() {
  const item = current();
  const [ask,ko,emoji,other,alt,second] = lines();
  show("conversation",`${header("어떻게 대답할까?","back",`${state.chapter+1} / 10`)}
    <div class="question">
      <img src="${picturePath(state.chapter)}" alt="">
      <div><p lang="en">${item.ask}</p><p>${ask}</p></div>
      ${langs("questionEn","questionKo")}
    </div>
    <div class="answers">${[[emoji,item.reply,ko],[second,other,alt]].map(([face,en,kr],i)=>`
      <button data-do="answer" data-i="${i}"><i>${storyPicture(bookKey(),face)}</i><span lang="en">${en}<small lang="ko">${kr}</small></span></button>`).join("")}
    </div>
    <footer><span role="status">하나를 골라 따라 말해 봐!</span><button data-do="quiz" class="gold">${icon("find")}그림 찾기</button></footer>`);
  both(item.ask,ask);
}
function answer(i,el) {
  const data = lines();
  const response = data[6+i];
  const en = i ? data[3] : current().reply;
  const ko = i ? data[4] : data[1];
  const previous = $(".selected");
  if (previous) previous.classList.remove("selected");
  el.classList.add("selected");
  $("footer span").textContent = response;
  const sounds = {
    rhythm:["magic","beat","clap","beat","tap","beat","magic","star","magic","clap"],
    rapunzel:{6:"slide"}, astronaut:{3:"rocket",4:"magic"}, snowy:{2:"bunny",7:"magic",8:"bunny"},
    dinosaur:{3:"bunny",7:"magic"}, president:{8:"slide"}, lawyer:{2:"tap",3:"tap",8:"bunny"},
    mealtime:{1:"bunny",4:"star",6:"bunny",9:"magic"}, brushing:{1:"star",6:"bunny",9:"magic"}
  };
  const cues = sounds[bookKey()];
  fairyAudio.cue(cues && cues[state.chapter] || "tap");
  const reply = [[en,"en"],[ko,"ko"]];
  if (firstLanguage==="ko") reply.reverse();
  readLines(reply.concat([[response,"ko"]]));
}

let game, waiting;
function startGame(words,kind) {
  const cards = shuffle(words);
  if (kind==="all") {
    const key = "firstWord:"+bookKey();
    if (retrieve(key)===cards[0].en) [cards[0],cards[1]]=[cards[1],cards[0]];
    save(key,cards[0].en);
  }
  game = {kind,cards,index:0,missed:new Set()};
  question();
}
function question() {
  const {cards,kind,index} = game;
  const word = cards[index];
  const choices = [word];
  for (const w of shuffle(decks[bookKey()])) {
    if (!choices.some(c=>c.en===w.en || c.emoji===w.emoji || c.ko===w.ko)) choices.push(w);
    if (choices.length===3) break;
  }
  game.choices = shuffle(choices);
  game.solved = false;
  const letter = word.en[0].toUpperCase();
  const chapterGame = kind==="chapter";
  const next = index+1<cards.length ? "다음 단어" : !chapterGame ? "결과 보기" : state.chapter===9 ? "마침" : "다음 장";
  show("quiz",`${header("그림을 찾아봐!",chapterGame?"back":"library",`${index+1} / ${cards.length}`)}
    <div class="prompt">
      <button data-do="hear" lang="en">${icon("sound")}${word.en}</button>
      <button data-do="hint" class="peach">${icon("sound")}한국어</button>
      <button data-do="chant" class="purple">${icon("note")}${letter}, ${letter}!</button>
    </div>
    <div class="choices">${game.choices.map((w,i)=>`
      <button data-do="choice" data-i="${i}" aria-label="${w.ko}">
        <i>${wordPicture(w)}</i><span lang="en">${w.en}</span>
      </button>`).join("")}</div>
    <footer><span role="status">잘 듣고 그림을 콕!</span>
      <button class="pink" data-do="advance" disabled>${next} ${icon("right")}</button>
    </footer>`);
  sayWord(word);
}
function choose(i,el) {
  const word = game.choices[i];
  const target = game.cards[game.index];
  sayWord(word);
  if (game.solved) return;
  if (target!==word) {
    game.missed.add(target);
    el.classList.add("dim");
    $("footer span").textContent = word.ko+"! 이번엔 "+target.ko+" 그림을 찾아봐!";
    return;
  }
  game.solved = true;
  el.classList.add("win");
  el.insertAdjacentHTML("beforeend",icon("star"));
  fairyAudio.cue("star");
  const complete = game.kind==="chapter" && game.index===game.cards.length-1;
  if (complete) mergeStars();
  const first = complete && !stars[bookKey()][state.chapter];
  $("footer span").textContent = (first?"별을 모았어! ":"맞았어! ")+word.en+" · "+word.ko;
  $("footer button").disabled = false;
  if (first) {
    stars[bookKey()][state.chapter]=true;
    save("fairyStars",stars);
  }
}
function advance() {
  if (!game.solved) return;
  if (++game.index<game.cards.length) return question();
  if (game.kind==="chapter" && state.chapter<9) return chapter(state.chapter+1);
  const story = game.kind==="chapter";
  if (story) remember(0);
  const missed = game.missed.size;
  show("result",`<div class="reward">
    <img src="${picturePath(10)}" alt="">
    <h2>${story?"마지막 장까지 왔어!":`${game.cards.length}개 모두 찾았어!`}</h2>
    <footer>
      <button data-do="library">${icon("left")}목차</button>
      ${missed ? `<button class="gold" data-do="review">다시 연습 ${missed}개</button>`:""}
      <button class="pink" data-do="${story?"home":"practice"}">${story?"다른 동화":"한 번 더!"}${icon("right")}</button>
    </footer></div>`);
  fairyAudio.cue("finish");
}

// Rotate three distinct pictures at local midnight, with a new layout on replay.
let memory;
function daily() {
  const today = new Date();
  const day = Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000);
  const pool = [];
  shelf.forEach(([key])=>decks[key].forEach(w=>{
    if (!pool.some(x=>x.emoji===w.emoji || x.en===w.en)) pool.push(w);
  }));
  const set = [0,1,2].map(i=>pool[(day*3+i)%pool.length]);
  memory = {words:shuffle(set.concat(set)), first:null, found:0, lock:false};
  show("memory",`${header("오늘의 짝꿍 찾기","home","0 / 3")}
    <div class="pairs">${memory.words.map((w,i)=>`
      <button data-do="flip" aria-label="${i+1}번 카드" data-i="${i}">${icon("star")}</button>`).join("")}</div>
    <footer><span role="status">같은 그림 두 장을 찾아봐!</span>
      <button data-do="daily" class="gold">다시 섞기</button></footer>`);
}
function flip(el,i) {
  if (memory.lock || el.classList.contains("open")) return;
  const word = memory.words[i];
  el.innerHTML = `<i>${wordPicture(word)}</i><span lang="en">${word.en}</span>`;
  el.classList.add("open");
  el.setAttribute("aria-label",word.ko);
  sayWord(word);
  const first = memory.first;
  memory.first = null;
  if (!first) {
    memory.first = el;
    $("footer span").textContent = word.en+" · "+word.ko;
    return;
  }
  if (memory.words[+first.dataset.i]!==word) {
    memory.lock = true;
    $("footer span").textContent = word.ko+"! 짝꿍은 어디 있을까?";
    waiting = setTimeout(()=>{
      [el,first].forEach(card=>{
        card.innerHTML = icon("star");
        card.classList.remove("open");
        card.setAttribute("aria-label",(+card.dataset.i+1)+"번 카드");
      });
      memory.lock = false;
    },1100);
    return;
  }
  const all = ++memory.found===3;
  [el,first].forEach(card=>card.classList.add("win"));
  $(".meter").textContent = memory.found+" / 3";
  $("footer span").textContent = all?"짝꿍을 모두 찾았어!":"짝꿍이야! "+word.en+" · "+word.ko;
  fairyAudio.cue(all?"finish":"star");
}

function openBook(i) {
  state.book = i;
  state.page = shelves.findIndex(page=>page.includes(shelf[i]));
  library();
  fairyAudio.cue("tap");
}
function toggleSound(el) {
  muted = !muted;
  setMuted(muted);
  save("fairyMuted",muted);
  el.outerHTML = soundButton();
  stage.querySelectorAll('[data-do="readEn"],[data-do="readKo"],[data-do="resume"]').forEach(b=>{b.disabled=muted;});
  if (!muted) fairyAudio.cue("tap");
}
const actions = {
  home:goHome, stars:showStars, settings:voiceSettings, sound:toggleSound,
  nextShelf:()=>turnShelf(state.page+1), prevShelf:()=>turnShelf(state.page-1),
  albumNext:()=>{turnShelf(state.page+1);showStars();},
  albumPrev:()=>{turnShelf(state.page-1);showStars();},
  shelf:(_,i)=>turnShelf(i), book:(_,i)=>openBook(i),
  surprise:()=>openBook(Math.floor(Math.random()*shelf.length)),
  library, chapter:(_,i)=>chapter(i), pause:pauseBook, resume:resumeBook,
  readEn:()=>chapter(0,"en"), readKo:()=>chapter(0,"ko"),
  previous:()=>chapter(state.chapter-1), next:()=>chapter(state.chapter+1),
  back:()=>chapter(state.chapter),
  en:()=>readChapter("en"), ko:()=>readChapter("ko"),
  both:()=>both(current().en,storyLine(current())),
  word:(_,i)=>sayWord(current().words[i]),
  talk, answer:(el,i)=>answer(i,el),
  questionEn:()=>ask("en"), questionKo:()=>ask("ko"),
  quiz:()=>startGame(current().words,"chapter"),
  practice:()=>startGame(decks[bookKey()],"all"),
  review:()=>startGame(Array.from(game.missed),"review"),
  choice:(el,i)=>choose(i,el), advance,
  hear:()=>sayWord(game.cards[game.index],"en"),
  hint:()=>sayWord(game.cards[game.index],"ko"),
  chant:()=>{
    const word = game.cards[game.index].en;
    const letter = word[0].toUpperCase();
    speak(`${letter}, ${letter}, ${word}!`);
  },
  daily, flip
};
stage.addEventListener("click",event=>{
  const el = event.target.closest("button[data-do]");
  if (!el || el.disabled) return;
  const action = el.dataset.do;
  if (action!=="pause" && action!=="resume") pauseBook();
  actions[action](el,Number(el.dataset.i));
});
let startTouch;
stage.addEventListener("touchstart",e=>{
  startTouch = state.view==="home" && e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
stage.addEventListener("touchend",e=>{
  if (!startTouch || state.view!=="home") return;
  const dx = e.changedTouches[0].clientX-startTouch.clientX;
  const dy = e.changedTouches[0].clientY-startTouch.clientY;
  startTouch = null;
  if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) turnShelf(state.page+(dx<0?1:-1));
},{passive:true});
function syncHeight() {
  const viewport = window.visualViewport;
  const height = viewport && viewport.scale===1 ? viewport.height : window.innerHeight;
  document.documentElement.style.setProperty("--vh",Math.floor(height)/100+"px");
}
syncHeight();
window.addEventListener("resize",syncHeight,{passive:true});
window.addEventListener("storage",event=>{
  if (event.key==="fairyStars") {
    mergeStars();
    if (state.view==="home") goHome();
    if (state.view==="album") showStars();
    if (state.view==="library") library();
  } else if (event.key && event.key.startsWith("fairyPage:")) {
    const key = event.key.slice("fairyPage:".length);
    const index = storedPage(key);
    if (index===undefined) return;
    bookmarks[key] = {index, unsaved:false};
    if (key===bookKey() && state.view==="library") library();
  }
});
if (window.visualViewport) window.visualViewport.addEventListener("resize",syncHeight,{passive:true});
document.addEventListener("visibilitychange",()=>{
  if (document.hidden) { pauseBook(); stopSpeech(); }
});
goHome();
