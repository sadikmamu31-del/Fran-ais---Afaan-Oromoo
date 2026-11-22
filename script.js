// Welcome message
console.log("Bienvenue sur Français - Afaan Oromoo !");

// Menu navigation
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Vous avez choisi : " + link.textContent);
    });
});
function checkAnswer() {
    let answer = document.getElementById("answer").value;

    if (answer === "Je travaille") {
        alert("Bravo ! Réponse correcte !");
    } else {
        alert("Réponse incorrecte. Réessaie !");
    }
}