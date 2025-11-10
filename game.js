let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const gencompchoice = () => {

    const options = ["rock","paper","scissors"]
    //roch paper sissors
    const randomindx =   Math.floor(Math.random() * 3);
    return options[randomindx];
}

const drawgame = () => {
    msg.innerText = "Game Draw! PLay Again!"
    msg.style.backgroundColor = "#081b31";
    
};

const showwinner = (userwin, userchoice, compchoice) =>{
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You win!! your ${userchoice} beats ${compchoice}`
        msg.style.backgroundColor = "green";
    }else{
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `You Losse, computers ${compchoice} beats your ${userchoice}`
        msg.style.backgroundColor = "red";
    }
};

const playgame = (userchoice) =>{
    //gen comp choice
    const compchoice = gencompchoice();

    if(userchoice === compchoice){
        //draw
        drawgame();
    }
    else{
        let userwin = true;
        if(userchoice === "rock"){
            //scissors rock
           userwin=  compchoice === "paper" ? false : true;
        } else if(userchoice === "paper"){
            //rock scissors
           userwin = compchoice === "scissors" ? false : true;
        }else{
            //rock paper
           userwin =  compchoice === "rock" ? false : true;
            
        }

        showwinner(userwin, userchoice, compchoice);
    }
};

 choices.forEach((choice) =>{
    choice.addEventListener("click",() => {

        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
    
});