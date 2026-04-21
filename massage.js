let button =
document.getElementById("massage-button");

let clickSound =
document.getElementById("click-sound");

button.onclick = function () {

  clickSound.currentTime = 0;

  clickSound.play();

};

let btn =
document.getElementById("massage-button");

let popup =
document.getElementById("popup-overlay");

let closeBtn =
document.getElementById("close-popup");

let popupSound =
document.getElementById("popup-sound");


// Show popup + play music

btn.addEventListener("click", function() {

  popup.style.display = "flex";

  popupSound.currentTime = 0;

  popupSound.play();

});


// Close popup

closeBtn.addEventListener("click", function() {

  popup.style.display = "none";

});