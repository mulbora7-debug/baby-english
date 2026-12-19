// The Korean playground has its own progress. Only the narrator preferences are shared.
function localName() { return "재희"; }

(function () {
  "use strict";
  const stage = document.getElementById("play");
  const storageKey = "hangulGarden1";
  const dresses = ["분홍 리본","파란 눈꽃","노란 꽃","보라 나비","초록 장미","무지개"];
  const needs = [0,0,1,3,5,8];
  const words = [];
  hangulBooks.forEach(b => b.pages.forEach(page => words.push(page[0])));
  const lastBook = hangulBooks.length - 1;
  const music = ["beat","bunny","beat","magic","clap"];
  const actions = ["","손을 흔들어 봐!","발을 콩콩 굴러 봐!","","같이 박수를 쳐 볼까?"];
  const progress = {dress:0, stars:0, next:0, done:[], pages:[], wins:[], muted:false};
  let snapshot;
  // A restored tab can act before the storage event arrives. Apply each change
  // to the latest save, never the whole state left in a background tab.
  function save(change) {
    syncProgress();
    change();
    try {
      const raw = JSON.stringify(progress);
      localStorage.setItem(storageKey,raw);
      snapshot = raw;
    } catch (_) { /* Keep playing in memory if storage is unavailable. */ }
  }
  let book, page, game, dressingFromStory = false, auto = false, timer, midnight;
  const shape = {
    home:"M3 11L12 3L21 11V21H15V14H9V21H3Z",
    sound:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18",
    mute:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15",
    check:"M4 12L10 18L21 6",play:"M6 4L20 12L6 20Z", pause:"M8 5V19M16 5V19",
    lock:"M5 11H19V21H5ZM8 11V7a4 4 0 0 1 8 0V11",
    hanger:"M9 6a3 3 0 1 1 3 3v2L2 18V19H22V18L12 11"
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${name==="play"?"currentColor":"none"}" stroke="currentColor" stroke-width="${name==="pause"?4:2.6}" stroke-linejoin="round" stroke-linecap="round"><path d="${shape[name]}"/></svg>`;
  const img = (file, cls="") => `<img class="${cls}" draggable="false" alt="" src="art/ko-${file}.webp">`;
  const wordArt = (i,cls) => img("word"+i,cls);
  const princess = () => img("dress"+progress.dress,"princess");
  const scene = i => `style="background-image:url(art/ko-scene${i}.webp)"`;
  const button = (act,content,cls="",extra="") => `<button data-act="${act}" class="${cls}" ${extra}>${content}</button>`;
  const round = (act,name,label) => button(act,icon(name),"round",`aria-label="${label}"`);
  const sound = () => round("sound",progress.muted?"mute":"sound",progress.muted?"소리 켜기":"소리 끄기");
  const score = () => `<span class="stars" aria-label="별 ${progress.stars}개">${wordArt(26)}${progress.stars}</span>`;
  function syncProgress() {
    const {muted,stars,dress} = progress;
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw || raw===snapshot) return;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.wins)) return;
      Object.assign(progress,saved);
      snapshot = raw;
    } catch (_) { return; }
    if (muted!==progress.muted) {
      if (progress.muted) endAuto();
      updateSound();
    }
    if (stars===progress.stars && dress===progress.dress) return;
    // Keep the current page or quiz intact, even if another tab turns a page.
    if (stage.className==="shelf") return shelf(true);
    if (stage.className==="closet") return closet(dressingFromStory,true);
    const counter = stage.querySelector(".stars");
    if (counter) counter.outerHTML=score();
    const character=stage.querySelector(".princess");
    if (character) character.src="art/ko-dress"+progress.dress+".webp";
  }
  function updateSound() {
    setMuted(progress.muted);
    const control=stage.querySelector('[data-act="sound"]');
    if (control) control.outerHTML=sound();
    const toggle=stage.querySelector('[data-act="auto"]');
    if (toggle) toggle.disabled=progress.muted;
  }
  function say(...texts) {
    readLines(texts.filter(Boolean).map(t=>[t,"ko"]));
  }
  function show(view,title,content,left,right="") {
    stopSpeech();
    clearTimeout(timer);
    clearTimeout(midnight);
    // Keep the reading place through the closet, star game and its reward.
    if (view==="garden" || view==="reader") dressingFromStory=false;
    auto = false;
    stage.className = view;
    stage.innerHTML = `<header><div>${left || round("home","home","처음으로")}</div>
      <h1>${title}</h1><div>${right}${score()}${sound()}</div></header>${content}`;
  }
  function today() {
    const d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) / 86400000);
  }

  function home() {
    show("garden","재희의 한글 놀이터",`
      <div class="lawn">
        <div class="friends">
          ${button("closet",princess(),"hero",'aria-label="재희 공주 옷 바꾸기"')}
          ${button("dj",img("dj")+"<span>DJ 캣닢</span>","dj",'aria-label="DJ 캣닢과 짝짝짝!"')}
        </div>
        <div class="menu">
          ${button("shelf",wordArt(35)+"한글 동화","big pink")}
          ${button("find",'<span class="blocks"><b>가</b><b>나</b></span>글자 찾기',"big mint")}
          ${button("closet",wordArt(24)+"공주 꾸미기","big purple")}
        </div>
      </div>`, `<a href="index.html" class="round" aria-label="놀이터 선택">${icon("home")}</a>
        <a href="english.html" class="pill english" aria-label="영어 놀이터"><b>ABC</b> 영어</a>`,
      round("help","play","놀이 안내 듣기"));
  }

  function markToday() {
    clearTimeout(midnight);
    if (stage.className!=="shelf" || document.hidden) return;
    const cover=stage.querySelectorAll(".book .cover")[today()%hangulBooks.length];
    let badge=stage.querySelector(".badge");
    if (!badge) {
      badge=document.createElement("b");
      badge.className="badge";
      badge.textContent="오늘";
    }
    cover.appendChild(badge);
    const tomorrow=new Date();
    tomorrow.setHours(24,0,0,0);
    midnight=setTimeout(markToday,tomorrow.getTime()-Date.now());
  }

  function shelf(silent=false) {
    const cards = hangulBooks.map((b,i)=>{
      const completed = progress.done[i];
      const focus = [0,6,13,15,24,29,30][i];
      const cover = i===lastBook ? img("dj","cover-dj") : wordArt(focus,"cover-item");
      return button("book",`<span class="cover" ${scene(i)}>${princess()}${cover}
        ${completed?wordArt(26,"earned"):""}</span>
        <span>${b.title}</span>`,"book",`data-n="${i}"`);
    });
    show("shelf","한글 동화",`<section class="books">${cards.join("")}
      ${button("closet",icon("hanger")+"옷 갈아입기","wardrobe")}</section>`);
    markToday();
    if (!silent) say("어떤 동화를 읽어 볼까?");
  }

  function closet(fromStory,silent=false) {
    dressingFromStory = fromStory;
    show("closet","공주 꾸미기",`
      <section class="split">
        <div class="preview" ${scene(4)}>${princess()}<strong>${dresses[progress.dress]} 드레스</strong></div>
        <div class="rack">
          ${dresses.map((name,i)=>{
            const locked = progress.stars<needs[i];
            return button("wear",img("dress"+i)+`<span>${locked?icon("lock")+wordArt(26)+needs[i]:name}</span>`,
              locked?"locked":"",`data-n="${i}" aria-label="${name} 드레스${locked?", 별 "+needs[i]+"개 필요":""}" aria-pressed="${i===progress.dress}"`);
          }).join("")}
        </div>
      </section>
      <footer>${button("find",wordArt(26)+"별 모으기","pill cream")}
        ${button("dressed",wordArt(35)+(fromStory?"동화로 돌아가기":"이 옷으로 동화 보기"),"pill pink")}</footer>`);
    if (!silent) say("마음에 드는 드레스를 골라 봐!");
  }

  function wear(n) {
    syncProgress();
    const label = stage.querySelector(".preview strong");
    if (progress.stars<needs[n]) {
      label.textContent = "별 "+(needs[n]-progress.stars)+"개 더 모으면 열려요!";
      say("별을 모으면 이 옷을 입을 수 있어!");
      return;
    }
    save(()=>{ progress.dress=n; });
    label.textContent=dresses[n]+" 드레스";
    stage.querySelector(".preview img").outerHTML=princess();
    stage.querySelectorAll(".rack button").forEach((el,i)=>el.setAttribute("aria-pressed",i===n));
    fairyAudio.cue("magic");
    say(label.textContent,"이 옷을 입고 동화를 읽어 보자!");
  }

  function openBook(i) {
    syncProgress();
    book = i===undefined ? progress.next : i;
    page = progress.pages[book] || 0;
    read(page);
  }
  const autoLabel = () => auto ? icon("pause")+"멈춤" : icon("play")+"쭉 듣기";
  function endAuto() {
    clearTimeout(timer);
    if (auto) {
      auto=false;
      stage.querySelector('[data-act="auto"]').innerHTML=autoLabel();
    }
    stopSpeech();
  }
  function read(index, playAll=false) {
    const b = hangulBooks[book];
    // Wearing a dress and coming back to the same page isn't a new bookmark.
    if (index!==page) save(()=>{ progress.pages[book]=index; });
    page = index;
    const [word,line]=b.pages[page];
    const id=book*5+page;
    const art = book===lastBook ? img("dj","partner") : "";
    const caption=line.replace(word,`<mark>${word}</mark>`);
    show("reader",b.title,`
      <section class="split">
        <div class="scene${art?" concert":""}" ${scene(book)}>
          ${princess()}${art}
          ${button("word",wordArt(id),"prop",`aria-label="${word} 그림 듣기"`)}
        </div>
        <div class="paper">
          <span class="dots" aria-label="${page+1} / 5">${b.pages.map((_,j)=>`<i class="${page===j?"current":""}"></i>`).join("")}</span>
          ${button("word",word+icon("sound"),"word")}
          ${button("line",caption,"line")}
          <div>${button("line",icon("sound")+"다시 듣기","pill mint")}${button("auto",autoLabel(),"pill purple")}</div>
        </div>
      </section>
      <footer>${button("shelf",wordArt(35)+"책장","pill cream")}
        ${button("previous","이전","pill cream",page===0?"disabled":"")}
        ${button("change",icon("hanger")+"옷 바꾸기","pill purple")}
        ${button("next",page===4?"다 읽었어요":"다음","pill pink")}</footer>`);
    narrate(playAll);
  }
  function narrate(all) {
    auto = all && !progress.muted;
    const toggle=stage.querySelector('[data-act="auto"]');
    toggle.innerHTML=autoLabel();
    toggle.disabled=progress.muted;
    const [word,line]=hangulBooks[book].pages[page];
    const lines=[[line,"ko"],[word,"ko"]];
    if(book===lastBook) {
      fairyAudio.cue(music[page]);
      if (actions[page]) lines.push([actions[page],"ko"]);
    }
    readLines(lines,ok=>{
      if (!auto) return;
      if (!ok) return endAuto();
      timer=setTimeout(()=>page===4 ? reward(true) : read(page+1,true),850);
    });
  }
  function reward(story) {
    save(()=>{
      if (story) {
        progress.done[book]=true;
        progress.pages[book]=0;
        progress.next=(book+1)%hangulBooks.length;
      }
      progress.stars++;
    });
    const unlock=needs.indexOf(progress.stars);
    const message=unlock>=0 ? "새 드레스가 열렸어!" : story?"동화 끝! 이번엔 글자를 찾아볼까?":"멋져! 다음에도 같이 놀자!";
    show("reward","별을 받았어!",`
      <section class="treat">
        ${unlock>=0 ? img("dress"+unlock) : wordArt(26)}
        <div><h2>${unlock>=0?dresses[unlock]+" 드레스":story?"끝까지 읽었어요!":"모두 찾았어요!"}</h2>
          ${button("closet",icon("hanger")+(unlock>=0?"새 옷 입어 보기":"공주 꾸미기"),"pill purple")}
          ${button(story||game.fromBook?"practice":"find",story?"이야기 글자 찾기":"한 번 더","pill mint")}
          ${button(dressingFromStory?"dressed":"another",wordArt(35)+(dressingFromStory?"동화로 돌아가기":"다음 동화"),"pill pink")}
        </div>
      </section>`);
    fairyAudio.cue("finish");
    say("별을 받았어!",message);
  }

  // Repeat three daily words; extra rounds revisit the same words with fewer clues.
  function find(fromBook=false) {
    const base=fromBook ? book*5 : (today()*3)%words.length;
    const targets=Array.from({length:fromBook?5:3},(_,i)=>(base+i)%words.length);
    game = {targets,index:0,fromBook};
    ask();
  }
  function ask() {
    const n=game.targets[game.index];
    const level=Math.min(2,progress.wins[n]||0);
    const choices=[n];
    while (choices.length < (level===2?3:2)) {
      const other=Math.floor(Math.random()*words.length);
      if (!choices.includes(other)) choices.push(other);
    }
    const pos=Math.floor(Math.random()*choices.length);
    [choices[pos],choices[0]]=[choices[0],choices[pos]];
    game.n=n;
    game.level=level;
    game.solved=false;
    game.hint=false;
    const question=["그림을 찾아봐!","똑같은 글자를 찾아봐!","이번엔 그림 없이 찾아볼까?"][level];
    game.question=question;
    show("find","글자 찾기",`
      <section class="playfield">
        ${button("hear",`<span>${question}</span><b>${words[n]}</b>${icon("sound")}`,"target")}
        <div class="choices level${level}">
          ${choices.map(i=>button("choose",wordArt(i)+`<span>${words[i]}</span>`,"",`data-n="${i}"`)).join("")}
        </div>
      </section>
      <footer><strong>${game.index+1} / ${game.targets.length}</strong>
        ${button("hint","도와줘요","pill cream")}
        ${button("advance",game.index+1===game.targets.length?"별 받기":"다음","pill pink","disabled")}</footer>`);
    say(question,words[n]);
  }
  function hint() {
    if (game.solved) return;
    game.hint=true;
    const answer=stage.querySelector(`.choices [data-n="${game.n}"]`);
    answer.classList.add("hint");
    stage.querySelector(".choices").classList.add("reveal");
    say("여기 있네! 한 번 더 눌러 봐.",words[game.n]);
  }
  function choose(el,n) {
    if (game.solved) return;
    if (n!==game.n) return hint();
    game.solved=true;
    if (!game.hint) save(()=>{
      progress.wins[n]=Math.max(progress.wins[n]||0,Math.min(2,game.level+1));
    });
    stage.querySelector(".choices").classList.add("reveal");
    el.classList.add("correct");
    const praise=["참 잘했어!","그래, 바로 이거야!","딩동댕!"][game.index%3];
    stage.querySelector(".target span").textContent=praise;
    stage.querySelector('[data-act="advance"]').disabled=false;
    stage.querySelector('[data-act="hint"]').disabled=true;
    fairyAudio.cue("star");
    say(praise,words[n]);
  }

  const handlers = {
    home,shelf:()=>shelf(), help:()=>say("한글 동화, 글자 찾기, 공주 꾸미기! 뭘 해 볼까?"),
    dj:()=>openBook(lastBook), book:(el,n)=>openBook(n),
    another:()=>openBook(), closet:()=>closet(dressingFromStory),change:()=>closet(true),
    dressed:()=>dressingFromStory ? read(page) : openBook(),
    wear:(el,n)=>wear(n), line:()=>narrate(false), auto:()=>narrate(true),
    word:()=>{
      const w=hangulBooks[book].pages[page][0];
      fairyAudio.cue(book===lastBook?music[page]:"bunny");
      say(w);
      const prop=stage.querySelector(".prop");
      prop.classList.remove("hop");
      void prop.offsetWidth;
      prop.classList.add("hop");
    },
    previous:()=>read(page-1), next:()=>page===4?reward(true):read(page+1),
    find:()=>find(), practice:()=>find(true), hint,choose,
    hear:()=>game.solved?say(words[game.n]):say(game.question,words[game.n]),
    advance:()=>++game.index===game.targets.length?reward(false):ask(),
    sound:()=>{
      const muted=!progress.muted;
      save(()=>{ progress.muted=muted; });
      updateSound();
      if (!progress.muted) say("소리가 켜졌어!");
    }
  };
  stage.addEventListener("click",event=>{
    const el=event.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const act=el.dataset.act;
    const pause=auto && act==="auto";
    endAuto();
    if (!pause) handlers[act](el,Number(el.dataset.n));
  });
  function resize() {
    const viewport=window.visualViewport;
    const h=viewport && viewport.scale===1 ? viewport.height : window.innerHeight;
    document.documentElement.style.setProperty("--height",Math.floor(h)+"px");
  }
  resize();
  window.addEventListener("resize",resize);
  if(window.visualViewport) window.visualViewport.addEventListener("resize",resize);
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden) endAuto();
    markToday();
  });
  window.addEventListener("pagehide",endAuto);
  window.addEventListener("storage",event=>{ if (event.key===storageKey) syncProgress(); });
  window.addEventListener("pageshow",syncProgress);
  syncProgress();
  setMuted(progress.muted);
  home();
})();
