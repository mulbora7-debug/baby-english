const scene = (title, emoji, en, ko, word, wordKo, wordEmoji, ask, reply) => ({
  title, emoji, en, ko, word, wordKo, wordEmoji, ask, reply
});

const stories = {
  cinderella: {
    title: "재희신데렐라", emoji: "👗", theme: "rose", tagline: "친절한 마음과 반짝이는 무도회",
    scenes: [
      scene("친절한 재희신데렐라","🧹","Jaehee Cinderella is kind. She helps every day.","재희신데렐라는 친절해요. 매일 즐겁게 도와줘요.","help","돕다","🤝","Can you help?","I can help!"),
      scene("반짝이는 초대장","💌","A shiny invitation arrives for the royal ball.","왕궁 무도회에서 온 반짝이는 초대장이 도착해요.","invitation","초대장","💌","What is this?","It is an invitation!"),
      scene("다정한 요정","🪄","A kind fairy comes with a sparkling wand.","다정한 요정이 반짝이는 지팡이를 들고 와요.","fairy","요정","🧚","Who is she?","She is a fairy!"),
      scene("호박 마차","🎃","The pumpkin turns into a beautiful coach.","호박이 아름다운 마차로 변해요.","coach","마차","🎃","What is it?","It is a coach!"),
      scene("파란 드레스","👗","Jaehee wears a blue dress and glass shoes.","재희신데렐라는 파란 드레스와 유리구두를 신어요.","dress","드레스","👗","What color is it?","It is blue!"),
      scene("즐거운 춤","💃","Music plays, and Jaehee dances at the ball.","음악이 흐르고 재희신데렐라는 무도회에서 춤을 춰요.","dance","춤추다","💃","Shall we dance?","Let's dance!"),
      scene("열두 시 종소리","🕛","The clock rings twelve. It is time to go.","시계가 열두 번 울려요. 이제 갈 시간이에요.","clock","시계","🕛","What time is it?","It is time to go!"),
      scene("작은 유리구두","👠","Jaehee runs home and leaves one glass shoe.","재희신데렐라는 집으로 달리다가 유리구두 한 짝을 남겨요.","shoe","신발","👠","What did she leave?","My shoe!"),
      scene("구두의 주인","🔎","The prince searches everywhere for the shoe's owner.","왕자는 구두의 주인을 찾으러 여기저기 다녀요.","find","찾다","🔎","Is this yours?","Yes, it is mine!"),
      scene("행복한 축하","🏰","The shoe fits. Everyone celebrates together.","유리구두가 꼭 맞아요. 모두 함께 행복하게 축하해요.","happy","행복한","😊","How do you feel?","I am happy!")
    ]
  },
  snowwhite: {
    title: "재희백설공주", emoji: "🍎", theme: "berry", tagline: "숲속 친구들과 함께하는 용기 이야기",
    scenes: [
      scene("마법 거울","🪞","The queen sees Jaehee Snow White in a magic mirror.","왕비가 마법 거울 속에서 재희백설공주를 봐요.","mirror","거울","🪞","What do you see?","I see a mirror!"),
      scene("용감한 숲길","🌲","Jaehee walks bravely through the green forest.","재희백설공주는 푸른 숲길을 용감하게 걸어요.","brave","용감한","💛","Are you brave?","I am brave!"),
      scene("작은 오두막","🏡","She finds a tiny cottage under the trees.","나무 아래에서 작은 오두막을 발견해요.","house","집","🏡","What do you see?","I see a house!"),
      scene("일곱 친구","👋","Seven little friends come home and say hello.","일곱 명의 작은 친구들이 돌아와 인사해요.","friend","친구","🫶","Who are they?","They are my friends!"),
      scene("함께 정리해요","🧹","Jaehee and her friends clean the cottage together.","재희백설공주와 친구들이 오두막을 함께 정리해요.","clean","청소하다","🧹","Shall we clean?","Let's clean!"),
      scene("맛있는 저녁","🥣","They share warm soup and sing a happy song.","따뜻한 수프를 나누고 즐거운 노래를 불러요.","soup","수프","🥣","Do you like soup?","I like soup!"),
      scene("낯선 방문객","🚪","A visitor knocks on the cottage door.","낯선 방문객이 오두막 문을 두드려요.","door","문","🚪","Who is it?","Who is at the door?"),
      scene("반짝이는 사과","🍎","Jaehee sees a shiny red apple and feels sleepy.","재희백설공주는 반짝이는 빨간 사과를 보고 잠이 와요.","apple","사과","🍎","What color is it?","It is red!"),
      scene("친구들의 노래","🎵","Her friends sing gently, and Jaehee wakes up.","친구들이 다정하게 노래하자 재희백설공주가 깨어나요.","wake","깨다","☀️","Are you awake?","I am awake!"),
      scene("숲속 축하 파티","🌼","The forest fills with flowers, music, and happy friends.","숲이 꽃과 음악, 행복한 친구들로 가득해요.","together","함께","👭","Shall we celebrate?","Let's play together!")
    ]
  },
  mermaid: {
    title: "재희 인어공주", emoji: "🧜‍♀️", theme: "ocean", tagline: "바다와 육지를 잇는 우정의 모험",
    scenes: [
      scene("푸른 바다 궁전","🏰","Jaehee, the mermaid princess, swims near a coral palace.","재희 인어공주가 산호 궁전 곁을 헤엄쳐요.","swim","헤엄치다","🏊","Can you swim?","I can swim!"),
      scene("반짝이는 보물","🐚","She collects pretty shells and shiny pearls.","예쁜 조개와 반짝이는 진주를 모아요.","shell","조개","🐚","What is this?","It is a shell!"),
      scene("커다란 배","🚢","Jaehee looks up and sees a big ship.","재희 인어공주가 위를 보니 커다란 배가 보여요.","ship","배","🚢","What do you see?","I see a ship!"),
      scene("거센 파도","🌊","Big waves splash, and Jaehee helps a friend.","큰 파도가 철썩이고 재희 인어공주는 친구를 도와줘요.","wave","파도","🌊","Can you help?","I can help!"),
      scene("따뜻한 모래사장","🏖️","She brings her friend safely to the warm shore.","친구를 따뜻한 모래사장으로 안전하게 데려와요.","safe","안전한","🛟","Are you okay?","I am okay!"),
      scene("바다의 마법","✨","Gentle sea magic opens a path to the land.","다정한 바다의 마법이 육지로 가는 길을 열어줘요.","magic","마법","✨","Are you ready?","I am ready!"),
      scene("첫걸음","👣","Jaehee takes her first steps on the land.","재희 인어공주가 육지에서 첫걸음을 내디뎌요.","walk","걷다","🚶","Can you walk?","I can walk!"),
      scene("꽃이 핀 정원","🌸","She visits a garden full of colorful flowers.","알록달록한 꽃이 가득한 정원에 가요.","flower","꽃","🌸","What do you see?","I see flowers!"),
      scene("용기 있는 선택","💛","Jaehee chooses kindness and keeps her own voice.","재희 인어공주는 친절을 선택하고 자신의 목소리를 지켜요.","voice","목소리","🎤","Can you sing?","I can sing!"),
      scene("두 세상의 친구들","🌈","Friends from the sea and land celebrate together.","바다와 육지의 친구들이 모두 함께 축하해요.","friend","친구","🫶","Shall we be friends?","Let's be friends!")
    ]
  },
  sleepingBeauty: {
    title: "잠자는 숲속의 재희공주", emoji: "🌹", theme: "forest", tagline: "잠든 성을 깨운 장미 한 송이",
    scenes: [
      scene("성에서 열린 잔치","🏰","The castle bells ring. Princess Jaehee invites her forest friends to a party.","성에서 종이 울려요. 재희 공주가 숲속 친구들을 잔치에 초대해요.","castle","성","🏰","Where is the party?","In the castle!"),
      scene("잠드는 마법","🪄","A fairy casts a spell. One little prick will put the princess to sleep.","요정이 마법을 걸어요. 공주가 손을 콕 찔리면 잠이 든대요.","fairy","요정","🧚","Who casts the spell?","A fairy!"),
      scene("요정의 약속","🌹","A kind fairy says, “A rose will wake her up!”","다정한 요정이 말해요. “장미 한 송이가 공주를 깨워 줄 거예요!”","rose","장미","🌹","What will wake her up?","A rose!"),
      scene("탑 위의 물레","🧶","One day, the princess finds a spinning wheel in a tower.","어느 날 공주가 탑 위에 올라가 보니 실을 잣는 물레가 있어요.","tower","탑","🗼","Where is the wheel?","In the tower!"),
      scene("손끝에 콕","😴","Ouch! She pricks her finger. She falls asleep.","아야! 공주가 손가락을 콕 찔려요. 스르르 잠이 들어요.","finger","손가락","☝️","What hurts?","My finger!"),
      scene("고요한 숲","🌳","Everyone falls asleep. Trees grow all around the castle.","모두 잠이 들어요. 성 둘레에 나무들이 쑥쑥 자라요.","tree","나무","🌳","What grows here?","A tree!"),
      scene("백 년 뒤의 새","🐦","A hundred years pass. A little bird leads a prince into the forest.","백 년이 흘렀어요. 작은 새가 왕자를 숲으로 이끌어요.","bird","새","🐦","Who leads the way?","A little bird!"),
      scene("장미가 핀 길","🌹","Red roses bloom. The prince takes one to the princess.","빨간 장미가 활짝 피어요. 왕자가 한 송이를 공주에게 가져가요.","red","빨간색","🔴","What color is the rose?","It is red!"),
      scene("간질간질 꽃잎","👃","A petal tickles her nose. Achoo! She wakes up!","꽃잎이 공주의 코를 간질여요. 에취! 공주가 눈을 떠요!","nose","코","👃","What tickles?","My nose!"),
      scene("다시 울리는 종","🔔","The princess rings the bell. Everyone wakes up and cheers!","공주가 종을 울려요. 모두 잠에서 깨어나 환호해요!","bell","종","🔔","Can you ring the bell?","Ding, dong!")
    ]
  },
  ballerina: {
    title: "발레리나 공주", emoji: "🩰", theme: "peach", tagline: "빗소리에 맞춰 춤추는 재희 공주",
    scenes: [
      scene("분홍 발레화","🩰","Princess Jaehee puts on her pink ballet shoes.","재희 공주가 분홍 발레화를 신어요.","shoes","신발","🩰","What do you put on?","My shoes!"),
      scene("정원의 첫 공연","🌷","Today is Jaehee’s first ballet show in the garden.","오늘은 재희 공주가 정원에서 처음으로 발레 공연을 하는 날이에요.","garden","정원","🏡","Where is the show?","In the garden!"),
      scene("백조처럼 사뿐","🦢","Jaehee spreads her arms like a swan.","재희가 백조처럼 두 팔을 활짝 펼쳐요.","swan","백조","🦢","Can you be a swan?","I am a swan!"),
      scene("음악이 멈췄어요","🌧️","Oh no! Here comes the rain. The music stops.","앗, 비가 내려요! 음악이 멈춰요.","rain","비","🌧️","What do you hear?","I hear rain!"),
      scene("우산 위의 소리","☂️","Tap, tap, tap! Rain taps on a big umbrella.","톡, 톡, 톡! 빗방울이 커다란 우산을 두드려요.","umbrella","우산","☂️","What goes tap, tap?","My umbrella!"),
      scene("발끝으로 톡톡","👣","Under the porch roof, Jaehee taps her feet. Tap, tap, tap!","지붕 아래로 간 재희가 발끝으로 톡, 톡, 톡!","feet","두 발","👣","Can you tap your feet?","Tap, tap, tap!"),
      scene("짝짝짝 손뼉","👏","Her friends clap along. Clap, clap, clap!","친구들이 박자에 맞춰 손뼉을 쳐요. 짝, 짝, 짝!","clap","손뼉 치다","👏","Can you clap?","I can clap!"),
      scene("빙그르르","💃","Jaehee spins to the sound of the rain. Round and round!","재희가 빗소리에 맞춰 돌아요. 빙글빙글!","spin","빙글 돌다","🌀","Can you spin?","Round and round!"),
      scene("무지개 아래 인사","🌈","The rain stops. Jaehee takes a bow under a rainbow.","비가 그쳐요. 재희가 무지개 아래에서 허리를 숙여 인사해요.","rainbow","무지개","🌈","What do you see?","A rainbow!"),
      scene("한 번 더 다 같이","🩰","“Again!” her friends cheer. Now they all dance together.","“한 번 더!” 친구들이 외쳐요. 이번에는 모두 함께 춤을 춰요.","dance","춤추다","💃","Will you dance with me?","Let's dance!")
    ]
  },
  doctor: {
    title: "재희 의사선생님", emoji: "🩺", character: "👩‍⚕️", theme: "mint", tagline: "곰돌이에게서 삑삑 소리가 나요!",
    scenes: [
      scene("장난감 병원","🏥","Doctor Jaehee opens the door to her toy clinic.","재희 의사 선생님이 장난감 병원 문을 열어요.","doctor","의사","👩‍⚕️","Who is the doctor?","Doctor Jaehee!"),
      scene("곰돌이의 비밀","🧸","A teddy bear walks in. Squeak, squeak!","곰돌이가 걸어 들어와요. 한 걸음마다 삑, 삑!","bear","곰","🧸","Who is here?","A teddy bear!"),
      scene("살며시 손을 잡아요","🤝","Teddy is scared. Jaehee holds his hand.","곰돌이가 겁이 났어요. 재희가 살며시 손을 잡아 줘요.","hand","손","✋","Can you hold my hand?","Yes, I can!"),
      scene("콩닥콩닥","🩺","Jaehee listens to his heart with her stethoscope. Thump, thump!","재희가 청진기로 심장 소리를 들어요. 콩닥콩닥!","heart","심장","❤️","What do you hear?","Thump, thump!"),
      scene("귀를 쫑긋","👂","Jaehee puts her ear near his tummy. All quiet!","재희가 곰돌이 배에 귀를 대요. 아무 소리도 안 나요!","ear","귀","👂","Can you point to your ear?","Here it is!"),
      scene("폴짝 뛰면 삑!","🐇","Teddy jumps like a rabbit. Squeak! There it is again!","곰돌이가 토끼처럼 폴짝 뛰어요. 삑! 또 그 소리예요!","rabbit","토끼","🐇","Can you jump?","I can jump!"),
      scene("빨간 신발","👟","The sound comes from his red shoe!","빨간 신발 안에서 소리가 나요!","shoe","신발","👟","What color is the shoe?","It is red!"),
      scene("신발 안에 누가 있지?","🦆","Jaehee finds a little yellow toy duck inside!","재희가 신발 속에서 작은 노란 장난감 오리를 찾아냈어요!","duck","오리","🦆","What did she find?","A yellow duck!"),
      scene("삑삑이의 정체","😂","Teddy squeezes the duck. Squeak! They both laugh.","곰돌이가 오리를 꾹 눌러요. 삑! 둘이 함께 깔깔 웃어요.","laugh","웃다","😂","Can you laugh with me?","Ha, ha, ha!"),
      scene("다음 손님은 오리","⭐","Teddy gives Jaehee a star sticker. Now the duck wants a checkup!","곰돌이가 재희에게 별 스티커를 줘요. 이번엔 오리가 진찰을 받고 싶대요!","star","별","⭐","Who is next?","The duck!")
    ]
  }
};

// Additional vocabulary tied to the scene where the child hears it.
const extraWords = {
  doctor: {1:["door","문","🚪"],3:["scared","겁이 난","😨"],4:["stethoscope","청진기","🩺"],7:["red","빨간색","🔴"],8:["yellow","노란색","🟡"]},
  cinderella: {3:["wand","지팡이","🪄"],4:["pumpkin","호박","🎃"],5:["blue","파란색","🔵"],6:["music","음악","🎵"],9:["prince","왕자","🤴"]},
  snowwhite: {1:["queen","왕비","👑"],2:["forest","숲","🌲"],4:["seven","일곱","7️⃣"],6:["song","노래","🎵"],10:["flower","꽃","🌼"]},
  mermaid: {1:["palace","궁전","🏰"],2:["pearl","진주","⚪"],5:["warm","따뜻한","☀️"],7:["steps","발걸음","👣"],10:["sea","바다","🌊"]},
  sleepingBeauty: {1:["party","잔치","🎉"],4:["wheel","바퀴","🛞"],5:["sleep","잠자다","😴"],8:["prince","왕자","🤴"],9:["petal","꽃잎","🌸"]},
  ballerina: {1:["pink","분홍색","🩷"],3:["arms","두 팔","🙆"],4:["music","음악","🎶"],5:["big","커다란","🐘"],7:["friends","친구들","👭"]}
};
const decks = {};
for (const [key,story] of Object.entries(stories)) {
  decks[key] = story.scenes.flatMap((item,i)=>{
    const words = [{en:item.word,ko:item.wordKo,emoji:item.wordEmoji}];
    const extra = extraWords[key][i+1];
    if (extra) {
      const [en,ko,emoji] = extra;
      words.push({en,ko,emoji});
    }
    item.words = words;
    return words;
  });
}

const screen = document.getElementById("screen");
const storageKey = "fairyEnglishProgressV2";
const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
const state = { view:"home", storyKey:null, sceneIndex:0 };
function saveProgress(key,index){ saved[key]=Math.max(saved[key]||0,index); localStorage.setItem(storageKey,JSON.stringify(saved)); }
function progressFor(key){ return Math.min(saved[key]||0, stories[key].scenes.length); }

function render(){
  stopSpeech();
  document.querySelector("[data-audio-status]").textContent="";
  window.scrollTo(0,0);
  document.body.dataset.view=state.view;
  if(state.view==="home") return renderHome();
  if(state.view==="library") return renderLibrary();
  if(state.view==="quiz") return renderQuiz();
  if(state.view==="result") return renderResult();
  renderScene();
}

function renderHome(){
  const continueKey = Object.keys(stories).find(key=>progressFor(key)>0 && progressFor(key)<stories[key].scenes.length);
  screen.innerHTML=`<section class="home-view">
    <header class="welcome"><span class="sparkle">✨</span><div><h1>오늘은 어떤 이야기를 읽을까요?</h1><p>동화 한 편에 영어 단어 15개씩 배워요!</p></div><div class="home-tools"><button data-voice>🔊 목소리</button>${continueKey?`<button class="continue-btn" data-continue>▶ 이어서</button>`:""}</div></header>
    <div class="book-grid">${Object.entries(stories).map(([key,story])=>{const done=progressFor(key);return `<button class="story-book ${story.theme}" data-story="${key}"><span class="book-emoji">${story.emoji}</span><span class="book-copy"><strong>${story.title}</strong><small>${story.tagline}</small><span class="book-progress"><i style="width:${done*10}%"></i></span><em>${done} / 10 장</em></span><span class="book-open">책 열기 ›</span></button>`}).join("")}</div>
  </section>`;
  screen.querySelector("[data-voice]").onclick=voiceSettings;
  screen.querySelectorAll("[data-story]").forEach(btn=>btn.onclick=()=>{state.storyKey=btn.dataset.story;state.view="library";render();});
  screen.querySelector("[data-continue]")?.addEventListener("click",()=>{state.storyKey=continueKey;state.sceneIndex=Math.min(progressFor(continueKey),9);state.view="scene";render();});
}

function renderLibrary(){
  const story=stories[state.storyKey], done=progressFor(state.storyKey);
  screen.innerHTML=`<section class="library-view ${story.theme}">
    <header class="view-header"><button data-home>🏠 처음</button><div><h1>${story.emoji} ${story.title}</h1><p>${story.tagline}</p></div><div class="listen-all"><button data-all="en">🇺🇸 전체 듣기</button><button data-all="ko">🇰🇷 전체 듣기</button></div></header>
    <button class="random-start" data-random>🎲 랜덤 단어 놀이 · ${decks[state.storyKey].length}개</button>
    <div class="chapter-grid">${story.scenes.map((item,i)=>`<button data-chapter="${i}" class="chapter ${i<done?"done":""}"><span>${item.emoji}</span><strong>${i+1}. ${item.title}</strong><small>${i<done?"⭐ 다시 보기":"▶ 시작하기"}</small></button>`).join("")}</div>
  </section>`;
  screen.querySelector("[data-random]").onclick=()=>startGame(decks[state.storyKey],"all");
  screen.querySelector("[data-home]").onclick=()=>{state.view="home";render();};
  screen.querySelectorAll("[data-all]").forEach(btn=>btn.onclick=()=>speakAll(story.scenes.map(x=>btn.dataset.all==="ko"?x.ko:x.en),btn.dataset.all==="ko"?"ko-KR":"en-US"));
  screen.querySelectorAll("[data-chapter]").forEach(btn=>btn.onclick=()=>{state.sceneIndex=+btn.dataset.chapter;state.view="scene";render();});
}

function renderScene(){
  const story=stories[state.storyKey], item=story.scenes[state.sceneIndex];
  const progress=(state.sceneIndex+1)*10;
  screen.innerHTML=`<section class="scene-view ${story.theme}">
    <header class="scene-header"><button data-library>← 목차</button><div><strong>${story.title} · ${state.sceneIndex+1}장</strong><span>${item.title}</span></div><div class="scene-progress"><i style="width:${progress}%"></i></div><em>${state.sceneIndex+1}/10</em></header>
    ${storyPage(item)}
  </section>`;
  screen.querySelector("[data-library]").onclick=()=>{state.view="library";render();};
  bindSceneActions(item);
}

function storyPage(item){
  return `<main class="story-page"><div class="scene-picture"><span>${item.emoji}</span><i>✨</i><i>⭐</i><div class="word-list">${item.words.map((w,i)=>`<button data-word="${i}"><strong>🔊 ${w.en}</strong><small>${w.ko}</small></button>`).join("")}</div></div>
    <div class="story-panel"><p class="english-line">${item.en}</p><p class="korean-line">${item.ko}</p><div class="voice-row"><button data-say="en">🇺🇸 영어 듣기</button><button data-say="ko">🇰🇷 한국어 듣기</button></div>
      <section class="talk-box"><span class="character-face">${stories[state.storyKey].character || "👸"}</span><div><small>캐릭터가 물어봐요</small><strong>${item.ask}</strong></div><button data-reply>💬 ${item.reply}</button></section>
    </div></main><footer class="scene-actions"><button data-prev ${state.sceneIndex===0?"disabled":""}>← 이전 장</button><button class="magic-btn" data-play>그림 놀이 하기 ✨</button></footer>`;
}

function shuffle(values){
  const result=values.slice();
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}

let game;
function startGame(words, kind){
  const cards=shuffle(words);
  if(kind==="all"){
    // Keep the first question fresh even when a child reopens the book.
    const key="fairyFirst:"+state.storyKey;
    if(cards[0].en===localStorage.getItem(key)) [cards[0],cards[1]]=[cards[1],cards[0]];
    localStorage.setItem(key,cards[0].en);
  }
  game={kind,cards,index:0,missed:new Set()};
  state.view="quiz";
  showQuestion();
}
function showQuestion(){
  const target=game.cards[game.index];
  const others=shuffle(decks[state.storyKey].filter(w=>w.en!==target.en && w.emoji!==target.emoji));
  const second=others.find(w=>w.emoji!==others[0].emoji);
  game.choices=shuffle([target,others[0],second]);
  game.solved=false;
  render();
  speak(target.en);
}

function renderQuiz(){
  const {cards,index,kind,choices}=game;
  const target=cards[index];
  const last=index===cards.length-1;
  const chapter=kind==="chapter";
  const story=stories[state.storyKey];
  const label=chapter?("그림 놀이 · "+(state.sceneIndex+1)+"장"):kind==="review"?"한 번 더 연습":"랜덤 단어 놀이";
  const nextLabel=!last?"다음 단어":!chapter?"결과 보기":state.sceneIndex===story.scenes.length-1?"이야기 완성! 🏆":"다음 장";
  const letter=target.en[0].toUpperCase();
  screen.innerHTML=`<section class="scene-view quiz">
    <header class="scene-header"><button data-library>목차</button><div><strong>${story.title}</strong><span>${label}</span></div>
      <div class="scene-progress"><i style="width:${100*(index+1)/cards.length}%"></i></div><em>${index+1}/${cards.length}</em>
    </header>
    <main class="play-page">
      <header><span>🎯</span><div><h2><button data-hear lang="en">🔊 ${target.en}</button></h2><p>들리는 단어와 맞는 그림을 눌러 봐요.</p></div>
        <button data-chant>🎵 ${letter}, ${letter}, ${target.en}!</button>
      </header>
      <div class="choice-grid">${choices.map((w,i)=>`<button class="picture-choice" data-choice="${i}"><span>${w.emoji}</span><strong lang="en">${w.en}</strong><small>${w.ko}</small></button>`).join("")}</div>
      <div class="play-feedback" data-feedback>그림을 누르면 영어와 한국어로 들려요.</div>
    </main>
    <footer class="scene-actions"><button data-back>${chapter?"이야기":"다시 섞기"}</button><button class="magic-btn" data-next disabled>${nextLabel}</button></footer>
  </section>`;
  screen.querySelector("[data-library]").onclick=goLibrary;
  screen.querySelector("[data-back]").onclick=()=>{if(chapter){state.view="scene";render()}else startGame(cards,kind)};
  screen.querySelector("[data-hear]").onclick=()=>speak(target.en);
  screen.querySelector("[data-chant]").onclick=()=>speak(letter+", "+letter+", "+target.en+"!");
  const next=screen.querySelector("[data-next]");
  const feedback=screen.querySelector("[data-feedback]");
  screen.querySelectorAll("[data-choice]").forEach(btn=>btn.onclick=()=>{
    const choice=choices[Number(btn.dataset.choice)];
    readLines([[choice.en,"en"],[choice.ko,"ko"]]);
    if(game.solved)return;
    screen.querySelectorAll(".wrong").forEach(x=>x.classList.remove("wrong"));
    if(choice!==target){
      game.missed.add(target);
      btn.classList.add("wrong");
      feedback.textContent="괜찮아요! 다시 들어 볼까요?";
      return;
    }
    game.solved=true;
    btn.classList.add("correct");
    next.disabled=false;
    feedback.textContent="⭐ 맞았어요! "+target.en+" · "+target.ko;
    if(chapter && last) saveProgress(state.storyKey,state.sceneIndex+1);
  });
  next.onclick=()=>{
    if(!game.solved)return;
    if(!last){game.index++;showQuestion();return}
    if(chapter){
      if(state.sceneIndex===story.scenes.length-1)return goLibrary();
      state.sceneIndex++;
      state.view="scene";
    }else state.view="result";
    render();
  };
}
function goLibrary(){state.view="library";render()}
function renderResult(){
  const missed=[...game.missed];
  screen.innerHTML=`<section class="results">
    <span>🏆</span><h1>${game.cards.length}개 단어를 모두 찾았어요!</h1>
    <p>${missed.length?"헷갈렸던 단어를 한 번 더 만나 볼까요?":"모두 한 번에 맞혔어요!"}</p>
    ${missed.length?`<button data-review>⭐ ${missed.length}개 다시 연습하기</button>`:""}
    <button data-again>🎲 15개 다시 섞기</button><button data-library>목차</button>
  </section>`;
  screen.querySelector("[data-library]").onclick=goLibrary;
  screen.querySelector("[data-again]").onclick=()=>startGame(decks[state.storyKey],"all");
  if(missed.length)screen.querySelector("[data-review]").onclick=()=>startGame(missed,"review");
}

function bindSceneActions(item){
  screen.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(item[b.dataset.say],b.dataset.say));
  screen.querySelector("[data-reply]").onclick=()=>readLines([[item.ask,"en"],[item.reply,"en"]]);
  screen.querySelector("[data-play]").onclick=()=>startGame(item.words,"chapter");
  screen.querySelector("[data-prev]").onclick=()=>{if(state.sceneIndex){state.sceneIndex--;render()}};
  screen.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>{
    const w=item.words[Number(b.dataset.word)];
    readLines([[w.en,"en"],[w.ko,"ko"]]);
  });
}

function syncHeight(){document.documentElement.style.setProperty("--app-height",`${Math.round(window.visualViewport?.height||window.innerHeight)}px`);}
syncHeight(); window.addEventListener("resize",syncHeight,{passive:true}); window.visualViewport?.addEventListener("resize",syncHeight,{passive:true});
render();
