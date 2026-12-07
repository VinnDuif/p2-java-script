

//let budget = 100;
//if (budget >= 60) {
//    console.log("Je hebt genoeg geld");

//}
//else {
//    console.log("Je hebt niet genoeg geld");
//}

let budget = 100;
let product = 60;

let resultaat = document.getElementById("budget");

if (budget >= product) {
    console.log("Je hebt genoeg geld");
    resultaat.innerHTML = "U heeft genoeg geld";
    resultaat.style.color = "green";
}
else {
    console.log("Je hebt te weinig geld");
    resultaat.innerHTML = "Je hebt te weinig geld";
    resultaat.style.color = "red";
}

