
const choices = ["rock", "paper", "scissors"];
const choiceEmojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

let playerChoice = "";
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
let roundHistory = [];

const choiceButtons = document.querySelectorAll(".choice");
const playButton = document.getElementById("play-button");
const resetButton = document.getElementById("reset-button");

choiceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectChoice(button.dataset.choice);
    });
});

playButton.addEventListener("click", playGame);
resetButton.addEventListener("click", restartGame);

function selectChoice(choice) {
    playerChoice = choice;
    playButton.disabled = false;

    choiceButtons.forEach(function (button) {
        const isSelected = button.dataset.choice === choice;
        button.setAttribute("aria-pressed", isSelected);
    });

    const result = document.getElementById("result");
    result.textContent = "You picked " + choice + ". Ready to play?";
    result.removeAttribute("data-outcome");
}

function playGame() {
    if (playerChoice === "") {
        return;
    }

    // Pick a random item from the choices array for the computer.
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];
    let outcome = "draw";
    let message = "It's a tie! You both picked " + playerChoice + ".";

    // Conditions compare the two moves and decide who wins this round.
    if (playerChoice === computerChoice) {
        outcome = "draw";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        outcome = "win";
        playerScore++;
        message = "You win! " + capitalize(playerChoice) + " beats " + computerChoice + ".";
    } else {
        outcome = "lose";
        computerScore++;
        message = "Computer wins! " + capitalize(computerChoice) + " beats " + playerChoice + ".";
    }

    roundNumber++;
    roundHistory.unshift({ playerChoice, computerChoice, outcome });
    roundHistory = roundHistory.slice(0, 5);

    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("computer-score").textContent = computerScore;
    document.getElementById("round-count").textContent = "Round " + roundNumber;
    document.getElementById("player-pick").textContent = choiceEmojis[playerChoice] + " " + capitalize(playerChoice);
    document.getElementById("computer-pick").textContent = choiceEmojis[computerChoice] + " " + capitalize(computerChoice);

    const result = document.getElementById("result");
    result.textContent = message;
    result.dataset.outcome = outcome;

    renderHistory();
}

function renderHistory() {
    const historyList = document.getElementById("history-list");
    historyList.replaceChildren();

    if (roundHistory.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-history";
        emptyMessage.textContent = "Your last few rounds will show up here.";
        historyList.append(emptyMessage);
        return;
    }

    // A loop makes one history row for every saved round.
    roundHistory.forEach(function (round, index) {
        const item = document.createElement("li");
        item.className = "history-item";

        const matchup = document.createElement("span");
        matchup.innerHTML = "<strong>" + (roundNumber - index) + ".</strong> " +
            choiceEmojis[round.playerChoice] + " vs " + choiceEmojis[round.computerChoice];

        const outcome = document.createElement("span");
        outcome.className = "history-result " + round.outcome;
        outcome.textContent = round.outcome === "win" ? "Win" : round.outcome === "lose" ? "Loss" : "Draw";

        item.append(matchup, outcome);
        historyList.append(item);
    });
}

function restartGame() {
    playerChoice = "";
    playerScore = 0;
    computerScore = 0;
    roundNumber = 0;
    roundHistory = [];

    document.getElementById("player-score").textContent = "0";
    document.getElementById("computer-score").textContent = "0";
    document.getElementById("round-count").textContent = "Round 0";
    document.getElementById("player-pick").textContent = "—";
    document.getElementById("computer-pick").textContent = "—";

    const result = document.getElementById("result");
    result.textContent = "Choose a move to get started!";
    result.removeAttribute("data-outcome");
    playButton.disabled = true;

    choiceButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", "false");
    });

    renderHistory();
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
