let budget = 100
let product = prompt("Hoeveel kost je product?");

let berekening = document.getElementById("Berekening");

if (budget >= product) {
    berekening.innerHTML = "Je hebt genoeg geld";
    berekening.style.color = "green"
} 
else {
    berekening.innerHTML = "Je hebt te weinig geld";
    berekening.style.color = "red"
}