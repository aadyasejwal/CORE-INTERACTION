var festival= [
    "New Year", 
    "Valentine's Day", 
    "Easter", 
    "Halloween", 
    "Thanksgiving",
    "Christmas"
]

var mainContent= document.querySelector("main")
var changeButton= document.querySelector(".change")

function displayFestival(festival) {
    mainContent.textContent = festival + " is coming";
   
}
var randomFestivalIndex=Math.floor(Math.random() * festival.length);
var randomFestival = festival[randomFestivalIndex];
displayFestival(randomFestival);

changeButton.addEventListener("click", function() {
var randomFestivalIndex=Math.floor(Math.random() * festival.length);
var randomFestival = festival[randomFestivalIndex];
displayFestival(randomFestival);});