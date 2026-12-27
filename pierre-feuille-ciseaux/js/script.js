// Récupérer les éléments HTML
const choices = document.querySelectorAll(".choice");

const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");

const resultMessage = document.getElementById("result-message");

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

const resetButton = document.getElementById("reset-btn");

// Les choix possibles
const options = ["pierre", "feuille", "ciseaux"];

// Les scores
let playerScore = 0;
let computerScore = 0;

// Donner un nom et un symbole à chaque choix
function getChoiceName(choice) {

    if (choice === "pierre") {
        return "✊ Pierre";
    }

    if (choice === "feuille") {
        return "✋ Feuille";
    }

    return "✌️ Ciseaux";
}

// Jouer une partie
function playGame(playerSelection) {

    // Choix aléatoire de l'ordinateur
    const computerSelection = options[
        Math.floor(Math.random() * options.length)
    ];

    // Afficher les choix
    playerChoice.textContent = getChoiceName(playerSelection);
    computerChoice.textContent = getChoiceName(computerSelection);

    // Vérifier le gagnant
    if (playerSelection === computerSelection) {

        resultMessage.textContent = "Égalité !";

    } else if (
        (playerSelection === "pierre" && computerSelection === "ciseaux") ||
        (playerSelection === "feuille" && computerSelection === "pierre") ||
        (playerSelection === "ciseaux" && computerSelection === "feuille")
    ) {

        playerScore++;
        resultMessage.textContent = "Bravo ! Tu as gagné !";

    } else {

        computerScore++;
        resultMessage.textContent = "L'ordinateur a gagné !";

    }

    // Mettre à jour les scores
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

// Cliquer sur un choix
choices.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedChoice = button.dataset.choice;

        playGame(selectedChoice);

    });

});

// Recommencer le jeu
resetButton.addEventListener("click", function() {

    playerScore = 0;
    computerScore = 0;

    playerScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;

    playerChoice.textContent = "-";
    computerChoice.textContent = "-";

    resultMessage.textContent = "Fais ton premier choix !";

});
