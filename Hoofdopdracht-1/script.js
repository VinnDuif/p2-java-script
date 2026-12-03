function light_mode() {
    
    let titel = document.getElementById("titel");
    console.log("goedemorgen");

    titel.innerHTML = "Goedemorgen☀️";
    document.body.style.backgroundColor = "white"
    document.body.style.color = "black"
}

function dark_mode() {
    
    let titel = document.getElementById("titel");
    console.log("Goede avond");

    titel.innerHTML = "Goede avond🌙";
    document.body.style.backgroundColor = "black"
    document.body.style.color = "white"
}