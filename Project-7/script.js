var music1 = new Audio("key01.mp3");
var music2 = new Audio("key02.mp3");
var music3 = new Audio("key03.mp3");
var music4 = new Audio("key04.mp3");
var music5 = new Audio("key05.mp3");
var music6 = new Audio("key06.mp3");
var music7 = new Audio("key07.mp3");
var music8 = new Audio("key08.mp3");
var music9 = new Audio("key09.mp3");
var music10 = new Audio("key10.mp3");
var music11 = new Audio("key11.mp3");
var music12 = new Audio("key12.mp3");

document.getElementById("white1").addEventListener("click", function() {
    music1.currentTime = 0;
    music1.play();
});

document.getElementById("white2").addEventListener("click", function() {
    music2.currentTime = 0;
    music2.play();
});

document.getElementById("white3").addEventListener("click", function() {
    music3.currentTime = 0;
    music3.play();
});

document.getElementById("white4").addEventListener("click", function() {
    music4.currentTime = 0;
    music4.play();
});

document.getElementById("white5").addEventListener("click", function() {
    music5.currentTime = 0;
    music5.play();
});

    document.getElementById("white6").addEventListener("click", function() {
    music6.currentTime = 0;
    music6.play();
});

document.getElementById("white7").addEventListener("click", function() {
    music7.currentTime = 0;
    music7.play();
});

document.getElementById("white8").addEventListener("click", function() {
    music1.currentTime = 0;
    music1.play();
});

document.getElementById("black1").addEventListener("click", function() {
    music8.currentTime = 0;
    music8.play();
});

document.getElementById("black2").addEventListener("click", function() {
    music9.currentTime = 0;
    music9.play();
});

document.getElementById("black3").addEventListener("click", function() {
    music10.currentTime = 0;
    music10.play();
});

document.getElementById("black4").addEventListener("click", function() {
    music11.currentTime = 0;
    music11.play();
});

document.getElementById("black5").addEventListener("click", function() {
    music12.currentTime = 0;
    music12.play();
});

document.addEventListener("keydown", function(event) {

    if (event.key.toLowerCase() == "c") {
        music1.currentTime = 0;
        music1.play();
    }

    if (event.key.toLowerCase() == "d") {
        music2.currentTime = 0;
        music2.play();
    }

    if (event.key.toLowerCase() == "e") {
        music3.currentTime = 0;
        music3.play();
    }

    if (event.key.toLowerCase() == "f") {
        music4.currentTime = 0;
        music4.play();
    }

    if (event.key.toLowerCase() == "g") {
        music5.currentTime = 0;
        music5.play();
    }

    if (event.key.toLowerCase() == "a") {
        music6.currentTime = 0;
        music6.play();
    }

    if (event.key.toLowerCase() == "b") {
        music7.currentTime = 0;
        music7.play();
    }

    if (event.key.toLowerCase() == "s") {
        music8.currentTime = 0;
        music8.play();
    }

    if (event.key.toLowerCase() == "p") {
        music9.currentTime = 0;
        music9.play();
    }

    if (event.key.toLowerCase() == "m") {
        music10.currentTime = 0;
        music10.play();
    }

    if (event.key.toLowerCase() == "l") {
        music11.currentTime = 0;
        music11.play();
    }

    if (event.key.toLowerCase() == "y") {
        music12.currentTime = 0;
        music12.play();
    }

});


