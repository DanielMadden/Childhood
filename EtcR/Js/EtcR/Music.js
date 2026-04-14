var MusicSelected = 'Unknown'
var MusicStat = 'Paused'
var EnableMusicBar = false
var MusicBarSrc = document.getElementById("MusicBarSrc");
var DesertSong = new Audio("Music/Desert.ogg");
var ClownsSong = new Audio("Music/Clowns.ogg");
var FurtherSong = new Audio("Music/FightFurther.ogg");
var AssaultSong = new Audio("Music/Assault.ogg");
var CyaronsSong = new Audio("Music/Cyarons.ogg");
var AerithsSong = new Audio("Music/Aeriths.ogg");
var DeeperSong = new Audio("Music/Deeper.ogg");

function PPClicked() {

	if (MusicStat == 'Paused') {

		document.getElementById("MusicPP").src="Images/ETCR/Controls/MusicPlaying.png"
		if (MusicSelected == 'KingDesert') {DesertSong.play();MusicStat = 'Playing'}
		else if (MusicSelected == 'Clowns') {ClownsSong.play();MusicStat = 'Playing'}	
		else if (MusicSelected == 'FightFurther') {FurtherSong.play();MusicStat = 'Playing'}
		else if (MusicSelected == 'Assault') {AssaultSong.play();MusicStat = 'Playing'}
		else if (MusicSelected == 'CyaronsGate') {CyaronsSong.play();MusicStat = 'Playing'}	
		else if (MusicSelected == 'Aeriths') {AerithsSong.play();MusicStat = 'Playing'}
		else if (MusicSelected == 'Deeper') {DeeperSong.play();MusicStat = 'Playing'}
		else {
			alert("You have not selected any music yet!\nSelect your music in the shop!")
			document.getElementById("MusicPP").src="Images/ETCR/Controls/ArrowRight.png"
		}

	}

	else if (MusicStat == 'Playing') {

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

}

/*function MBEClicked() {

	if (EnableMusicBar == false) {

		EnableMusicBar = true;

		if (MusicSelected == 'KingDesert') {

			$("#MusicBarKD").show();
			$("#MusicBarC").hide();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").hide();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

		}
		else if (MusicSelected == 'Clowns') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").show();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").hide();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

	}	
		else if (MusicSelected == 'FightFurther') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").hide();
			$("#MusicBarFF").show();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").hide();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

	}
		else if (MusicSelected == 'Assault') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").hide();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").show();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").hide();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

	}
		else if (MusicSelected == 'CyaronsGate') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").hide();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").show();
			$("#MusicBarAE").hide();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

	}
		else if (MusicSelected == 'Aeriths') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").hide();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").show();
			$("#MusicBarD").hide();
			$("#MusicBar").hide();

	}
		else if (MusicSelected == 'Deeper') {

			$("#MusicBarKD").hide();
			$("#MusicBarC").hide();
			$("#MusicBarFF").hide();
			$("#MusicBarAOMC").hide();
			$("#MusicBarCY").hide();
			$("#MusicBarAE").hide();
			$("#MusicBarD").show();
			$("#MusicBar").hide();

	}
		else { $("#MusicBarEmpty").show() }

	}

	else if (EnableMusicBar == true) {

		EnableMusicBar = false; $("#MusicBar").hide();

	}

}*/