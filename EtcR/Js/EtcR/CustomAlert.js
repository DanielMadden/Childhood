
//LoadData Alerts

	var TutorialProgress = "0/8" //Tutorial Var
	var StopMoving = false //Tutorial Var
	var TutAnime = "Not Playing" //Tutorial Var
	var TutHowManyCakes = 0 //Tutorial Var
	var TutBlockySteve = "Nothing" //Tutorial Var

//Load Game. This Alert Cannot Be Closed. Automatically Activates On Page Load
function GameLoading() {
	$("#CustomAlertText").css({"top":"28%","left":"39%"});
	$("#CustomAlert").fadeIn("slow");
	$("#ResistantCABackground").fadeIn("slow");
	$("#CustomAlertText").text("Loading Data... Please Wait...");
	$("#LoadingImage").show();
	setTimeout(function(){$("#LoadingImage").hide(),$("#LoadingAnime").show()},1000)
	EquipSound.play();
	BeginGameLoad()
	//Fade game in once it starts loading
	$("#Game").fadeIn("slow");
	$("canvas").fadeIn("slow");
	
	setInterval(function(){
		//If this player is a noob, fire the WelcomeNoob() function
		if (NewPlayer == true && GameLoaded == false) {
			GameLoaded = true ; LoadedCoins = true ; LoadedScore = true ; WelcomeNoob()
		}
		//Check to see if the game is ready every 3 seconds. Once ready, fire the GameIsLoaded() function
		if (LoadedScore == true && LoadedCoins == true && GameLoaded == false) {
			GameLoaded = true ; GameIsLoaded()
		}
	},4000)

}

//Allow User To Enter The Game And Exit The Alert
function GameIsLoaded() {
	$("#CustomAlertText").css({"top":"28%","left":"41.5%"});
	$("#CustomAlert").fadeIn("slow");
	$("#ResistantCABackground").fadeOut("slow");
	$("#CustomAlertBackground").fadeIn();
	$("#CustomAlertText").text("Data Successfully Loaded");
	$("#LoadedImage").show();
	EquipSound.play();
}

//If Player Is A Noob, Activate Noob Welcome
function WelcomeNoob() {
	$("#CustomAlertText").css({"top":"28%","left":"44.5%"});
	$("#CustomAlert").fadeIn("slow");
	$("#CustomAlertText").text("No Data To Load!");
	$("#LoadingAnime").hide();
	$("#TakeTutorialImage").show();
	setTimeout(function(){
		//Tell this guy I think he is new

		$("#CustomAlertText").css({"top":"28%","left":"42.5%"});
		$("#CustomAlertText").text("I assume you are new");

		$("#TakeTutorialImage").hide(),
		$("#TakeTutorialAnime").show()

		setTimeout(function(){
			//Ask if the person wants to take the tutorial
			$("#CustomAlertText").css({"top":"28%","left":"40.5%"});
			$("#CustomAlertText").text("Wish to take the tutorial?");

			$("#TutYesButton").fadeIn("slow"),
			$("#TutNoButton").fadeIn("slow")
		},2000)

	},2000)
	NoPurchaseSound.play();
}

//If this guy is actually new and does not want the tutorial, let him be an idiot :P
function NoTutorial() {
	$("#CustomAlertText").css({"top":"28%","left":"43.5%"});
	$("#CustomAlertText").text("Alright. Good Luck");
	$("#TakeTutorialAnime").hide(),
	$("#TakeTutorialImage").show(),
	$("#TutYesButton").hide(),
	$("#TutNoButton").hide()

	setTimeout(function(){
	$("#CustomAlert").fadeOut("slow");
	$("#ResistantCABackground").fadeOut("slow");
	MovementDenied = false
	},750)
}

//Fire the tutorial to the tutorial
function TutorialPlease() { //Aww... the player said please. Can't resist that
	$("#CustomAlertText").css({"top":"28%","left":"41%"});
	$("#CustomAlertText").text("Great. Let's get started");
	$("#TakeTutorialAnime").hide(),
	$("#TakingTutorialImage").show(),
	$("#TutYesButton").hide(),
	$("#TutNoButton").hide()

	setTimeout(function(){
	$("#CustomAlertText").css({"top":"28%","left":"36%"});
	$("#CustomAlertText").text("This will be your tutorial progress bar");
	$("#TakingTutorialImage").hide(),
	$("#TutorialProg0").show()
		setTimeout(function(){
			$("#CustomAlertText").css({"top":"28%","left":"36%"});
			$("#CustomAlertText").text("The further you get in the tutorial the more the progress bar will be filled...");
			$("#TutorialProg0").hide(),
			$("#TutProgAnime").show()
			TutAnime = "Playing"
			setInterval(function(){if(TutAnime == "Playing"){EatCakeSound.play()}},350) //Play Ding Sound 16 Times
			setTimeout(function(){
				TutAnime = "Done"
				$("#CustomAlertText").css({"top":"28%","left":"36%"});
				$("#CustomAlertText").text("Once you complete it, you will get your first virtual shiny achievement.");
				$("#TutProgAnime").hide(),
				$("#TutorialComplete").show()
				TenCakeSound.play();
				setTimeout(function(){
					$("#CustomAlertText").css({"top":"28%","left":"46.5%"});
					$("#CustomAlertText").text("So, Ready?");
					$("#TutorialComplete").hide(),
					$("#TutWaitAnime").show(),
					$("#TutBeginYesButton").fadeIn("slow")
				},4000)
			},4200)
		},2000)
	},1500)
}

//Fire the real tutorial
function BeginTutorial() {
	$("#ResistantCABackground").fadeOut("slow");
	$("#CustomAlertBackground").fadeIn();
	$("#TutBeginYesButton").hide(),
	$("#TutWaitAnime").hide(),
	$("#TutorialProg0").show()
	$("#Game").fadeOut() //Remove access to the shop
	$("#CustomAlertText").css({"top":"28%","left":"36%"});
	$("#CustomAlertText").text("Let's learn the basics. First, how to close an Alert. To close this, click the dark, gray, transparent background");
	TutorialProgress = "1/8"
}
//Part Two
function TutorialPartTwo() {
	$("#CustomAlert").fadeIn();
	$("#CustomAlertBackground").fadeIn();
	$("#CustomAlertText").text("Perfect. W, A, S, and D are the keys used to move. You are the little head on the green rectangle. Move around a bit");
	setTimeout(function(){$("#TutorialProg0").hide(),$("#TutorialProg1").show();EatCakeSound.play()},1000)
	Cake.y = -64
	Player.x = canvas.width / 2
}
//Part Three
function TutorialPartThree() {
	CenterHold = true
	CenterHold = false
	MovementDenied = true
	setInterval(function(){

		if (CenterHold == false && StopMoving == false) {
			Player.y = Player.y - 2;
			Player.x = Player.x - 2;
		}

	},1)
	$("#CustomAlert").fadeIn();
	$("#CustomAlertBackground").fadeIn();
	$("#CustomAlertText").text("Great Job. But it seems your player has glitched a key and won't stop moving. Hit the space bar to fix that");
	setTimeout(function(){$("#TutorialProg1").hide(),$("#TutorialProg2").show();EatCakeSound.play()},1000)
}
//Part Four
function TutorialPartFour() {
	MovementDenied = true
	$("#CustomAlert").fadeIn();
	$("#ResistantCABackground").fadeIn();
	$("#CustomAlertText").text("Nice. That glitch may happen sometimes during the game. So remember to hit the space bar when it does");
	setTimeout(function(){$("#TutorialProg2").hide(),$("#TutorialProg3").show();EatCakeSound.play()},1000)
	Player.x = canvas.width / 2 - 16
	Player.y = canvas.height / 2
	Cake.y = canvas.height / 2
	setTimeout(function(){
		$("#ResistantCABackground").fadeOut("slow");
		$("#CustomAlertBackground").fadeIn();
		$("#CustomAlertText").text("Okay. Now let's grab a cake. Eat the cake and see what happens");
	},5000)
}
//Part Five
function TutorialPartFive() {
	MovementDenied = true
	$("#CustomAlert").fadeIn();
	$("#ResistantCABackground").fadeIn();
	$("#CustomAlertText").text("If you noticed, the cake teleported to a random spot on the screen. Everytime you eat a cake, the cake moves. Also, your CakeCoins and Score get higher");
	setTimeout(function(){$("#TutorialProg3").hide(),$("#TutorialProg4").show();EatCakeSound.play()},1000)
	setTimeout(function(){$("#CustomAlertText").text("Eat some more cake until you have 5 CakeCoins");$("#CustomAlertBackground").fadeIn(),
	$("#ResistantCABackground").fadeOut()},8000)
}
//Part Six
function TutorialPartSix() {
	MovementDenied = true
	$("#CustomAlert").fadeIn();
	$("#ResistantCABackground").fadeIn();
	$("#CustomAlertText").text("So far so good. Let's buy something");
	setTimeout(function(){$("#TutorialProg4").hide(),$("#TutorialProg5").show();EatCakeSound.play()},1000)
	$("#Game").fadeIn("slow")
	setTimeout(function(){$("#CustomAlertTextBox").fadeOut("slow"),$("#TutorialProg5").fadeOut("slow"),$("#CustomAlertText").fadeOut("slow"),$("#ResistantCABackground").css({"opacity":"0.25"})},2000)
	setTimeout(function(){OpenShop();PlayClickSound()},3500)
	setTimeout(function(){OpenLooksPortion();PlayClickSound()},5000)
	setTimeout(function(){OpenHeadsPortion();PlayClickSound()},6500)
	setTimeout(function(){
		$("#CustomAlertTextBox").fadeIn("fast"),$("#TutorialProg5").fadeIn("fast"),$("#CustomAlertText").fadeIn("fast")
		$("#CustomAlertText").text("Welcome to the heads section of the shop. Purchase the Blocky Steve by clicking on it's image. It only costs 5 CakeCoins");
		$("#ResistantCABackground").css({"opacity":"0.75"})
	},8000)
	setTimeout(function(){$("#ResistantCABackground").fadeOut("slow"),$("#CustomAlertBackground").fadeIn()},9000)
}
//Part Seven
function TutorialPartSeven() {
	$("#TutorialProg5").fadeIn()
	$("#CustomAlertText").css({"top":"28%","left":"36%"});
	$("#CustomAlert").fadeIn();
	$("#CustomAlertBackground").fadeIn();
	$("#CustomAlertText").text("That purchased it. Now, you must equip it. Click it again");
	setTimeout(function(){$("#TutorialProg5").hide(),$("#TutorialProg6").show();EatCakeSound.play()},1000)
}
//Part Eight
function TutorialPartEight() {
	$("#TutorialProg6").fadeIn()
	$("#TargetAnime").fadeOut();
	$("#CustomAlertText").css({"top":"28%","left":"36%"});
	$("#CustomAlert").fadeIn();
	$("#ResistantCABackground").fadeIn();
	$("#TutorialProg7").fadeOut("slow");
	$("#CustomAlertText").text("Now you've equipped it. Let's go back to the game");
	setTimeout(function(){$("#TutorialProg6").hide(),$("#TutorialProg7").show();EatCakeSound.play()},1000)
	setTimeout(function(){$("#CustomAlertTextBox").fadeOut("slow"),$("#TutorialProg7").fadeOut("slow"),$("#CustomAlertText").fadeOut("slow"),$("#ResistantCABackground").css({"opacity":"0.25"})},2000)
	setTimeout(function(){GoBack();PlayClickSound()},3500)
	setTimeout(function(){GoBack();PlayClickSound()},5000)
	setTimeout(function(){GoBack();PlayClickSound()},6500)
	setTimeout(function(){
		$("#CustomAlertTextBox").fadeIn("fast"),$("#TutorialProg7").fadeIn("fast"),$("#CustomAlertText").fadeIn("fast")
		$("#CustomAlertText").text("See your head? It's the Blocky Steve");
		$("#ResistantCABackground").css({"opacity":"0.75"})
	},8000)
	setTimeout(function(){$("#CustomAlertText").text("Well, that's basically it. I've showed you the basics and the ropes of this game. You know how to purchase ,equip, move, ETC...");},10000)
	setTimeout(function(){$("#TutorialProg7").hide(),$("#TutorialProg8").show();EatCakeSound.play()},13000)
	setTimeout(function(){$("#TutorialProg8").hide(),$("#TutorialComplete").show();TenCakeSound.play()},14000)
	setTimeout(function(){$("#CustomAlertText").text("I hope you've learned alot from this. Go ahead. Explore the shop, upgrade, change, and get achievements");},16000)
	setTimeout(function(){CloseAlert();$("#TutorialComplete").fadeOut("slow")},20000)
}

//---------------------------------------------------------------------------------------------------------------------
//Shop stuff

//No Purchase
function NotEnoughMoney() {
	$("#CustomAlertText").css({"top":"28%","left":"36.5%"});
	$("#CustomAlert").fadeIn("slow");
	$("#CustomAlertBackground").fadeIn("slow");
	$("#CustomAlertText").text("You need more cake coins to purchase!");
	$("#NoMoneyImage").show();
	NoPurchaseSound.play();
}

//Purchase
function ItemPurchased() {
	$("#CustomAlertText").css({"top":"28%","left":"39%"});
	$("#CustomAlert").fadeIn("slow");
	$("#CustomAlertBackground").fadeIn("slow");
	$("#CustomAlertText").text("Item Successfully Purchased!!!");
	$("#PurchaseImage").show();
	PurchaseSound.play();
}

//Equip
function ItemEquipped() {
	$("#CustomAlertText").css({"top":"28%","left":"45.5%"});
	$("#CustomAlert").fadeIn("slow");
	$("#CustomAlertBackground").fadeIn("slow");
	$("#CustomAlertText").text("Item Equipped!");
	$("#EquipImage").show();
	EquipSound.play();
}

//Close Alert Function. Activates if the player clicks the background
function CloseAlert() {
	$("#CustomAlert").fadeOut("slow");
	$("#NoMoneyImage").fadeOut("slow");
	$("#PurchaseImage").fadeOut("slow");
	$("#EquipImage").fadeOut("slow");
	$("#LoadingImage").fadeOut("slow");
	$("#LoadedImage").fadeOut("slow");
	$("#CustomAlertBackground").fadeOut("slow");
	$("#ResistantCABackground").fadeOut("slow");

	//Tutorial Stuff
	$("#LoadingImage").fadeOut("slow");
	$("#LoadingAnime").fadeOut("slow");
	$("#LoadedImage").fadeOut("slow");
	$("#TakeTutorialImage").fadeOut("slow");
	$("#TakeTutorialAnime").fadeOut("slow");
	$("#TakingTutorialImage").fadeOut("slow");
	$("#TutYesButton").fadeOut("slow");
	$("#TutNoButton").fadeOut("slow");
	$("#TutBeginYesButton").fadeOut("slow");
	/*$("#TutProgAnime").fadeOut("slow");
	$("#TutorialProg0").fadeOut("slow");
	$("#TutorialProg1").fadeOut("slow");
	$("#TutorialProg2").fadeOut("slow");
	$("#TutorialProg3").fadeOut("slow");
	$("#TutorialProg4").fadeOut("slow");
	$("#TutorialProg5").fadeOut("slow");
	$("#TutorialProg6").fadeOut("slow");
	$("#TutorialProg7").fadeOut("slow");
	$("#TutorialProg8").fadeOut("slow");
	$("#TutorialComplete").fadeOut("slow");
	$("#TutWaitAnime").fadeOut("slow");*/
	
	if (MovementDenied == true) {MovementDenied = false}
	if (TutorialProgress == "1/8") {MovementDenied = true;TutorialProgress = "2/8";setTimeout(function(){TutorialPartTwo()},1500)}
	if (TutorialProgress == "6/8") {$("#TutorialProg5").fadeOut("slow"),$("#TargetAnime").fadeIn("slow")}
}