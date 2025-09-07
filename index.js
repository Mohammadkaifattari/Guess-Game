function startbtn() {
    var randomnum = Math.floor(Math.random() * 10); //
    var num = +prompt("Guess the number (0-9):");

    if (num === randomnum) {
        alert(" Congrats! You guessed the right number!");
    } else {
        alert(" Wrong guess! The number was " + randomnum);
        var playAgain = confirm("Do you want to play again?");
        if (playAgain) {
            startbtn(); 
        } else {
            alert("Thanks for playing!");
        }
    }
}