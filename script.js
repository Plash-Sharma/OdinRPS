let playerScore = 0;
let computerScore = 0;

document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.querySelector('.start-button');
    startButton.addEventListener('click', () => {
        Rounds();
    });
}); // OK

// FIX: Core game logic couldn’t “wait” for player clicks.
//      Converted to async and await to run rounds one-by-one AFTER a click.
async function Rounds(){
    for(let i=0; i<5; i++){
        await PlayRound(); // FIX: await ensures we wait for a player click before continuing
        const roundNumber = document.querySelector('#round-number');
        roundNumber.textContent = i + 1;
        if (playerScore === 3 || computerScore === 3) {
            break;
        }
    }
}

// FIX: Make PlayRound async to await player selection properly.
async function PlayRound(){
    let playerSelection = await GetPlayerSelection(); // FIX: previously returned undefined; now we await user click
    let computerSelection = GetComputerSelection();
    let result = DetermineWinner(playerSelection, computerSelection);
    UpdateScores(result);
    DisplayRoundResult(playerSelection, computerSelection, result);
}

// FIX: Turned into a Promise to resolve ONLY when a button is clicked.
//      Previously it added listeners but returned immediately (undefined selection).
function GetPlayerSelection() {
    return new Promise((resolve) => { // FIX: Promise lets us wait for the user's click
        let selection;
        const buttons = document.querySelectorAll('.options button');
        const controller = new AbortController(); // FIX: will cancel other listeners once one is clicked

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                selection = button.id;

                const yourChoice = document.querySelector('#your-choice');
                const yourChoiceImg = document.querySelector('#your-choice-img'); 
                // FIX: #your-choice-img didn’t exist earlier; added it in HTML below.

                yourChoice.textContent = selection;
                yourChoiceImg.src = `./images/${selection.toLowerCase()}.png`; 
                // FIX: This expects filenames rock.png, paper.png, scissor.png (lowercase).

                controller.abort(); // FIX: remove other pending listeners for this round
                resolve(selection); // FIX: finally return the user's choice
            }, { once: true, signal: controller.signal }); // FIX: once per round, auto-removed or aborted
        });
    });
}

function GetComputerSelection() {
    const choices = ['Rock', 'Paper', 'Scissor'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    const selection = choices[randomIndex];

    const computerChoice = document.querySelector('#computer-choice');
    const computerChoiceImg = document.querySelector('#computer-choice-img');


    computerChoice.textContent = selection;
    computerChoiceImg.src = `./images/${selection.toLowerCase()}.png`; 


    return selection;
}

function DetermineWinner(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return 'draw';
    } else if (
        (playerSelection === 'Rock' && computerSelection === 'Scissor') ||
        (playerSelection === 'Paper' && computerSelection === 'Rock') ||
        (playerSelection === 'Scissor' && computerSelection === 'Paper')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

function UpdateScores(result) {
    if (result === 'player') {
        playerScore++;
    } else if (result === 'computer') {
        computerScore++;
    }
    document.querySelector('#your-score').textContent = playerScore;
    document.querySelector('#computer-score').textContent = computerScore;
}

function DisplayRoundResult(playerSelection, computerSelection, result) {
    const resultElement = document.querySelector('.result'); 

    resultElement.textContent = `You chose ${playerSelection}, Computer chose ${computerSelection}. Result: ${result}`;
}
