function handleIncrement(){

    let screen = document.querySelector("#screen")

    let currentValue = Number(screen.innerHTML)

    let newValue = currentValue + 1

    screen.innerHTML = `${newValue}`
}

function handleDecrement(){

    let screen = document.querySelector("#screen")

    let currentValue = Number(screen.innerHTML)

    let newValue = currentValue - 1

    screen.innerHTML = `${newValue}`
}

function handleReset(){

    document.querySelector("#screen").innerHTML=0
}