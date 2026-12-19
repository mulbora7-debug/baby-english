// Uses the device's speech engine and synthesizes short sounds on demand.
var fairyAudio = (function () {
  "use strict";
  var synth = window.speechSynthesis;
  var muted = false;
  var voices;
  var current = null;
  var timer;
  var context;
  var chime;

  function supported() {
    return !!(synth && synth.speak && window.SpeechSynthesisUtterance);
  }

  function loadVoices() {
    try {
      voices = synth.getVoices() || [];
    } catch (_) {
      voices = [];
    }
  }

  function pickVoice(locale) {
    // Only start the device speech service when a recording isn't available.
    if (!voices && synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices);
    if (!voices || !voices.length) loadVoices();
    var best;
    var score = -1;
    voices.forEach(function (voice) {
      var lang = voice.lang.toLowerCase().replace("_", "-");
      if (lang.split("-")[0] !== locale.slice(0, 2)) return;
      var points = (voice.localService ? 8 : 0) +
        (lang === locale.toLowerCase() ? 4 : 0) +
        (/natural|enhanced|premium|neural/i.test(voice.name) ? 2 : 0) +
        (voice.default ? 1 : 0);
      if (points > score) {
        best = voice;
        score = points;
      }
    });
    return best;
  }

  function cancelSpeech() {
    clearTimeout(timer);
    if (!current) return;
    current.onend = current.onerror = null;
    current = null;
    // Some embedded browsers expose the API but lack a speech engine.
    try { synth.cancel(); } catch (_) {}
  }

  function speak(text, lang, done, speed) {
    cancelSpeech();
    function report(ok) {
      if (done) timer = setTimeout(function () { done(ok); }, 0);
    }
    if (muted || !supported() || !text) return report(false);

    try {
      var locale = lang === "ko" ? "ko-KR" : "en-US";
      var voice = pickVoice(locale);
      // A remote speech service should only receive the public version.
      if (lang === "ko" && (!voice || !voice.localService)) {
        text = text.replace(localName(), "재희");
      }
      var line = new window.SpeechSynthesisUtterance(text);
      current = line;
      line.lang = locale;
      line.rate = (lang === "ko" ? 0.84 : 0.78) * (speed || 1);
      if (voice) line.voice = voice;
      function finish(ok) {
        if (current !== line) return;
        clearTimeout(timer);
        line.onend = line.onerror = null;
        current = null;
        report(ok);
      }
      line.onend = function () { finish(true); };
      line.onerror = function () { finish(false); };
      // A missing voice can leave Android silent without an error event.
      timer = setTimeout(function () {
        cancelSpeech();
        report(false);
      }, 6000 + text.length * (lang === "ko" ? 370 : 180));
      synth.speak(line);
    } catch (_) {
      cancelSpeech();
      report(false);
    }
  }

  // Each note is [start time, pitch, duration, optional end pitch]. All
  // timing runs on the audio clock, including when the screen is busy.
  var notes = {
    tap: [[0,660,.08]],
    star: [[0,659,.21], [.11,988,.21]],
    finish: [[0,523,.21], [.11,659,.21], [.22,784,.21], [.33,1047,.21]],
    magic: [[0,784,.27], [.07,988,.27], [.14,1175,.27], [.21,1568,.32]],
    rocket: [[0,155,.49,1180]],
    slide: [[0,950,.4,270]],
    bunny: [[0,370,.13,740], [.17,440,.17,880]],
    roar: [[0,215,.45,115], [0,225,.45,108]],
    beat: [[0,330,.15,105], [.18,420,.15,145], [.36,330,.20,95]],
    clap: [[0,0,.085], [.2,0,.085]]
  };
  var clap;
  function handClap() {
    // Cache a short burst of softened noise with two early reflections.
    if (!clap) {
      clap = context.createBuffer(1, 2048, 22050);
      var samples = clap.getChannelData(0);
      var value = 0;
      for (var i = 0; i < samples.length; i++) {
        value = value * .55 + Math.random() - .5;
        var age = i < 580 ? i % 290 : i - 580;
        samples[i] = value * Math.exp(-age / 200);
      }
    }
    var source = context.createBufferSource();
    source.buffer = clap;
    return source;
  }

  function silenceChime() {
    if (chime) chime.disconnect();
    chime = null;
  }

  function cue(name) {
    var Audio = window.AudioContext || window.webkitAudioContext;
    if (muted || !Audio || !Array.isArray(notes[name])) return;
    try {
      if (!context) context = new Audio();
      if (context.state === "suspended") context.resume().catch(function () {});
      silenceChime();
      chime = context.createGain();
      chime.connect(context.destination);
      var start = context.currentTime;
      notes[name].forEach(function (note) {
        var at = start + note[0];
        var end = at + note[2];
        var source = note[1] ? context.createOscillator() : handClap();
        if (note[1]) {
          if (name === "roar" || name === "beat") source.type = "triangle";
          source.frequency.setValueAtTime(note[1], at);
          if (note[3]) source.frequency.exponentialRampToValueAtTime(note[3], at + note[2] * .7);
        }
        var volume = context.createGain();
        var percussive = name === "clap" || name === "beat";
        var peak = percussive ? .12 : name === "roar" ? .035 : .055;
        volume.gain.setValueAtTime(0, at);
        volume.gain.linearRampToValueAtTime(peak, at + (percussive ? .003 : .012));
        if (note[3] && !percussive) volume.gain.linearRampToValueAtTime(peak * .75, at + note[2] * .68);
        volume.gain.exponentialRampToValueAtTime(0.0001, end);
        source.connect(volume);
        volume.connect(chime);
        source.start(at);
        source.stop(end);
      });
    } catch (_) {
      // A blocked audio context must not interrupt the activity.
    }
  }

  function stop() {
    cancelSpeech();
    silenceChime();
  }

  function setMuted(value) {
    muted = !!value;
    if (muted) stop();
  }

  return { speak: speak, cancelSpeech: cancelSpeech, stop: stop, cue: cue, setMuted: setMuted, supported: supported };
})();
