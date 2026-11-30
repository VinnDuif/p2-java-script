let paragraaf = document.getElementById("paragraaf");

let leeftijd = prompt("In welk jaar was je geboren?");

let x = leeftijd;
let y = "2026";

paragraaf.innerHTML = "Je bent "+ (y - x) +" jaar oud!";