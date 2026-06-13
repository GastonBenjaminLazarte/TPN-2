const guestInput = document.getElementById("guestInput");
const addGuestButton = document.getElementById("addGuestButton");
const guestList = document.getElementById("guestList");

addGuestButton.addEventListener("click", () => {
  const guestName = guestInput.value.trim();
  if (guestName !== "") {
    const listItem = document.createElement("li");
    listItem.textContent = guestName;
    guestList.appendChild(listItem);
    guestInput.value = "";
  }
});
