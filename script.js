let humanScore = 0;
let computerScore = 0;

function getcomputerChoice(){

    const randomNumber = Math.random()

    if(randomNumber < 0.33){
        return "rock"
    }else if(randomNumber < 0.66){
        return "paper"
    }else{
        return "scissors"
    }

}

const rockBtn = document.getElementById("rockBtn");
const paperBtn = document.getElementById("paperBtn");
const scissorsBtn = document.getElementById("scissorsBtn");
const roundMessage = document.getElementById("roundMessage");
const humanScoreDisplay = document.getElementById("humanScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

function playRound(humanChoice, computerChoice){

    if(humanChoice === computerChoice){
        roundMessage.textContent = `It's a tie! You both chose ${humanChoice}.`;
        return;
    }

    if(
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ){
        humanScore++;
        humanScoreDisplay.textContent = humanScore;
        roundMessage.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
    }else{
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        roundMessage.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
    }

}

rockBtn.addEventListener("click", () =>{
    playRound("rock", getcomputerChoice());
});

paperBtn.addEventListener("click", () =>{
    playRound("paper", getcomputerChoice());
});

scissorsBtn.addEventListener("click", () =>{
    playRound("scissors", getcomputerChoice());
});

