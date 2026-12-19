// Use a single player for the selected recordings. Never preload a whole book.
var narrator = (function () {
  "use strict";
  var player = window.Audio ? new window.Audio() : null;
  var prefs = { en: "F1", ko: "F1", rate: 1 };
  var message = document.querySelector("[data-audio-status]");
  var sequence = 0;
  var muted = false;
  var timer;

  try {
    var savedPrefs = JSON.parse(localStorage.getItem("fairyNarrator") || "{}");
    if (savedPrefs.en === "F2") prefs.en = "F2";
    if (savedPrefs.ko === "F2") prefs.ko = "F2";
    if ([0.85, 1.1].indexOf(savedPrefs.rate) >= 0) prefs.rate = savedPrefs.rate;
  } catch (_) { /* Storage may be unavailable in a private browser. */ }

  function releaseClip() {
    if (!player) return;
    player.onloadedmetadata = player.onplaying = player.onended = player.onerror = null;
    player.pause();
    if (player.hasAttribute("src") && !player.ended) {
      player.removeAttribute("src");
      player.load();
    }
  }

  function cancelLines() {
    sequence++;
    clearTimeout(timer);
    releaseClip();
    fairyAudio.cancelSpeech();
    if (message) message.textContent = "";
  }

  function stop() {
    cancelLines();
    fairyAudio.stop();
  }

  function mute(value) {
    muted = !!value;
    if (muted) cancelLines();
    fairyAudio.setMuted(muted);
  }

  function read(lines, done, position) {
    cancelLines();
    var run = sequence;
    var index = position ? position.index : 0;
    var offset = position ? position.time : 0;
    var allPlayed = true;
    var playingClip = false;

    function complete(ok) {
      if (run !== sequence) return;
      if (!ok && !muted && message) {
        message.textContent = "소리가 안 나요. 다시 눌러 볼까요?";
        timer = setTimeout(function () { message.textContent = ""; }, 3000);
      }
      if (done) done(ok);
    }

    function playLine(fallbackText) {
      if (run !== sequence) return;
      var text = fallbackText || lines[index][0];
      var lang = (lines[index][1] || "en").slice(0, 2);
      var clips = typeof audioIndex !== "undefined" && audioIndex[lang];
      var id = clips && (clips[text] || clips[text.replace(/재희 (신데렐라|백설공주)/g, "재희$1")]);

      function next(ok) {
        if (run !== sequence) return;
        offset = 0;
        if (!ok) allPlayed = false;
        if (++index === lines.length) return complete(allPlayed);
        timer = setTimeout(playLine, 380);
      }

      function useDevice() {
        // Keep reading if a personalised first page cannot use a local Korean voice.
        var publicText = lang === "ko" && !id && !fallbackText ? text.replace(localName(), "재희") : text;
        fairyAudio.speak(text, lang, function (ok) {
          if (!ok && text !== publicText && clips && clips[publicText]) playLine(publicText);
          else next(ok);
        }, prefs.rate);
      }
      if (!player || !id) return useDevice();

      // A rejected play() and an audio error may arrive for the same line.
      var active = true;
      function finishClip(ok) {
        if (!active || run !== sequence) return;
        active = false;
        playingClip = false;
        offset = 0;
        clearTimeout(timer);
        releaseClip();
        if (ok) next(true);
        else useDevice();
      }
      function failed() { finishClip(false); }
      player.onerror = failed;
      player.onended = function () { finishClip(true); };
      if (offset > 0) player.onloadedmetadata = function () {
        if (run !== sequence || !active) return;
        // Seeking is asynchronous. Keep the cursor if paused before playback catches up.
        try { player.currentTime = offset; } catch (_) { offset = 0; }
      };
      player.onplaying = function () {
        if (!active || run !== sequence) return;
        playingClip = true;
        clearTimeout(timer);
        var duration = isFinite(player.duration) ? player.duration : 15;
        timer = setTimeout(failed, 4000 + 1000 * duration / prefs.rate);
      };
      timer = setTimeout(failed, 4500);
      try {
        player.src = "audio/" + prefs[lang] + "/" + id + ".mp3?v=3";
        player.playbackRate = prefs.rate;
        var playback = player.play();
        if (playback && playback.catch) playback.catch(failed);
      } catch (_) { failed(); }
    }

    if (muted || !lines.length) timer = setTimeout(function () { complete(false); }, 0);
    else playLine();

    // Keep only a cursor, never a second audio player. Device TTS restarts its line.
    return function pause() {
      if (run !== sequence) return;
      var time = playingClip && player.currentTime > offset ? player.currentTime : offset;
      cancelLines();
      return { index: index, time: time };
    };
  }

  function settings() {
    stop();
    var panel = document.getElementById("voices");
    panel.innerHTML = `
      <form method="dialog">
        <h2>목소리와 속도</h2>
        ${["en","ko"].map(lang=>`<div class="voice-setting">
          <label for="voice-${lang}">${lang==="en"?"영어":"한국어"}</label>
          <select id="voice-${lang}" data-lang="${lang}">
            <option value="F1">목소리 1</option><option value="F2">목소리 2</option>
          </select>
          <button type="button" data-preview="${lang}">미리 듣기</button>
        </div>`).join("")}
        <label for="pace">읽는 속도</label>
        <select id="pace"><option value="0.85">더 천천히</option><option value="1">보통</option><option value="1.1">조금 빠르게</option></select>
        <div class="voice-setting name-setting">
          <label for="prefix">이 기기에서만 쓸 성</label>
          <input id="prefix" type="text" autocomplete="off" maxlength="2" placeholder="성" inputmode="text" pattern="[가-힣]{1,2}">재희
        </div>
        <small>비워 두면 재희로 나와요. 새 동화의 첫 장에 적용돼요.</small>
        <p role="status"></p>
        <button class="finish" type="submit">완료</button>
        <small>AI 합성 음성 · Supertonic 2 / 기기 음성</small>
        <small>그림 기호 · Twemoji © Twitter, Inc. 및 기여자 (<a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" target="_blank">CC BY 4.0</a>)</small>
      </form>`;
    var hint = panel.querySelector("[role=status]");
    var previews = {
      en: "Princess Jaehee puts on her pink ballet shoes.",
      ko: "재희 공주가 분홍 발레화를 신어요."
    };
    function sample(lang) {
      hint.textContent = "";
      if (muted) {
        hint.textContent = "소리를 켜면 미리 들을 수 있어요.";
        return;
      }
      read([[previews[lang], lang]], function (ok) {
        if (!ok) hint.textContent = "다시 눌러 주세요.";
      });
    }
    function save() {
      try { localStorage.setItem("fairyNarrator", JSON.stringify(prefs)); } catch (_) {}
    }
    panel.querySelectorAll("[data-lang]").forEach(function (select) {
      var lang = select.dataset.lang;
      select.value = prefs[lang];
      select.onchange = function () { prefs[lang] = select.value; save(); sample(lang); };
    });
    panel.querySelectorAll("[data-preview]").forEach(function (button) {
      button.onclick = function () { sample(button.dataset.preview); };
    });
    var pace = panel.querySelector("#pace");
    pace.value = String(prefs.rate);
    pace.onchange = function () { prefs.rate = Number(pace.value); save(); sample("en"); };
    var prefix = panel.querySelector("#prefix");
    prefix.value = localName().slice(0,-2);
    panel.querySelector("form").onsubmit = function (event) {
      event.preventDefault();
      try {
        localStorage.setItem("storyPrefix", JSON.stringify(prefix.value));
        document.querySelector(".title-name").textContent = localName();
      } catch (_) { /* Keep the default name if storage is disabled. */ }
      if (panel.close) panel.close();
      else { panel.removeAttribute("open"); stop(); }
    };
    panel.onclose = stop;
    if (panel.showModal) panel.showModal();
    else panel.setAttribute("open", "");
  }

  return { stop: stop, read: read, settings: settings, mute: mute };
})();

function readLines(lines, done, position) { return narrator.read(lines, done, position); }
function speak(text, lang, done) { readLines([[text, lang || "en"]], done); }
function speakAll(lines, lang, done) {
  readLines(lines.map(function (text) { return [text, lang]; }), done);
}
function stopSpeech() { narrator.stop(); }
function setMuted(value) { narrator.mute(value); }
function voiceSettings() { narrator.settings(); }
