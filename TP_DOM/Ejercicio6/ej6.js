const toggleButton = document.getElementById("toggleButton");
const contentBox = document.getElementById("contentBox");
let isContentA = true;

toggleButton.addEventListener("click", () => {
  if (isContentA) {
    contentBox.textContent = "Contenido B";
  } else {
    contentBox.textContent = "Contenido A";
  }
  isContentA = !isContentA;
});
