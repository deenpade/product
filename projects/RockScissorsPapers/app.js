const PSS = ["Камень", "Ножницы", "Бумага"];

function playGame(playerChoice) {
    const computerChoice = PSS[Math.floor(Math.random() * PSS.length)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "Ничья!";
    } else if (
        (playerChoice === "Камень" && computerChoice === "Ножницы") ||
        (playerChoice === "Ножницы" && computerChoice === "Бумага") ||
        (playerChoice === "Бумага" && computerChoice === "Камень")
    ) {
        result = "Ты выиграл!";
    } else {
        result = "Компьютер выиграл!";
    }

    const resultElement = document.getElementById("ResultElement");
    resultElement.innerHTML = `Твой выбор - ${playerChoice}, <br> Компьютер - ${computerChoice}. <br> Итог: ${result}`;
}

function Stone() {
    playGame("Камень");
}

function Scissors() {
    playGame("Ножницы");
}

function Paper() {
    playGame("Бумага");
}
