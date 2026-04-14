//Game

    //Variables
    var CakeTypo = 1;
    var CakeMulti = CakeTypo*0;
    var HSpeed = 200;
    var HSHold = HSpeed;
    var ZSpeed = HSpeed;
    var ZSummonCountDown = 20;
    var Mode = 0;
    var CurrentCome = 0;
    var Income = 0;
    var MagnetPower = 0;
    var SpeedPower = 0;
    var TwinPower = 0;
    var TriplePower = 0;
    var Teleportation = 0;
    var TpPower = 0;
    var PowTimer = "Power Not Active";
    //ArrowPad Vars
    var UpHold = false;
    var DownHold = false;
    var CenterHold = false;
    var CenterPass = false;
    var LeftHold = false;
    var RightHold = false;
    var LastKey = "Unknown";
    var Loaded = true;

    //Sounds
    var Eat = new Audio("Sounds/ETC/Pling.ogg");
    var Buy = new Audio("Sounds/ETC/MoneySound.wav");

    //Function Main
    function ShowSpeed () {

	alert(HSpeed + " Pixels Per Second");

};

	function ShowCome () {

	alert(CurrentCome + " CakeCoins per 12 seconds\n" + CurrentCome*5 + " CakeCoins per Minute\n"
		+ CurrentCome*300 + " CakeCoins per Hour");

	};
    
    function MRes () {

    	Cake.x = 32 + (Math.random() * (canvas.width - 64));
		Cake.y = 32 + (Math.random() * (canvas.height - 64));

    }; 

    function HRes () {

    	Player.x = canvas.width / 2;
		Player.y = canvas.height / 2;

    };

    //Create the canvas
	var canvas = document.createElement("canvas");
	var ctx = canvas.getContext("2d");
	canvas.width = 690;
	canvas.height = 320;
	document.body.appendChild(canvas);

//Background image
var bgReady = false;
var bgImage = new Image();
bgImage.onload = function () {
	bgReady = true;
};
bgImage.src = "Images/ETCR/BG/GrassB.png";

//Player image
var EaterReady = false;
var EaterImage = new Image();
EaterImage.onload = function () {
	EaterReady = true;
};
EaterImage.src = "Images/ETCR/Skins/Male/Original.png";

//Cake image
var CakeReady = false;
var CakeImage = new Image();
CakeImage.onload = function () {
	CakeReady = true;
};
CakeImage.src = "Images/ETCR/Cakes/Original.png";

//Game objects
var Player = {
	speed: HSpeed //movement in pixels per second
};
var Cake = {}; Cake.y = canvas.height / 2
var zombie = {}; Cake.x = canvas.width / 2 + 16

//-----------------------------------------------------------------------------------------------------

//Handle keyboard controls
var keysDown = {};

addEventListener("keydown", function (e) {
	keysDown[e.keyCode] = true;
}, false);

addEventListener("keyup", function (e) {
	delete keysDown[e.keyCode];
}, false);

//Reset the game when the player catches a Cake
var reset = function () {

	//Throw the Cake somewhere on the screen randomly
	Cake.x = 32 + (Math.random() * (canvas.width - 64));
	Cake.y = 32 + (Math.random() * (canvas.height - 64));
};

//---------------------------------------------------------------------------------------------------------------------

//Update game objects
var update = function (modifier) {
	if (87 in keysDown) { //Player holding W
		UpHold = true;
		LastKey = "W";
		if (TutorialProgress == "2/8") {TutorialProgress = "3/8";setTimeout(function(){TutorialPartThree()},2000)}
	}
	else {UpHold = false}
	if (83 in keysDown) { //Player holding S
		DownHold = true;
		LastKey = "S";
		if (TutorialProgress == "2/8") {TutorialProgress = "3/8";setTimeout(function(){TutorialPartThree()},2000)}
	}
	else {DownHold = false}
	if (65 in keysDown) { //Player holding A
		LeftHold = true;
		LastKey = "A";
		if (TutorialProgress == "2/8") {TutorialProgress = "3/8";setTimeout(function(){TutorialPartThree()},2000)}
	}
	else {LeftHold = false}
	if (68 in keysDown) { //Player holding D
		RightHold = true;
		LastKey = "D";
		if (TutorialProgress == "2/8") {TutorialProgress = "3/8";setTimeout(function(){TutorialPartThree()},2000)}
	}
	else {RightHold = false}
	if (32 in keysDown) { //Player holding Space
		CenterHold = true;
		if (TutorialProgress == "3/8") {TutorialProgress = "4/8";StopMoving = true;setTimeout(function(){TutorialPartFour()},500)}
	}
	else {CenterHold = false}

	//Arrowpad Release
	if (UpHold == false) { //Player "holding" Up Button
		document.getElementById("UpButton").src="Images/ETCR/Controls/ArrowUp.png";
	}
	if (DownHold == false) { //Player "holding" Down Button
		document.getElementById("DownButton").src="Images/ETCR/Controls/ArrowDown.png";
	}
	if (CenterHold == false) { //Player "holding" Center Button
		document.getElementById("CenterButton").src="Images/ETCR/Controls/Circle.png"
	}
	if (LeftHold == false) { //Player "holding" Left Button
		document.getElementById("LeftButton").src="Images/ETCR/Controls/ArrowLeft.png";
	}
	if (RightHold == false) { //Player "holding" Right Button
		document.getElementById("RightButton").src="Images/ETCR/Controls/ArrowRight.png";
	}

	//Arrowpad Hold (Must be below so it overrules release)
	if (CenterHold == true) { //Player "holding" Center Button
		//Eliminate all glitches
		document.getElementById("CenterButton").src="Images/ETCR/Controls/CircleActivated.png"
		document.getElementById("UpButton").src="Images/ETCR/Controls/ArrowUp.png";
		document.getElementById("DownButton").src="Images/ETCR/Controls/ArrowDown.png";
		document.getElementById("LeftButton").src="Images/ETCR/Controls/ArrowLeft.png";
		document.getElementById("RightButton").src="Images/ETCR/Controls/ArrowRight.png";
		UpHold = false;
		DownHold = false;
		RightHold = false;
		LeftHold = false;
		if (LastKey == "W") {delete keysDown[87]}
		if (LastKey == "S") {delete keysDown[83]}
		if (LastKey == "A") {delete keysDown[65]}
		if (LastKey == "D") {delete keysDown[68]}
	}
	if (UpHold == true) { //Player "holding" Up Button
		Player.y -= Player.speed * modifier;
		document.getElementById("CenterButton").src="Images/ETCR/Controls/CircleActivated.png"
		document.getElementById("UpButton").src="Images/ETCR/Controls/ArrowUpActivated.png";
	}
	if (DownHold == true) { //Player "holding" Down Button
		Player.y += Player.speed * modifier;
		document.getElementById("CenterButton").src="Images/ETCR/Controls/CircleActivated.png"
		document.getElementById("DownButton").src="Images/ETCR/Controls/ArrowDownActivated.png";
	}
	if (LeftHold == true) { //Player "holding" Left Button
		Player.x -= Player.speed * modifier;
		document.getElementById("CenterButton").src="Images/ETCR/Controls/CircleActivated.png"
		document.getElementById("LeftButton").src="Images/ETCR/Controls/ArrowLeftActivated.png";
	}
	if (RightHold == true) { //Player "holding" Right Button
		Player.x += Player.speed * modifier;
		document.getElementById("CenterButton").src="Images/ETCR/Controls/CircleActivated.png"
		document.getElementById("RightButton").src="Images/ETCR/Controls/ArrowRightActivated.png"
	}

//------------------------------------------------------------------------------------------------------

	//Testfor cake contact
	if (
		Player.x <= (Cake.x + 16)
		&& Cake.x <= (Player.x + 16)
		&& Player.y <= (Cake.y + 16)
		&& Cake.y <= (Player.y + 16)
	) {
		EatCakeSound.play(); //Play Sound
		CakeCoins = CakeCoins + CakeTypo; //Add CakeCoins To CakeTypod
		CakeCoins = CakeCoins + CakeMulti; //Multiplier
		Score = ++Score; //Increment Score
		localStorage.Score = Score //Save Score
		localStorage.CakeCoins = CakeCoins //Save CakeCoins

		//ZSummonCountDown = ZSummonCountDown - 1;
		MRes();

		//Tutorial
		if (TutorialProgress == "4/8" && Score == 1) {TutorialProgress = "5/8";TutorialPartFive()}
		if (TutorialProgress == "5/8" && Score == 5) {TutorialProgress = "6/8";TutorialPartSix()}
	}

	//ScreenWrap
	if (Player.x > canvas.width) {Player.x = -16};
	if (Player.x < -16) {Player.x = canvas.width};
	if (Player.y < -16) {Player.y = canvas.height};
	if (Player.y > canvas.height) {Player.y = -16};

};

//Draw everything
var render = function () {
	if (bgReady) {
		ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
	}

	if (EaterReady) {
		ctx.drawImage(EaterImage, Player.x, Player.y);
	}

	if (CakeReady) {
		ctx.drawImage(CakeImage, Cake.x, Cake.y);
	}

	//Score
	ctx.fillStyle = "rgb(250, 250, 250)";
	ctx.font = "25px Helvetica";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("Cake Coins: " + CakeCoins, 10, 10);
	ctx.fillText("Score: " + Score, 10, 35);
};

//The main game loop
var main = function () {
	var now = Date.now();
	var delta = now - then;

	if (MovementDenied == false) {update(delta / 1000);}
	render();

	then = now;
};

//The main speed loop
setInterval(function FixSpeed() {Player.speed = HSpeed}, 1000);

//Start
Player.x = canvas.width / 2 - 16; Player.y = canvas.height / 2;
var then = Date.now();
setInterval(main, 1); //Execute as fast as possible