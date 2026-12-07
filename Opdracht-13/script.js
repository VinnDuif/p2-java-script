let leeftijd = prompt("Hoe oud bent u?");

let bericht = document.getElementById("bericht");

if (leeftijd <= 17) {
    bericht.innerHTML = "Je mag hier niet naar binnen";
}
else {
    bericht.innerHTML = "U mag hier naar binnen. Welkom!";
}
if (leeftijd >= 65) {
    bericht.innerHTML = "Welkom senior, u mag hier naar binnen"
}
if (leeftijd >= 122) {
    bericht.innerHTML= "Voer je echte leeftijd in!!!"
}