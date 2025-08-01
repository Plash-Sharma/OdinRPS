function getComputerChoice(){
    let val=Math.floor(Math.random()*3);
    let comp="";
    if(val==0)
        comp="ROCK";
    else if(val==1)
        comp="PAPER";
    else
        comp="SCISSOR";
    return comp;
}




function getHumanChoice(){
    let a=prompt("INPUT YOUR CHOICE IN CAPITAL LETTERS OUT OF ROCK,PAPER OR SCISSOR : ");
    return a;
}


let humanScore=0;
let computerScore=0;


function playRound(humanChoice="ROCK",computerChoice){
    if(humanChoice=="ROCK" && computerChoice=="PAPER")
    {
        computerScore++;
        console.log("You Loose");
    }
    else if(humanChoice=="PAPER" && computerChoice=="ROCK")
    {
        humanScore++;
        console.log("You win");
    }
    else if(humanChoice=="SCISSOR" && computerChoice=="PAPER")
    {
        humanScore++;
        console.log("You win");
    }
    else if(humanChoice=="PAPER" && computerChoice=="SCISSOR")
    {
        computerScore++;
        console.log("You Loose");
    }
    else if(humanChoice=="ROCK" && computerChoice=="SCISSOR")
    {
        humanScore++;
        console.log("You win");
    }
    else if(humanChoice=="SCISSOR" && computerChoice=="ROCK")
    {
        computerScore++;
        console.log("You Loose");
    }
    else
    {
        console.log("Draw");
    }
    console.log(`Human Score : ${humanScore}`);
    console.log(`Computer Score : ${computerScore}`);
}

function playGame()
{
    for(let i=0;i<5;i++)
    {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection,computerSelection)
    }
}


playGame()

if(humanScore>computerScore)
{
    console.log("You Win the Game");
}
else if(humanScore<computerScore)
{
    console.log("You Lose the Game");
}
else{
    console.log("Its a Draw");
}
