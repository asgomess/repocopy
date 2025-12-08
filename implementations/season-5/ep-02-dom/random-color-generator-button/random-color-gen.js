window.addEventListener("load", function () {
  const body = document.querySelector("body");
  const colors = new Array(5).fill({}).map(randomColor);
  const button = generateButton();

  colors.forEach((color) => {
    const div = document.createElement("div");

    div.setAttribute("class", "color-div");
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

  button.addEventListener("click", function () {
    const newColors = colors.map(randomColor);
    const colorDivs = document.querySelectorAll(".color-div");

    colorDivs.forEach((div, index) => {
      div.style.backgroundColor = newColors[index].rgb;
      div.innerText = newColors[index].hex;
    });
  });

  body.appendChild(button);
});

function generateButton() {
  const button = document.createElement("button");
  button.innerText = "Generate New Colors";
  button.style.position = "fixed";
  button.style.bottom = "0";
  button.style.left = "0";
  button.style.width = "100vw";
  button.style.height = "50px";
  button.style.backgroundColor = "black";
  button.style.color = "white";
  button.style.fontSize = "1.2rem";
  button.style.border = "none";
  button.style.cursor = "pointer";
  button.style.outline = "none";
  return button;
}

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
