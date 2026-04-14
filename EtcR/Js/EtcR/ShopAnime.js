
//Variables
var Back = "Shops";

//Go Back
function GoBack() {

    //If player is in the Shops section, go back to game
    if (Back == "Shops") {

        document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#Shops").fadeOut(); $("#ShopHead").fadeOut(); $("#ShopBackButton").fadeOut();
        $("#Skins").fadeOut(); $("#Music").fadeOut();
        setTimeout(function(){ 
            $("#Game").fadeIn("slow"); $("canvas").fadeIn("slow"); 
             document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrow.png"
        }, 400)

    }

    //If player is in the Upgrades section, go back to shop
    if (Back == "Upgrades") {

        document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#UpgradePortion").fadeOut(); $("#UpgradesHeadImg").fadeOut(); $("#ShopBackButton").fadeOut();

        setTimeout(function(){ 
            $("#Shops").fadeIn("slow"); $("#ShopBackButton").fadeIn("slow"); $("#ShopHeadImg").fadeIn("slow");
             document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrow.png"
             Back = "Shops";
        }, 400)

    }

    //If player is in the Music section, go back to shop
    if (Back == "Music") {

        document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#MusicPortion").fadeOut(); $("#MusicHeadImg").fadeOut(); $("#ShopBackButton").fadeOut();

        setTimeout(function(){ 
            $("#Shops").fadeIn("slow"); $("#ShopBackButton").fadeIn("slow"); $("#ShopHeadImg").fadeIn("slow");
             document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrow.png"
             Back = "Shops";
        }, 400)

    }

    //If player is in the Looks section, go back to shop
    if (Back == "Looks") {

        document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#LooksPortion").fadeOut(); $("#LooksHeadImg").fadeOut(); $("#ShopBackButton").fadeOut();

        setTimeout(function(){ 
            $("#Shops").fadeIn("slow"); $("#ShopBackButton").fadeIn("slow"); $("#ShopHeadImg").fadeIn("slow");
             document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrow.png"
             Back = "Shops";
        }, 400)

    }

    //If player is in the Heads section, go back to shop
    if (Back == "Heads") {

        document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#Skins").fadeOut(); $("#HeadsHeadImg").fadeOut(); $("#ShopBackButton").fadeOut();

        setTimeout(function(){ 
            $("#LooksPortion").fadeIn("slow"); $("#ShopBackButton").fadeIn("slow"); $("#LooksHeadImg").fadeIn("slow");
             document.getElementById("ShopBackButton").src="Images/ETCR/Controls/BackArrow.png"
             Back = "Looks";
        }, 400)

    }

}

//Open Shop
function OpenShop() {

	document.getElementById("ShopButton").src="Images/ETCR/Controls/ShopActivated.png"

    $("#Game").fadeOut("slow");
    $("canvas").fadeOut("slow");

    setTimeout(function(){

    	$("#Shops").slideDown();
    	$("#ShopHead").slideDown();
    	$("#ShopBackButton").slideDown();
    	document.getElementById("ShopButton").src="Images/ETCR/Controls/Shop.png";

 		}, 1000);

}

//Open Upgrades Portion
function OpenUpgradesPortion() {

	document.getElementById("UpgradesImg").src="Images/ETCR/Controls/UpgradesActivated.png"

	$("#Shops").slideUp("slow");
    $("#ShopHeadImg").fadeOut("slow");
    Back = "Upgrades";

	setTimeout(function(){

		$("#UpgradesHeadImg").fadeIn("slow");
        document.getElementById("UpgradesImg").src="Images/ETCR/Controls/Upgrades.png";


	}, 600)

}

//Open Music Portion
function OpenMusicPortion() {

    document.getElementById("MusicImg").src="Images/ETCR/Controls/MusicActivated.png"

    $("#Shops").slideUp("slow");
    $("#ShopHeadImg").fadeOut("slow");
    Back = "Music";

    setTimeout(function(){

        $("#MusicHeadImg").fadeIn("slow");
        $("#MusicPortion").slideDown("slow");
        $("#Music").slideDown("slow");
        document.getElementById("MusicImg").src="Images/ETCR/Controls/Music.png";

    }, 600)

}

//Open Looks Portion
function OpenLooksPortion() {

    document.getElementById("LooksImg").src="Images/ETCR/Controls/LooksActivated.png"

    $("#Shops").slideUp("slow");
    $("#ShopHeadImg").fadeOut("slow");
    Back = "Looks";

    setTimeout(function(){

        $("#LooksHeadImg").fadeIn("slow");
        $("#LooksPortion").slideDown("slow");
        document.getElementById("LooksImg").src="Images/ETCR/Controls/Looks.png";

    }, 600)

}

//Open Heads Portion
function OpenHeadsPortion() {

    document.getElementById("HeadsImg").src="Images/ETCR/Controls/HeadActivated.png"

    $("#LooksPortion").slideUp("slow");
    $("#LooksHeadImg").fadeOut("slow");
    Back = "Heads";

    setTimeout(function(){

        $("#HeadsHeadImg").fadeIn("slow");
        $("#Skins").slideDown("slow");
        document.getElementById("HeadsImg").src="Images/ETCR/Controls/Head.png";

    }, 600)

}