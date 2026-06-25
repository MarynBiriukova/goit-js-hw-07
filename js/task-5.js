function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btn = document.querySelector(".change-color");
const body = document.querySelector("body");
const col = body.querySelector(".color");
console.log(col.textContent);

btn.addEventListener("click", handlerClick);

function handlerClick(event) {
  const bgColor = getRandomHexColor();
  body.style.backgroundColor = col.textContent = bgColor;
}