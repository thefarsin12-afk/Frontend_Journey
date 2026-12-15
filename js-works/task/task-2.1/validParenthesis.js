var symbolsObjcet = "[]{}()"

var symbolsStorage = {

    "[":"]",
    "{":"}",
    "(":")"
}

var inValid= true

var openings = []

for (let symbols of symbolsObjcet){

    if(symbols in symbolsStorage){

        openings.push(symbols)
    }

    else{

        let currentOpenig = openings.pop()

        if(symbols != symbolsStorage[currentOpenig]){

            inValid = false
            break
        }

    }
}

if (inValid == false){

    console.log("Invalid");
    
}

else{
    console.log(inValid?"valid":"invalid");
    
}
