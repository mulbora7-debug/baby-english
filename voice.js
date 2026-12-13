// Reuse one player so a tap can start a sequence on mobile browsers.
const player = new Audio();
const voicePrefs = {en:"F1",ko:"F1",rate:1,...JSON.parse(localStorage.getItem("fairyNarrator")||"{}")};
let pendingAudio;
function stopSpeech(){
  clearTimeout(pendingAudio);
  player.onended = player.onerror = null;
  player.pause();
  if (window.speechSynthesis?.speaking) window.speechSynthesis.cancel();
}
function readLines(lines){
  stopSpeech();
  const status = document.querySelector("[data-audio-status]");
  status.textContent = "";
  function play(i){
    const [text,lang] = lines[i];
    const id = audioIndex[lang][text];
    const next = () => {
      if(i+1 < lines.length) pendingAudio = setTimeout(()=>play(i+1),380);
    };
    function unavailable(){
      status.textContent = "음성을 불러오지 못했어요. 다시 눌러 주세요.";
    }
    if (!id) return unavailable();
    player.onended = next;
    player.onerror = unavailable;
    player.src = "audio/"+voicePrefs[lang]+"/"+id+".mp3?v=3";
    player.playbackRate = voicePrefs.rate;
    player.play().catch(e=>{if(e.name!=="AbortError") unavailable()});
  }
  play(0);
}
function speak(text,lang="en"){
  readLines([[text,lang.slice(0,2)]]);
}
function speakAll(lines,lang){
  readLines(lines.map(text=>[text,lang.slice(0,2)]));
}
function voiceSettings(){
  stopSpeech();
  const panel=document.getElementById("voices");
  panel.innerHTML=`
    <form method="dialog">
      <h2>목소리와 속도</h2>
      ${["en","ko"].map(lang=>`<div class="voice-setting">
        <label for="voice-${lang}">${lang==="en"?"영어":"한국어"}</label>
        <select id="voice-${lang}" data-lang="${lang}">
          <option value="F1">목소리 1</option><option value="F2">목소리 2</option>
        </select>
        <button type="button" data-preview="${lang}">🔊 미리 듣기</button>
      </div>`).join("")}
      <label for="pace">읽는 속도</label>
      <select id="pace"><option value="0.85">더 천천히</option><option value="1">보통</option><option value="1.1">조금 빠르게</option></select>
      <button class="finish">완료</button>
    </form>`;
  function sample(lang){
    speak(stories.ballerina.scenes[0][lang],lang);
  }
  function save(){
    localStorage.setItem("fairyNarrator",JSON.stringify(voicePrefs));
  }
  for(const select of panel.querySelectorAll("[data-lang]")){
    const lang=select.dataset.lang;
    select.value=voicePrefs[lang];
    select.onchange=()=>{voicePrefs[lang]=select.value;save();sample(lang)};
  }
  for(const b of panel.querySelectorAll("[data-preview]")) b.onclick=()=>sample(b.dataset.preview);
  const pace=panel.querySelector("#pace");
  pace.value=String(voicePrefs.rate);
  pace.onchange=()=>{voicePrefs.rate=Number(pace.value);save();sample("en")};
  panel.onclose=stopSpeech;
  panel.showModal();
}
