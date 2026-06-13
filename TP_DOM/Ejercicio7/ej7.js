const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");
const ageInput = document.getElementById("ageInput");
const cardsContainer = document.getElementById("cardsContainer");

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const role = roleInput.value.trim();
  const age = ageInput.value.trim();

  if (name !== "" && role !== "" && age !== "") {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardTitle = document.createElement("h2");
    cardTitle.textContent = name;

    const cardRole = document.createElement("p");
    cardRole.textContent = `Rol: ${role}`;

    const cardAge = document.createElement("p");
    cardAge.textContent = `Edad: ${age}`;

    card.appendChild(cardTitle);
    card.appendChild(cardRole);
    card.appendChild(cardAge);

    cardsContainer.appendChild(card);
    profileForm.reset();
  }
});
