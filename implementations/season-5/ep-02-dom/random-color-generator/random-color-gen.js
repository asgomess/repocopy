window.addEventListener("load", function () {
  const body = document.querySelector("body");
  const colors = new Array(5).fill({}).map(randomColor);

  colors.forEach((color) => {
    const div = document.createElement("div");

    div.style.backgroundColor = color.rgb;
    div.style.color = "white";
    div.style.fontSize = "1.2rem";
    div.innerText = color.hex;
    div.style.height = "100vh";
    div.style.width = 100 / colors.length + "vw";
    div.style.display = "flex";
    div.style.justifyContent = "center";
    div.style.alignItems = "flex-end";

    body.appendChild(div);
  });
});

function randomColor() {
  const r = generateRandomNumber();
  const g = generateRandomNumber();
  const b = generateRandomNumber();
  const hex = `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;

  return { rgb: `rgb(${r}, ${g}, ${b})`, hex };
}

function generateRandomNumber() {
  return Math.floor(Math.random() * 256);
}

function componentToHex(c) {
  var hex = c.toString(16).toUpperCase();
  return hex.length == 1 ? "0" + hex : hex;
}
