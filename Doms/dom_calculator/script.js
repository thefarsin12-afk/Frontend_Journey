function livescreen(event){

    let screen = document.querySelector("#screen")

    screen.value += event.target.value
}

function clearall(){

    document.querySelector("#screen").value=""
}

function evaluateexpression(){

    let currentValue = document.querySelector("#screen").value

    let result = eval(currentValue)

    document.querySelector("#screen").value=result

}

function backspace(){

    let currentValue = document.querySelector("#screen").value

    document.querySelector("#screen").value = currentValue.slice(0,-1)
    
}