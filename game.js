const sequence = [];
const userInput = [];
const button = document.querySelectorAll(".btn");
const buttonColors = ["green", "red", "yellow", "blue"];
let gameStart = false;
let canClick = false;

addEventListener("keydown", function (event) {
  if ((event.key === "A" || event.key === "a") && !gameStart) {
    gameStart = true;
    document.getElementById("level-title").innerText = `Level ${sequence.length + 1}.`;
    nextSequence();
    console.log(`Game Sequence: ${sequence}`);
  }
});
//to determine what button was clicked
function buttonClicked() {
    for (let i = 0; i < button.length; i++) {
        button[i].addEventListener("click", function () {
            if (!canClick) return;
            const buttonHandler = this.id;
            userInput.push(buttonHandler);
            makesound(buttonHandler);
            onpressed(buttonHandler);
            answerChecker(userInput.length - 1);
            console.log(`User Input: ${userInput}`);
        });
    }
}
// To compare the user input and the game sequence
function answerChecker(currentlevel) {
  if (userInput[currentlevel] !== sequence[currentlevel]) {
    document.getElementById("level-title").innerHTML = "Game Over, Press 'A' Key to Restart";
    gameStart = false;
    canClick = false;
    new Audio(`./sounds/wrong.mp3`).play();
    document.body.classList.add("game-over");
    setTimeout(function () {
      document.body.classList.remove("game-over");
    }, 100);
    startOver();
  } 
  else if (userInput.length === sequence.length) {
    setTimeout(function () {
      userInput.length = 0;
      nextSequence();
      document.getElementById(
        "level-title"
      ).innerText = `Level ${sequence.length}.`;
      console.log(`Game Sequence: ${sequence}`);
    }, 1000);
  }
}
// To reset the game input and sequence
function startOver() {
  sequence.length = 0;
  userInput.length = 0;
}
// To Generate Random Sequence for the game
function nextSequence() {
  const randomNumber = Math.floor(Math.random() * 4);
  canClick = true;
  const randomChosenColor = buttonColors[randomNumber];
  sequence.push(randomChosenColor);
  makesound(randomChosenColor);
  onpressed(randomChosenColor);
}
// To play Sound base on what button was pressed
function makesound(key) {
  let soundFile = "";
  switch (key) {
    case "green":soundFile = "green";break;
    case "red":soundFile = "red";break;
    case "yellow":soundFile = "yellow";break;
    case "blue":soundFile = "blue";break;
    default: break;
  }
  if (soundFile) {
    new Audio(`./sounds/${soundFile}.mp3`).play();
  }
}
// Add animation to the button when pressed
function onpressed(currentkey) {
  const activebutton = document.querySelector(`.${currentkey}`);
  activebutton.classList.add("pressed");
  setTimeout(function () {
    activebutton.classList.remove("pressed");
  }, 100);
}
buttonClicked();

