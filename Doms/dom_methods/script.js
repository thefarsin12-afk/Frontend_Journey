function HandleTurnRed(){

    let heading = document.getElementsByTagName("h1")

    for(let tag of heading){

        tag.style.color = "red"
    }
}

function HandleTurnGreen(){

    let heading = document.getElementsByTagName("h2")

    Array.from(heading).map(tag=>tag.style.color="green")
    
    // for(let tag of heading){

    //     tag.style.color = "green"
    // }
}

function HandleTurnGold(){

    let heading = document.getElementById("line")

    heading.style.color="gold"
}

function HandleHero(){

    let heros = document.getElementsByClassName("hero")

    // for(let tag of heros){

    //     tag.style.color = "orange"
    // }
    
    Array.from(heros).map(tag=>tag.style.color = "orange")
    
}