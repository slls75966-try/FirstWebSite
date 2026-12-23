const button = document.getElementById("demoButton");
const message = document.getElementById("message");

if (button && message) {
  button.addEventListener("click", () => {
    message.textContent = "Bravo ! JavaScript fonctionne correctement.";
  });
}
