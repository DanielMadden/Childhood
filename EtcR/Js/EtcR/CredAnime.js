
//Open Credits
function OpenCredits() {

	document.getElementById("CreditsButton").src="Images/ETCR/Controls/CreditsActivated.png"

    $("#Game").fadeOut("slow");
    $("canvas").fadeOut("slow");

    //Stop all current music
    if (MusicStat == 'Playing') {

        document.getElementById("MusicPP").src="Images/ETCR/Controls/MusicStopped.png"
        DesertSong.pause();
        ClownsSong.pause(); 
        FurtherSong.pause();
        AssaultSong.pause();
        CyaronsSong.pause();
        AerithsSong.pause();
        DeeperSong.pause();
        MusicStat = 'Paused';

    }

    //Play Clownzzz
    ClownsSong.play()

    //Slide Credits Down
    setTimeout(function(){

    	$("#Credits").slideDown();
    	document.getElementById("CreditsButton").src="Images/ETCR/Controls/Credits.png";

    	//Slide Image Credits Up And Html Credits Down
    	setTimeout(function CreditsAnimation(){

    		$("#ImageCred").slideUp();
    		$("#HtmlCred").slideDown();

    		//Slide Html Credits Up And Css Credits Down
    		setTimeout(function(){

    			$("#HtmlCred").slideUp();
    			$("#CssCred").slideDown();

    			//Slide Css Credits Up And JavaScript Credits Down
    			setTimeout(function(){

    				$("#CssCred").slideUp();
    				$("#JavascriptCred").slideDown();

    				//Slide Javascript Credits Up And Special Thanks Credits Down
    				setTimeout(function(){

    					$("#JavascriptCred").slideUp();
    					$("#SpecialThxCred").slideDown();

    					//FadeOut Special Thanks
    					setTimeout(function(){

    						$("#SpecialThxCred").fadeOut();

    						//FadeIn BackButton
    						setTimeout(function(){

    							$("#CredBackButton").fadeIn();

 								}, 3000);

 							}, 12000);

 						}, 6000);

 					}, 6000);

 				}, 6000);

 			}, 6000);

 		}, 1000);

}

//Back Function
function CredGoBack() {

	document.getElementById("CredBackButton").src="Images/ETCR/Controls/BackArrowActivated.png"

        $("#Credits").fadeOut(); $("#CredBackButton").fadeOut();

        setTimeout(function(){ 
            $("#Game").fadeIn("slow"); $("canvas").fadeIn("slow"); 
             document.getElementById("CredBackButton").src="Images/ETCR/Controls/BackArrow.png"
            $("#ImageCred").show();
            //Pause Clowns Song
            ClownsSong.pause()

            //Play a song if there was one playing before the credits were clicked
           if (MusicStat == 'Paused') {

        document.getElementById("MusicPP").src="Images/ETCR/Controls/MusicPlaying.png"
        if (MusicSelected == 'KingDesert') {DesertSong.play();MusicStat = 'Playing'}
        else if (MusicSelected == 'Clowns') {ClownsSong.play();MusicStat = 'Playing'}   
        else if (MusicSelected == 'FightFurther') {FurtherSong.play();MusicStat = 'Playing'}
        else if (MusicSelected == 'Assault') {AssaultSong.play();MusicStat = 'Playing'}
        else if (MusicSelected == 'CyaronsGate') {CyaronsSong.play();MusicStat = 'Playing'} 
        else if (MusicSelected == 'Aeriths') {AerithsSong.play();MusicStat = 'Playing'}
        else if (MusicSelected == 'Deeper') {DeeperSong.play();MusicStat = 'Playing'}
        else {document.getElementById("MusicPP").src="Images/ETCR/Controls/ArrowRight.png"}

    }

        }, 400)

}