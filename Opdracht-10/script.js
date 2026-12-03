function groet_ochtend() {
    
    let titel = document.getElementById("titel");
    console.log("goedemorgen");

    titel.innerHTML = "Goedemorgen";
    document.body.style.backgroundColor = "lightyellow"
    document.body.style.color = "black"
}

function groet_middag() {
    
    let titel = document.getElementById("titel");
    console.log("goedemiddag");

    titel.innerHTML = "Goedemiddag";
    document.body.style.backgroundColor = "orange"
    document.body.style.color = "black"
}

function groet_avond() {
    
    let titel = document.getElementById("titel");
    console.log("goedeavond");

    titel.innerHTML = "Goedeavond";
    document.body.style.backgroundColor = "darkblue"
    document.body.style.color = "lightblue"
}