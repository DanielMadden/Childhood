//Get Canvas
var canvas = document.getElementById("GameCanvas");
var ctx = canvas.getContext("2d");
canvas.width = 1200;
canvas.height = 600;

// Background image
var bgReady = false;
var bgImage = new Image();
bgImage.onload = function () {
	bgReady = true;
};
bgImage.src = "Images/ETC2/GrassBackground.png";

//Render Everything
var render = function () {
	if (bgReady) {
		ctx.drawImage(bgImage, 0, 0);
	};

// Game Loop
var main = function () {
	var now = Date.now();
	var delta = now - then;

	update(delta / 1000);
	render();

	then = now;
};

// Start Game
reset();
var then = Date.now();
setInterval(main, 1); // Drawing Loop