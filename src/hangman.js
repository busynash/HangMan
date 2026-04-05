
    window.onload = function (){
    console.log("Working");
    getRandomWord();

    loadGame();
}

   var secretWord = "banana";
   var displayeWord = "";
   var guess = "";
   var letterUsedList = "";
   var wrongGuesses = 0;

  
function loadGame(){

   
   LoadImage(0);
   assigneButton();
   
   updateDisplayeLetter(20,"s");

 //get the secret word and store it 
 //load the first image 
 //prep the display word 
 //load the guessed letters
 //load functionality to the button 
 
}
function assigneButton()
{
   let input = document.getElementById("enterGuess");
   input.setAttribute("maxlength","1");
   input.setAttribute("oninput","changeCase(this)");


   let myButt = document.getElementById("submitGuess");
   myButt.setAttribute("onclick","checkguess()");

   input.addEventListener("keypress", function(event)
   {
    if(event.key === "Enter"){
        checkguess();
    }
   });
}

function changeCase(instance)
{
   let isAlpha = /^[a-zA-Z]$/;//REGEX (regular experesion)
   
   if(isAlpha.test(instance.value))
   {
      instance.value = instance.value.toUpperCase();
   }
   else
   {
      instance.value = "";
   }
}
//function called from our button
function checkguess()
{
//create var to store the input element (use the id to get it )
//grab its value by using .value 
//let theVal = document.getElementById("enterGuess").value;
//console.log(theVal); //replace it with the value
//document.getElementById("enterGuess").value = "";
//clear the value in the field 
    guess = document.getElementById("enterGuess").value.toLowerCase();
    document.getElementById("enterGuess").value = "";

    if (letterUsedList.includes(guess)) return;

    let foundMatch = false;

    for (let i = 0; i < secretWord.length; i++) {
        if (guess == secretWord[i]) {
            foundMatch = true;

            displayeWord = displayeWord.substring(0, i) + guess + displayeWord.substring(i + 1);

            updateDisplayeLetter(i, guess.toUpperCase());
        }
    }

    if (!foundMatch) {
        wrongGuesses++;
        LoadImage(wrongGuesses);
    }

   letterUsedList += guess ;
   updateUsedLetters();
   checkWin();
   checkGameOver();
}

function LoadImage(number)
{
   let imageName = `gallow${number}.png`;
   console.log(imageName);
   let imageDiv = document.getElementById("hang");
   let imageTag = `<img src="Assets/${imageName}" alt="image of hang">`;
   imageDiv.innerHTML = imageTag;
}

function updateDisplayeLetter(index, letter)
{
   if (index < displayeWord.length)
   {
      let parentDiv = document.getElementById("displayWord");
      console.log(parentDiv);
      parentDiv.children[index].innerHTML = letter;
   }
   
}

function setGuessWord()
{
   let guessDiv = document.getElementById("guessed");
   displayeWord = "";

   let lettersHTML = "";

   for(let ii = 0; ii < secretWord.length; ii++){
      displayeWord += "_";
      lettersHTML += "<span>_</span>";
   }

   guessDiv.innerHTML = `
      <div id="displayWord">${lettersHTML}</div>
      <div id="usedLetters"></div>
   `;
}

function getRandomWord()
{
    let randNum = Math.floor(Math.random() * 5) + 4;

    window.fetch(`https://random-words-api.kushcreates.com/api?language=en&words=1&length=${randNum}`)
    .then((response) => {
        if(!response.ok){

            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })

    .then((data) => {
        console.log(data);

        secretWord = data[0].word;
        setGuessWord();
    })
    .catch((error) => {
        console.log(error);
    })
}

function updateUsedLetters()
{
   let usedDiv = document.getElementById("usedLetters");
   usedDiv.innerHTML = letterUsedList.toUpperCase();
}

function checkWin() {
    if (displayeWord === secretWord) {
        showEndMessage("🎉 YOU WIN!");
    }
}

function checkGameOver() {
    if (wrongGuesses >= 6) {
        showEndMessage("💀 GAME OVER<br>Word was: " + secretWord);
    }
}

function showEndMessage(message) {
    let msgDiv = document.createElement("div");

    msgDiv.id = "endMessage"; 
    msgDiv.innerHTML = message;

    document.body.appendChild(msgDiv);

    document.getElementById("submitGuess").disabled = true;

    setTimeout(() => {
        location.reload();
    }, 4000);
}
