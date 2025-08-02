let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".message-container");
let msg = document.querySelector("#msg");

let turnO = true;

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const Winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

let isDraw = 0;

boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        let check = checkWinner();
        if(check === "draw"){
            msg.innerText = "It's a Draw!";
            msgContainer.classList.remove("hide");
            disabledBoxes();
        }
    });
});

const disabledBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showwinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
}

const checkWinner = () => {
    for(let pattern of Winpattern){
    let posval = boxes[pattern[0]].innerText;
    let posval2 = boxes[pattern[1]].innerText;
    let posval3 = boxes[pattern[2]].innerText;

    if(posval != "" && posval2 != "" && posval3 != ""){
        if(posval === posval2 && posval2 === posval3){
            showwinner(posval);
        }
    }
    }
    
    //check if all boxes are filled(Draw condition)
    let allfilled = [...boxes].every((box) => box.innerText !== "");  //[...boxes] is used to convert NodeList to an array. so that we can use array methods like every.
    if(allfilled){                                                    // array.every(element => condition) checks if all elements satisfy the condition.
        return "draw"; 
    }
};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);