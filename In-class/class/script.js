var festival= [
    "New Year", 
    "Valentine's Day", 
    "Easter", 
    "Halloween", 
    "Thanksgiving",
    "Christmas"
]

var mainContemt= document.querySelector("main")
function displayFestival(festival) {
    mainContent.document.querySelector =festival + "is coming";
   
}
var randomFestivalIndex=Math.floor(Math.random() * festival.length);
var randomFestival = festival[randomFestivalIndex];

displayFestival(randomFestival);