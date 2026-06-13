const pageTitle = document.getElementById("pageTitle");
const newTitleInput = document.getElementById("newTitleInput");
const changeTitleButton = document.getElementById("changeTitleButton");

changeTitleButton.addEventListener("click", () => {
  const newTitle = newTitleInput.value.trim();
  if (newTitle !== "") {
    pageTitle.textContent = newTitle;
    document.title = newTitle;
  }
});
