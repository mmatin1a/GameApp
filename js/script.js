
let fstScreen = document.getElementById("fstScreen")
let name = document.getElementById("name")
let gameBtn = document.getElementById("gameBtn")
let errorMassage = document.getElementById("errorMassage")
let secondScreen = document.getElementById("secondScreen")
let playerOne = document.getElementById("playerOne")
let number = document.getElementById("number")
let playBtn = document.getElementById("playBtn")
let errorMassages = document.getElementById("errorMassages")

let thirdScreen = document.getElementById("thirdScreen")
let playerTwoName = document.getElementById("playerTwoName")
let playBtnTwo = document.getElementById("playBtnTwo")

let fourthScreen = document.getElementById("fourthScreen")
let secondPlayer = document.getElementById("secondPlayer")
let secondPlayerNumber = document.getElementById("secondPlayerNumber")
let playBtnThree = document.getElementById("playBtnThree")
let winMassages = document.getElementById("winMassages")




 
gameBtn.addEventListener ("click", () =>{
    if (name.value == "") {
        errorMassage.removeAttribute("disabled");
    } 
    else
    
    {
       
        fstScreen.style.display = "none";
        secondScreen.style.display = "flex";
        playerOne.innerText = name.value;
        
    }
})


playBtn.addEventListener ("click", () =>{
    if (number.value == "") {
        errorMassages.removeAttribute("disabled");
    }
    else{
        secondScreen.style.display = "none";
        thirdScreen.style.display = "flex"

    }
})



playBtnTwo.addEventListener ("click", () =>{
      
    secondPlayer.innerText = playerTwoName.value
    thirdScreen.style.display = "none"
    fourthScreen.style.display = "flex"
 
})

playBtnThree.addEventListener("click", () =>{
    if (number.value == secondPlayerNumber.value){

        winMassages.innerText = `Congratulations! ${playerTwoName.value}; You win the game.`
        winMassages.style.color = "#023020"

    }
    else{
        winMassages.innerText = `Sorry! ${playerTwoName.value}; you loose the game.`
        winMassages.style.color = "red"
    }
})