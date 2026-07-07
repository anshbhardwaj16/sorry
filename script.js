const notes = {
  gentle:
    "I am sorry for making you carry the weight of something I should have handled with care.",
  direct:
    "I hurt you, and I am not going to dress that up. I am sorry, and I will do better.",
  hopeful:
    "I am sorry. I want to rebuild trust in small, honest ways that you can actually feel.",
};

const buttons = document.querySelectorAll(".tone-button");
const noteText = document.querySelector("#noteText");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    noteText.textContent = notes[button.dataset.tone];
  });
});
