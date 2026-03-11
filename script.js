let randomNumber = Math.ceil(Math.random() * 100);
let inputValue = document.getElementById("inputValue");
let resultantText = document.getElementById("resultantText");

function checkIsRightGuess() {
    let userNumber = parseInt(inputValue.value);
    inputValue.value = "";
    if (userNumber === randomNumber) {
        resultantText.textContent = "Congratulations! You got it right.";
        resultantText.style.backgroundColor = "green";
        randomNumber = Math.ceil(Math.random() * 100);
    }
    else if (userNumber < randomNumber) {
        resultantText.textContent = "Too Low! Try Again.";
        resultantText.style.backgroundColor = "red";
    }
    else if (userNumber > randomNumber) {
        resultantText.textContent = "Too High! Try Again.";
        resultantText.style.backgroundColor = "red";
    }
    else {
        resultantText.textContent = "Please provide a valid input.";
        resultantText.style.backgroundColor = "red";
    }
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        checkIsRightGuess();
    }
}