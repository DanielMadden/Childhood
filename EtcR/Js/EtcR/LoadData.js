
    var MovementDenied = true

    var NewPlayer = false

    var GameLoaded = false

    var CakeCoins = 0
    var LoadedCoins = false

    var Score = 0
    var LoadedScore = false

    var Head = "Load"
    var LoadedSkin = false

function BeginGameLoad() {

    setInterval(function(){

        //Load Coins
        if (LoadedCoins == false) {
            if (localStorage.CakeCoins > CakeCoins) {CakeCoins = ++CakeCoins}
            if (localStorage.CakeCoins == CakeCoins) {LoadedCoins = true}
        }

        //Load Score
        if (LoadedScore == false) {
            if (localStorage.Score > Score) {Score = ++Score}
            if (localStorage.Score == Score) {LoadedScore = true}
        }

        //Stop Someone From "Hacking" The Coins And Score
        if (LoadedCoins == true) {localStorage.CakeCoins = CakeCoins}
        if (LoadedScore == true) {localStorage.Score = Score}

    },1)

    setTimeout(function(){

        //Load Head
        if (localStorage.EquippedHead == "True") {Head = localStorage.Head;EaterImage.src = Head}
        else {EaterImage.src = "Images/ETCR/Skins/Male/Original.png"}

    },4000)

    setTimeout(function(){

        //If nothing is happening, assume this person has never played, and say he is a NewPlayer
        if (CakeCoins == 0 && Score == 0) {NewPlayer = true}

    },1500)

}