//The Skin Functions

//Saving Variables
var NinjaSkinOwned = localStorage.NinjaSkin;
var BlockySteveOwned = localStorage.BlockySteveSkin;

//Male

function EquipOriginalSkin () {
	EaterImage.src = "Images/ETCR/Skins/Male/Original.png";
	ItemEquipped();
	localStorage.Head = "Images/ETCR/Skins/Male/Original.png"
	localStorage.EquippedHead = "True"
};

function EquipNinjaSkin () {
	EaterImage.src = "Images/ETCR/Skins/Male/Ninja.png";
	ItemEquipped();
	localStorage.Head = "Images/ETCR/Skins/Male/Ninja.png"
	localStorage.EquippedHead = "True"
};

function EquipBlockySteveSkin () {
	EaterImage.src = "Images/ETCR/Skins/Male/BlockSteve.png";
	ItemEquipped();
	localStorage.Head = "Images/ETCR/Skins/Male/BlockSteve.png"
	localStorage.EquippedHead = "True"
	//Tutorial
	if (TutorialProgress == "7/8") {
		TutorialProgress = "8/8";
		$("#TutorialProg6").hide()
		setTimeout(function(){CloseAlert()},500)
		setTimeout(function(){TutorialPartEight()},1000)
	}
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

  function SkinGuyFive () {

	if (CakeCoins < 15) {alert('Transaction Failed 0_0 \n \n You need 15 or more Cake Coins To buy!')};

	if (CakeCoins >= 15) {

		CakeCoins = CakeCoins - 15;

	    EaterImage.src = "Images/RedDino.png";

	    Buy.play();

		alert('Successfully Bought & Changed! ^-^ \nCakeCoins: ' + CakeCoins);
	};

  };