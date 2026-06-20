let boxes = document.querySelectorAll(".box");

let turn = "X";
let isGameOver = false;

let xScore = 0;
let oScore = 0;
let draw = 0;

boxes.forEach(box => {

    box.innerHTML = "";

    box.addEventListener("click", () => {

        if (!isGameOver && box.innerHTML === "") {

            box.innerHTML = turn;

            checkWin();
            checkDraw();

            if (!isGameOver) {
                changeTurn();
            }
        }
    });
});

function changeTurn() {

    if (turn === "X") {
        turn = "O";
        document.querySelector(".bg").style.left = "85px";
    } else {
        turn = "X";
        document.querySelector(".bg").style.left = "0px";
    }
}


function checkWin() {

    let winConditions = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for (let i = 0; i < winConditions.length; i++) {

        let v0 = boxes[winConditions[i][0]].innerHTML;
        let v1 = boxes[winConditions[i][1]].innerHTML;
        let v2 = boxes[winConditions[i][2]].innerHTML;

        if(xScore + oScore + draw < 5){

            if (v0 !== "" && v0 === v1 && v0 === v2) {
    
                isGameOver = true;
    
                document.querySelector("#results").innerHTML =
                    turn + " Wins 🎉";
    
                document.querySelector("#play-again").style.display =
                    "inline-block";
    
                
                if (turn === "X") {
                    xScore++;
                    document.querySelector("#x-score").innerHTML = xScore;
                } else {
                    oScore++;
                    document.querySelector("#o-score").innerHTML = oScore;
                }
    
                for (let j = 0; j < 3; j++) {
    
                    boxes[winConditions[i][j]].style.backgroundColor =
                        "blue";
    
                    boxes[winConditions[i][j]].style.color =
                        "white";
                }
    
                break;
            }
        }
        else{

            let win = xScore > oScore?"X is the over all winner":"O is the over all winner";
            document.querySelector("#overallwinner").innerHTML=win;
            document.querySelector("#chance").innerHTML="Your chances are over click reset to continue";
            break;
            
        }
    }
}

function checkDraw() {

    if (!isGameOver) {

        let isDraw = true;

        boxes.forEach(box => {

            if (box.innerHTML === "") {
                isDraw = false;
            }
        });

        if (isDraw) {

            isGameOver = true;
            draw++;
            document.querySelector("#draw").innerHTML=draw;
            document.querySelector("#results").innerHTML =
                "It's a Draw 🤝";

            document.querySelector("#play-again").style.display =
                "inline-block";
        }
    }
}

document.querySelector("#play-again").addEventListener("click", () => {

    isGameOver = false;
    turn = "X";

    document.querySelector(".bg").style.left = "0px";

    document.querySelector("#results").innerHTML = "";

    document.querySelector("#play-again").style.display = "none";

    boxes.forEach(box => {

        box.innerHTML = "";

        box.style.removeProperty("background-color");
        box.style.color = "white";
    });
});

document.querySelector("#reset-score").addEventListener("click", () => {

    xScore = 0;
    oScore = 0;
    draw = 0;

    document.querySelector("#x-score").innerHTML = xScore;
    document.querySelector("#o-score").innerHTML = oScore;
    document.querySelector("#draw").innerHTML=draw;

    isGameOver = false;
    turn = "X";

    document.querySelector(".bg").style.left = "0px";

    document.querySelector("#results").innerHTML = "";

    document.querySelector("#overallwinner").innerHTML="";

    document.querySelector("#chance").innerHTML="";

    document.querySelector("#play-again").style.display = "none";

    boxes.forEach(box => {

        box.innerHTML = "";

        box.style.removeProperty("background-color");
        box.style.color = "white";
    });
});