const nameInput = document.getElementById("nameInput");
const displayName = document.getElementById("displayName");

nameInput.addEventListener("input", () => {
  displayName.textContent = nameInput.value;
});
