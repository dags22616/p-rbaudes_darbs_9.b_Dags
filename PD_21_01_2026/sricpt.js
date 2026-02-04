const emojis = ["🍎","🍎","🍌","🍌","🍇","🍇","🍒","🍒"];

emojis.sort(() => 0.5 - Math.random());

const game = document.getElementById("game");

let first = null;
let second = null;
let lock = false;

emojis.forEach(emoji => {
  const card = document.createElement("button");

  card.style.height = "60px";
  card.style.width = "60px";
  card.style.fontSize = "30px";
  card.textContent = "❓";

  card.addEventListener("click", () => {
    if (lock || card.textContent !== "❓") return;

    card.textContent = emoji;

    if (!first) {
      first = card;
    } else {
      second = card;
      lock = true;

      if (first.textContent === second.textContent) {
        first = null;
        second = null;
        lock = false;
      } else {
        setTimeout(() => {
          first.textContent = "❓";
          second.textContent = "❓";
          first = null;
          second = null;
          lock = false;
        }, 800);
      }
    }
  });

  game.appendChild(card);
});
