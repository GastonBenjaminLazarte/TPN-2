const redLight = document.getElementById("redLight");
const yellowLight = document.getElementById("yellowLight");
const greenLight = document.getElementById("greenLight");
const btnRed = document.getElementById("btnRed");
const btnYellow = document.getElementById("btnYellow");
const btnGreen = document.getElementById("btnGreen");

function resetLights() {
  redLight.classList.remove("active");
  yellowLight.classList.remove("active");
  greenLight.classList.remove("active");
}

btnRed.addEventListener("click", () => {
  resetLights();
  redLight.classList.add("active");
});

btnYellow.addEventListener("click", () => {
  resetLights();
  yellowLight.classList.add("active");
});

btnGreen.addEventListener("click", () => {
  resetLights();
  greenLight.classList.add("active");
});
