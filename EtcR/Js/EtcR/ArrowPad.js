
	var Touchzone = document.getElementById("ArrowPad");
	Touchzone.addEventListener("touchstart", touchHandler, false);

	if (event.touches[0].pageX >= 28
		&& event.touches[0].pageX <= 52
		&& event.touches[0].pageY >= 0
		&& event.touches[0].pageY <= 28) {alert("Hi")}