// Row order in icons/pictures.webp (Twemoji, see icons/CREDITS.md).
// The browser fetches the single sprite when its first tile is displayed.
var picture = (function () {
  var columns = 12;
  var rows = 14;
  var glyphs = [
    "2️⃣ 3️⃣ 7️⃣ ⏳ ☀️ ☁️ ☂️ ☕ ☝️ ⚖️ ⚡ ⚪",
    "⚽ ⛲ ✋ ✏️ ✨ ❄️ ❤️ ⭐ 🌀 🌈 🌊 🌍",
    "🌙 🌟 🌡️ 🌧️ 🌱 🌲 🌳 🌷 🌸 🌹 🌻 🌼",
    "🍃 🍎 🍒 🍚 🍞 🍲 🎀 🎁 🎃 🎈 🎉 🎤",
    "🎧 🎨 🎩 🎵 🎶 🎹 🏃 🏊 🏖️ 🏘️ 🏞️ 🏡",
    "🏥 🏰 🐇 🐌 🐘 🐚 🐢 🐦 🐬 🐰 🐱 🐴",
    "🐻 🐾 👀 👂 👃 👇 👋 👏 👐 👑 👗 👟",
    "👠 👢 👣 👨 👩‍⚕️ 👩‍🚀 👭 👸 💃 💌 💛 💧",
    "💪 📖 📝 📣 📻 🔄 🔎 🔔 🔭 🔴 🔵 🕛",
    "🖐️ 🗳️ 🗺️ 🗼 😁 😂 😄 😊 😘 😢 😨 😴",
    "🙆 🙋 🚀 🚒 🚢 🚪 🚰 🚶 🛝 🛞 🛟 🟠",
    "🟡 🟢 🤒 🤝 🤴 🥁 🥄 🥅 🥕 🥣 🦁 🦆",
    "🦋 🦕 🦢 🦵 🦶 🦷 🧚 🧜‍♀️ 🧶 🧸 🧹 🧺",
    "🩰 🩷 🩹 🩺 🪁 🪄 🪜 🪞 🪥 🫛 🫧 🫶"
  ].join(" ").split(" ");

  return function picture(emoji) {
    var index = glyphs.indexOf(emoji);
    if (index < 0) return emoji;
    var x = ((index % columns) * 100 / (columns - 1)).toFixed(5);
    var y = (Math.floor(index / columns) * 100 / (rows - 1)).toFixed(5);
    return '<i class="pic" aria-hidden="true" style="display:inline-block;vertical-align:middle;' +
      'width:1em;height:1em;flex:none;background:url(icons/pictures.webp?v=168) no-repeat ' +
      x + '% ' + y + '% / ' + columns * 100 + '% ' + rows * 100 + '%"></i>';
  };
})();
