
//
//			+===============================================+
//			|			 Dan's Awesome Js Code 				|
//			+===============================================+
//

// Create the canvas
var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
canvas.width = 1200;
canvas.height = 600;
document.body.appendChild(canvas);

//-------------------------------------------------------------------------//

 function getMousePos(canvas, evt) {
        var rect = canvas.getBoundingClientRect();
        return {
          x: evt.clientX - rect.left,
          y: evt.clientY - rect.top
        };
      }
      canvas.addEventListener('mousemove', function(evt) {
        var mousePos = getMousePos(canvas, evt);
        var message = 'Mouse position: ' + mousePos.x + ',' + mousePos.y;
      }, false);

//-------------------------------------------------------------------------//

//		----+----	|\		/|	+-----			|	   |		/\			+-----\
//		    |		| \	   / |	|				\	   /	   /  \			|	  |
//		    |		|  \  /  |	|	_			 \	  /		  /----\		+-----/
//		    |		|   \/   |	\	 \			  \	 /		 /		\		+---\
//		----+----	|		 |	 +---/			   \/		|		 |		|	 \

// Background image
var BGReady = false;
var BGImage = new Image();
BGImage.onload = function () {
	BGReady = true;
};
BGImage.src = "Images/ETC2/GrassBackground.png";

// Player image
var PlayerReady = false;
var PlayerImage = new Image();
PlayerImage.onload = function () {
	PlayerReady = true;
};
PlayerImage.src = "Images/ETC2/Boy.png";

// Cake image
var CakeReady = false;
var CakeImage = new Image();
CakeImage.onload = function () {
	CakeReady = true;
};
CakeImage.src = "Images/ETC2/Cake.png";

// "Pause" image
var PauseReady = false;
var PauseImage = new Image();
PauseImage.onload = function () {
	PauseReady = true;
};
PauseImage.src = "Images/ETC2/Pause.png";

// "Resume" image
var ResumeReady = false;
var ResumeImage = new Image();
ResumeImage.onload = function () {
	ResumeReady = true;
};
ResumeImage.src = "Images/ETC2/Resume.png";

// Pause Overlay image
var POReady = false;
var POImage = new Image();
POImage.onload = function () {
	POReady = true;
};
POImage.src = "Images/ETC2/PausedOverlay.png";

// Pause Cursor image
var CursorReady = false;
var CursorImage = new Image();
CursorImage.onload = function () {
	CursorReady = true;
};
CursorImage.src = "Images/ETC2/CursorLeft.png";


// Settings Button image
var SBReady = false;
var SBImage = new Image();
SBImage.onload = function () {
	SBReady = true;
};
SBImage.src = "Images/ETC2/Button.png";

// Credits Button image
var CBReady = false;
var CBImage = new Image();
CBImage.onload = function () {
	CBReady = true;
};
CBImage.src = "Images/ETC2/Button.png";


//-------------------------------------------------------------------------//

//		|	   |		/\			+-----\
//		\	   /	   /  \			|	  |
//		 \	  /		  /----\		+-----/
//		  \	 /		 /		\		+---\
//		   \/		|		 |		|	 \

// Pause Vars
var Paused = false;
var Pausing = false;

// Speed Vars
var PlayerSpeed = 150;
var SpeedSaver = PlayerSpeed;
var CursorSpeed = 250;

// Game objects
var Player = {Speed: PlayerSpeed};
var Cursor = {Speed: CursorSpeed}; Cursor.x = 600; Cursor.y = 50;

var Cake = {};
var CakesCaught = 0;

var Pause = {}; Pause.x = 1200-32; Pause.y = 16;
var Resume = {}; Resume.x = 1200-32; Pause.y = 16;

//-------------------------------------------------------------------------//

// Handle keyboard controls
var keysDown = {};

addEventListener("keydown", function (e) {
	keysDown[e.keyCode] = true;
}, false);

addEventListener("keyup", function (e) {
	delete keysDown[e.keyCode];
}, false);

// Reset the game when the player catches a Cake
var reset = function () {

	Player.x = Player.x;
	Player.y = Player.y;

	// Throw the Cake somewhere on the screen randomly
	Cake.x = 32 + (Math.random() * (canvas.width - 64));
	Cake.y = 32 + (Math.random() * (canvas.height - 64));

};

// Update game objects
var update = function (modifier) {

	// TestFor Player Keys
	if (65 in keysDown) { // A
		Player.x -= Player.Speed * modifier;
	PlayerImage.src = "Images/ETC2/BoyLeft.png";
	}
	if (68 in keysDown) { // D
		Player.x += Player.Speed * modifier;
	PlayerImage.src = "Images/ETC2/BoyRight.png";
	}
	if (87 in keysDown) { // W
		Player.y -= Player.Speed * modifier;
	PlayerImage.src = "Images/ETC2/BoyUp.png";
	}
	if (83 in keysDown) { // S
		Player.y += Player.Speed * modifier;
	PlayerImage.src = "Images/ETC2/Boy.png";
	}

	// Testfor Cursor Keys
	if (38 in keysDown) { // Up
		Cursor.y -= Cursor.Speed * modifier;
	}
	if (40 in keysDown) { // Down
		Cursor.y += Cursor.Speed * modifier;
	}
	if (39 in keysDown) { // Right
		Cursor.x += Cursor.Speed * modifier;
		CursorImage.src = "Images/ETC2/CursorRight.png";
	}
	if (37 in keysDown) { // Left
		Cursor.x -= Cursor.Speed * modifier;
		CursorImage.src = "Images/ETC2/CursorLeft.png";
	}

	// ScreenWrap
	if (Player.x > 1200) {Player.x = -16};
	if (Player.x < -16) {Player.x = 1200};
	if (Player.y < -32) {Player.y = 600};
	if (Player.y > 600) {Player.y = -32};

	if (Cursor.x > 1200) {Cursor.x = -16};
	if (Cursor.x < -16) {Cursor.x = 1200};
	if (Cursor.y < -16) {Cursor.y = 600};
	if (Cursor.y > 600) {Cursor.y = -16};

//-------------------------------------------------------------------------//

	// Are they touching?
	if (
		Player.x <= (Cake.x + 16)
		&& Cake.x <= (Player.x + 16)
		&& Player.y <= (Cake.y + 16)
		&& Cake.y <= (Player.y + 16)
	) {
		++CakesCaught;
		reset();
	}

	// Test If Player (Is Touching/Has Touched) Pause Image
	if (
		Player.x <= (Pause.x + 16)
		&& Pause.x <= (Player.x + 16)
		&& Player.y <= (Pause.y + 16)
		&& Pause.y <= (Player.y + 16)
		&& Pausing == false
		) {

		//Set Pausing To True
		Pausing = true;

		//Change Pause img to "Pausing" img
		PauseImage.src = "Images/ETC2/PauseHover.png";

		setTimeout(function() {
		
		// Set "Paused" to True to Create Paused Overlay
		Paused = true;

		//Change Pause img Back to normal
		PauseImage.src = "Images/ETC2/Pause.png";

		//Take Away Speed And Place Inside SpeedSaver
		SpeedSaver = SpeedSaver;
		PlayerSpeed = 0;

	},3000);

	}

};

//-------------------------------------------------------------------------//

// Draw everything
var render = function () {

	if (BGReady) {
		ctx.drawImage(BGImage, 0, 0);
	}

	if (PlayerReady) {
		ctx.drawImage(PlayerImage, Player.x, Player.y);
	}

	if (CakeReady) {
		ctx.drawImage(CakeImage, Cake.x, Cake.y);
	}

	if (PauseReady) {
		ctx.drawImage(PauseImage, Pause.x, Pause.y);
	}

	// Score
	ctx.fillStyle = "rgb(250, 250, 250)";
	ctx.font = "24px Normal";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("Cake Eaten: " + CakesCaught, 16, 16);

	// Draw "Paused" Images
	if (Paused == true) {

	// Pause Overlay
	if (POReady) {
		ctx.drawImage(POImage, 0, 0);
	}
	// Buttons
	if (SBReady) {
		ctx.drawImage(SBImage, 300, 300);
	}
	if (CBReady) {
		ctx.drawImage(CBImage, 300, 364);
	}
	// Resume Button
	if (ResumeReady) {
		ctx.drawImage(ResumeImage, Resume.x, Resume.y);
	}
	// Cursor
	if (CursorReady) {
		ctx.drawImage(CursorImage, Cursor.x, Cursor.y);
	}

	ctx.font = "128px Normal";
	ctx.fillText("-Paused-", 382, 100);
}

};

//-------------------------------------------------------------------------//

// The main game loop
var main = function () {

	var now = Date.now();
	var delta = now - then;

	update(delta / 1000);
	render();

	then = now;
};

// The main speed loop
setInterval(function FixSpeed() {Player.Speed = PlayerSpeed}, 1);

// Start Game

Player.x = canvas.width / 2;
Player.y = canvas.height / 2;

reset();
var then = Date.now();
setInterval(main, 1); // Execute as fast as possible

//-------------------------------------------------------------------------//

/*canvas.onclick = function() {

	if (
		Player.x <= (Cake.x + 16)
		&& Cake.x <= (Player.x + 16)
		&& Player.y <= (Cake.y + 16)
		&& Cake.y <= (Player.y + 16)
		)

}*/
