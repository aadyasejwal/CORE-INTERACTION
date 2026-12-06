var music1 = new Audio("1.mp4");
var music2 = new Audio("2.mp4");
var music3 = new Audio("3.mp4");
var music4 = new Audio("4.mp4");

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

});


