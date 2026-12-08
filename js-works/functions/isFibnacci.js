// function IsFibnacciNumber(number){

//     let first = 0

//     let second = 1

//     let next = 0

//     for (let i =1; i<=number; i++){

//         next = first + second

//         first = second

//         second = next
//     }

//     if (number <= next){

//         console.log("fibnacci number");
//     }

//     else{

//         console.log("is not fibnaci number");   
//     }
// }

// IsFibnacciNumber(7)

function fibnacciNumber(number){

    let first = 0;

    let second = 1;

    let next = 0;


    let isfibo = false

    while (next <= number){

        next = first + second

        first = second

        second = next

        if(next == number){

            isfibo = true
            break
        }
    }
    console.log(isfibo==true?"fibanacci number":"is not fibnacci number");
    
}

fibnacciNumber(8)
fibnacciNumber(7)