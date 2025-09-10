let boxes=document.querySelectorAll(".box")
let resetbtn=document.querySelector("#reset")
let msgwin=document.querySelector("#msg-win")
let msgcontainer=document.querySelector(".msg")
let newbtn=document.querySelector("#new")

let turnO=true;
let winningpt=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
let clicks=0;

boxes.forEach((box)=>{
   box.addEventListener("click",()=>{
    if(turnO){
        box.innerText="O";
        turnO=false;
    }else{
        box.innerText="X";
        turnO=true;
    }
    clicks++;
    box.disabled=true;

    checkForWinner();
});
});

if(clicks===9){
    msgwin.innerText="Its a draw.";
}
const checkForWinner=()=>{
    for(let win of winningpt){
        let val1=boxes[win[0]].innerText;
        let val2=boxes[win[1]].innerText;
        let val3=boxes[win[2]].innerText;

    if(val1!="" && val2!="" && val3!=""){
        if(val1===val2 && val2===val3){
          displayWinner(val1);
        }
    }
    }
}
const resetGame=()=>{
    turnO="true";
    enableboxes(); //To start new game with enabled boxes
    msgcontainer.classList.add("invisible");
}

//Logic for diabling boxes
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
//Logic for enabling boxes
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false; 
        box.innerText="";
    }
}
//to reset game

const displayWinner=(winner)=>{
    msgwin.innerText=`Congratulations, Winner is "${winner}"`;
    msgcontainer.classList.remove("invisible");
    disableboxes();
}

//Reset Button
resetbtn.addEventListener("click",resetGame);
//New Button
newbtn.addEventListener("click",resetGame);
