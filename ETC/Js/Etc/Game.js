//Game
    
    //Variables
    var CakeCoins = 10;
    var Score = 0;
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
    var Lives = 10;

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

    	monster.x = 32 + (Math.random() * (canvas.width - 64));
		monster.y = 32 + (Math.random() * (canvas.height - 64));

    }; 

    function HRes () {

    	hero.x = canvas.width / 2;
		hero.y = canvas.height / 2;

    };

    //Create the canvas
var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
canvas.width = 512;
canvas.height = 480;
document.body.appendChild(canvas);

//Background image
var bgReady = false;
var bgImage = new Image();
bgImage.onload = function () {
	bgReady = true;
};
bgImage.src = "Images/GrassBackground.png";

//Hero image
var EaterReady = false;
var EaterImage = new Image();
EaterImage.onload = function () {
	EaterReady = true;
};
EaterImage.src = "Images/SimpleSteve.png";

//Monster image
var CakeReady = false;
var CakeImage = new Image();
CakeImage.onload = function () {
	CakeReady = true;
};
CakeImage.src = "Images/Cake.png";

//Heart image
var HeartReady = false;
var HeartImage = new Image();
HeartImage.onload = function () {
	HeartReady = true;
};
HeartImage.src = "Images/Heart.png";

//Game objects
var hero = {
	speed: HSpeed //movement in pixels per second
};
var monster = {};
var zombie = {};

//Handle keyboard controls
var keysDown = {};

addEventListener("keydown", function (e) {
	keysDown[e.keyCode] = true;
}, false);

addEventListener("keyup", function (e) {
	delete keysDown[e.keyCode];
}, false);

//Reset the game when the player catches a monster
var reset = function () {
	hero.x = canvas.width / 2;
	hero.y = canvas.height / 2;

	//Throw the monster somewhere on the screen randomly
	monster.x = 32 + (Math.random() * (canvas.width - 64));
	monster.y = 32 + (Math.random() * (canvas.height - 64));
};

//Update game objects
var update = function (modifier) {
	if (87 in keysDown) { //Player holding up
		hero.y -= hero.speed * modifier;
	}
	if (83 in keysDown) { //Player holding down
		hero.y += hero.speed * modifier;
	}
	if (65 in keysDown) { //Player holding left
		hero.x -= hero.speed * modifier;
	}
	if (68 in keysDown) { //Player holding right
		hero.x += hero.speed * modifier;
	}

	//Are they touching?
	if (
		hero.x <= (monster.x + 16)
		&& monster.x <= (hero.x + 16)
		&& hero.y <= (monster.y + 16)
		&& monster.y <= (hero.y + 16)
	) {
		CakeCoins = CakeCoins + CakeTypo;
		CakeCoins = CakeCoins + CakeMulti;
		Score = Score + 1;
		ZSummonCountDown = ZSummonCountDown - 1;
		Eat.play();
		MRes();
	}
};

//Draw everything
var render = function () {
	if (bgReady) {
		ctx.drawImage(bgImage, 0, 0, 512, 480);
	}

	if (EaterReady) {
		ctx.drawImage(EaterImage, hero.x, hero.y);
	}

	if (CakeReady) {
		ctx.drawImage(CakeImage, monster.x, monster.y);
	}

	if (HeartReady) {
		ctx.drawImage(HeartImage, 486, 14);
	}

	//Score
	ctx.fillStyle = "rgb(250, 250, 250)";
	ctx.font = "25px Helvetica";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("Cake Coins: " + CakeCoins, 10, 10);
	ctx.fillText("Score: " + Score, 10, 35);
	//Draw Life Number
	ctx.fillStyle = "red";
	ctx.font = "22px Helvetica";
	ctx.fillText(Lives, 486-30, 9);
};

//The main game loop
var main = function () {
	var now = Date.now();
	var delta = now - then;

	update(delta / 1000);
	render();

	then = now;
};

//The main speed loop
setInterval(function FixSpeed() {hero.speed = HSpeed}, 1000);

/* Old code for startup


setTimeout(

	function Startup () {
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.font = "30px Helvetica";

	var ByDan = "-ETC by Danthec00lman-";
	var Loading = "Loading...";

	ctx.fillText(ByDan, 85, 20);

	ctx.fillText(Loading, 180, 430);


}, 0001);

setTimeout(

	function RealStartup () {

	reset();
	var then = Date.now();
	setInterval(main, 1); //Execute as fast as possible



	},3000)

	*/

//Start
reset();
var then = Date.now();
setInterval(main, 1); //Execute as fast as possible

//


//------------------------------------------------------------

//Shop

//Skin Functions

function Steve () {

	EaterImage.src = "Images/SimpleSteve.png";

	alert('Successfully Changed! ^-^ \nCakeCoins: ' + CakeCoins)

};

function Strobot () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	EaterImage.src = "Images/RobotSteve.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
};

};

function Stephany () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	EaterImage.src = "Images/Steve Wife.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

};

};

function Ninja () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/SteveNinja.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

  };

  function Piglet () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Piggy.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  //To Grace Z. If she ever learns how to program and is reading this code: "I love you greatly, Grace"
  function Grace () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Grace.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

  };

  function Flash () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Flash.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function Flash2 () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/FlashY.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function Panda () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Panda.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function PumpG () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Pumpkin.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function IronG () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Iron.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function Wither () {

	if (CakeCoins < 25) {alert('Transaction Failed 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

		CakeCoins = CakeCoins - 25;

	    EaterImage.src = "Images/Wither.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function BlingB () {

	if (CakeCoins < 50) {alert('Transaction Failed 0_0 \n \n You need 50 or more Cake Coins To buy!')};

	if (CakeCoins >= 50) {

		CakeCoins = CakeCoins - 50;

	    EaterImage.src = "Images/BlingBot.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function Creeper () {

	if (CakeCoins < 15) {alert('Transaction Failed 0_0 \n \n You need 15 or more Cake Coins To buy!')};

	if (CakeCoins >= 15) {

		CakeCoins = CakeCoins - 15;

	    EaterImage.src = "Images/Creeper.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function Zlimo () {

	if (CakeCoins < 15) {alert('Transaction Failed 0_0 \n \n You need 15 or more Cake Coins To buy!')};

	if (CakeCoins >= 15) {

		CakeCoins = CakeCoins - 15;

	    EaterImage.src = "Images/Zlimo.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

  function RedDino () {

	if (CakeCoins < 15) {alert('Transaction Failed 0_0 \n \n You need 15 or more Cake Coins To buy!')};

	if (CakeCoins >= 15) {

		CakeCoins = CakeCoins - 15;

	    EaterImage.src = "Images/RedDino.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };

//Change Difficulty

function EM () {

	Mode = window.clearInterval(Mode);

	Mode = "Normal";

	HSpeed = HSHold;

	HSHold = HSpeed;

	alert('Gamemode is now Normal')

};

function MM () {

	Mode = window.clearInterval(Mode);

	Mode = self.setInterval(function MedD() {MRes()},1500);

	HSpeed = HSHold;

	HSHold = HSpeed;

	alert('Gamemode is now Medium')

};

function HM () {

	Mode = window.clearInterval(Mode);

	Mode = self.setInterval(function MedD() {MRes()},1000);

	HSpeed = HSHold;

	HSHold = HSpeed;

	alert('Gamemode is now Hard')

};

function CM () {

	Mode = window.clearInterval(Mode);

	Mode = "Crippled";

	HSHold = HSpeed;

	HSHold = HSHold;

	HSpeed = 50;

	alert('You have been crippled')

};

function IM () {

	if (CakeCoins < 2500) {alert('Transaction Failed! 0_0 \n \n You need 2500 or more Cake Coins To buy!');

};

	if (CakeCoins >= 2500) {

	Mode = window.clearInterval(Mode);

	Mode = self.setInterval(function MedD() {MRes()},0001);

	HSpeed = HSHold;

	HSHold = HSpeed;

	CakeCoins = CakeCoins - 2500;

	Buy.play();

	alert('Have fun Cheating');

	};

};

//Income

function Income10 () {

	if (CakeCoins < 100) {alert('Transaction Failed! 0_0 \n \n You need 100 or more Cake Coins To buy!');

};

if (CakeCoins >= 100) {

		CurrentCome = 10;

		Income = window.clearInterval(Mode);

		Income = self.setInterval(function Come10() {CakeCoins = CakeCoins + 10},12000);

		CakeCoins = CakeCoins - 100;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Income20 () {

	if (CakeCoins < 300) {alert('Transaction Failed! 0_0 \n \n You need 300 or more Cake Coins To buy!');

};

if (CakeCoins > 300) {

		CurrentCome = 20;

		Income = window.clearInterval(Mode);

		Income = self.setInterval(function Come20() {CakeCoins = CakeCoins + 20},12000);

		CakeCoins = CakeCoins + 300;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Income30 () {

	if (CakeCoins < 300) {alert('Transaction Failed! 0_0 \n \n You need 300 or more Cake Coins To buy!');

};

if (CakeCoins >= 300) {

		CurrentCome = 30;

		Income = window.clearInterval(Mode);

		Income = self.setInterval(function Come30() {CakeCoins = CakeCoins + 30},12000);

		CakeCoins = CakeCoins - 300;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Income40 () {

	if (CakeCoins <400) {alert('Transaction Failed! 0_0 \n \n You need400 or more Cake Coins To buy!');

};

if (CakeCoins >=400) {

		CurrentCome = 40;

		Income = window.clearInterval(Mode);

		Income = self.setInterval(function Come40() {CakeCoins = CakeCoins + 40},12000);

		CakeCoins = CakeCoins -400;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};
};

function Income50 () {

	if (CakeCoins < 500) {alert('Transaction Failed! 0_0 \n \n You need 500 or more Cake Coins To buy!');

};

if (CakeCoins >= 500) {

		CurrentCome = 50;

		Income = window.clearInterval(Mode);

		Income = self.setInterval(function Come50() {CakeCoins = CakeCoins + 50},12000);

		CakeCoins = CakeCoins - 500;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

//Power-Ups

function SpeedPow () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!');

};

if (CakeCoins >= 25) {

		HSHold = HSHold;

		HSpeed = HSpeed * 2;

		PowTimer = 60000;

		SpeedPower = self.setTimeout(function SpeedPowTime() {alert('Speed Power has run out, \nYou are now back to normal Speed');
			HSpeed = HSHold;HSHold = HSpeed;PowTimer = "Power Not Active";reset();},PowTimer);

		CakeCoins = CakeCoins - 25;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function MagnetPow () {

	if (CakeCoins < 1000) {alert('Transaction Failed! 0_0 \n \n You need 1000 or more Cake Coins To buy!');

};

if (CakeCoins >= 1000) {

		MagnetPower = window.clearInterval(Mode);

		MagnetPower = self.setInterval(function MagnetActivate() {

			if (monster.x < hero.x) {monster.x = monster.x + 1};

			if (monster.x > hero.x) {monster.x = monster.x - 1};

			if (monster.y < hero.y) {monster.y = monster.y + 1};

			if (monster.y > hero.y) {monster.y = monster.y - 1};


		},0020);

		CakeCoins = CakeCoins - 1000;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

}; 

function MagnetNoWork() {

	alert("For some reason, when I try to make the power stop, it won't and keeps on going, Hopefully someday I will find a cure but for now it lasts forever and costs 1000 coins...")

};

function TwinPow () {

	if (CakeCoins < 200) {alert('Transaction Failed! 0_0 \n \n You need 200 or more Cake Coins To buy!');

};

if (CakeCoins >= 200) {

		CakeMulti = CakeTypo*1;

		CakeCoins = CakeCoins -200;

		PowTimer = 60000;

		TwinPower = setTimeout(function TwinPowEnd() {alert('Your Twin had to Go Somewhere');
			CakeMulti = CakeTypo*0;PowTimer = "Power Not Active";reset()} ,PowTimer);

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

}; 

function TriplePow () {

	if (CakeCoins < 300) {alert('Transaction Failed! 0_0 \n \n You need 300 or more Cake Coins To buy!');

};

if (CakeCoins >= 300) {

		CakeMulti = CakeTypo*2;

		CakeCoins = CakeCoins - 300;

		PowTimer = 45000;

		TriplePower = setTimeout(function TriPowEnd() {alert('Your relatives had to leave');
			CakeMulti = CakeTypo*0;PowTimer = "Power Not Active";reset()} ,PowTimer);

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

}; 

function TpPow () {

	if (CakeCoins < 150) {alert('Transaction Failed! 0_0 \n \n You need 150 or more Cake Coins To buy!');

};

if (CakeCoins >= 150) {

		CakeCoins = CakeCoins - 150;

		Teleportation = self.setInterval(function TeleportProgram() {},0001);;

		PowTimer = 15000;

		TpPower = setTimeout(function TpPowEnd() {alert('Your De-Molecuarizing Days are over!!! (For now)');
			reset();Teleportation = window.clearInterval(Mode);} ,PowTimer);

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);

	};

}; 

//Cake Functions

function Berry () {

	if (CakeCoins < 30) {alert('Transaction Failed! 0_0 \n \n You need 30 or more Cake Coins To buy!');

};

	if (CakeCoins >= 30) {

		CakeImage.src = "Images/SuperStrawberry.png";

		CakeTypo = 2;

		CakeCoins = CakeCoins - 30;

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Choco () {

	if (CakeCoins < 60) {alert('Transaction Failed! 0_0 \n \n You need 60 or more Cake Coins To buy!');

};

	if (CakeCoins >= 60) {

		CakeCoins = CakeCoins - 60;

		CakeTypo = 3;

		CakeImage.src = "Images/DoubleChoco.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Lava () {

	if (CakeCoins < 120) {alert('Transaction Failed! 0_0 \n \n You need 120 or more Cake Coins To buy!');

};

	if (CakeCoins >= 120) {

		CakeCoins = CakeCoins - 120;

		CakeTypo = 4;

		CakeImage.src = "Images/LavaCake.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Ender () {

	if (CakeCoins < 480) {alert('Transaction Failed! 0_0 \n \n You need 480 or more Cake Coins To buy!');

};

	if (CakeCoins >= 480) {

		CakeCoins = CakeCoins - 480;

		CakeTypo = 5;

		CakeImage.src = "Images/EnderCake.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Lightning () {

	if (CakeCoins < 1000) {alert('Transaction Failed! 0_0 \n \n You need 1000 or more Cake Coins To buy!');

};

	if (CakeCoins >= 1000) {

		CakeCoins = CakeCoins - 1000;

		CakeTypo = 10;

		CakeImage.src = "Images/LightningCake.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);


	};

};

function Gold () {

	if (CakeCoins < 1500) {alert('Transaction Failed! 0_0 \n \n You need 1500 or more Cake Coins To buy!');

};

	if (CakeCoins >= 1500) {

		CakeCoins = CakeCoins - 1500;

		CakeTypo = 100;

		CakeImage.src = "Images/BakedBling.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

function Blightning () {

	if (CakeCoins < 3000) {alert('Transaction Failed! 0_0 \n \n You need 3000 or more Cake Coins To buy!');

};

	if (CakeCoins >= 3000) {

		CakeCoins = CakeCoins - 3000;

		CakeTypo = 1000;

		CakeImage.src = "Images/LightningCake2.png";

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

//BackGrounds

function NormalB () {

	bgImage.src = "Images/GrassBackground.png";

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

};

function AetherB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/AetherBack.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function NederB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/NetherBack.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function EnderB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/EnderBack.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function WaterB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/WaterWorld.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function LavaB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/LavaLand.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function PigB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/PiggyBack.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function MarshB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/MarshLand.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function GoldB () {

	if (CakeCoins < 50) {alert('Transaction Failed! 0_0 \n \n You need 50 or more Cake Coins To buy!')};

	if (CakeCoins >= 50) {

	CakeCoins = CakeCoins - 50;

	bgImage.src = "Images/BlingLand.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

function IronB () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!')};

	if (CakeCoins >= 25) {

	CakeCoins = CakeCoins - 25;

	bgImage.src = "Images/BlingLand.png";

	Buy.play();

	alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins)

	};

};

//Boosts

function Boost1 () {

	if (CakeCoins < 15) {alert('Transaction Failed! 0_0 \n \n You need 15 or more Cake Coins To buy!');

};

	if (CakeCoins >= 15) {

		CakeCoins = CakeCoins - 15;

		HSpeed = 225;

		reset();

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

function Boost2 () {

	if (CakeCoins < 25) {alert('Transaction Failed! 0_0 \n \n You need 25 or more Cake Coins To buy!');

};

	if (CakeCoins >= 25) {

		HSpeed = 250;

		CakeCoins = CakeCoins - 25;

		reset();

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

function Boost3 () {

	if (CakeCoins < 60) {alert('Transaction Failed! 0_0 \n \n You need 60 or more Cake Coins To buy!');

};

	if (CakeCoins >= 60) {

		HSpeed = 300;

		CakeCoins = CakeCoins - 60;

		reset();

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

function Boost4 () {

	if (CakeCoins < 300) {alert('Transaction Failed! 0_0 \n \n You need 300 or more Cake Coins To buy!');

};

	if (CakeCoins >= 300) {

		HSpeed = 600;

		CakeCoins = CakeCoins - 300;

		reset();

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};

function Boost5 () {

	if (CakeCoins < 500) {alert('Transaction Failed! 0_0 \n \n You need 500 or more Cake Coins To buy!');

};

	if (CakeCoins >= 500) {

		HSpeed = 1000;

		CakeCoins = CakeCoins - 500;

		reset();

		Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins + "\nSpeed: " + HSpeed);


	};

};