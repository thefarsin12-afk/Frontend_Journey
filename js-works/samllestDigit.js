var number = 22789

// using to number % 10 so that using to 
// this number last digit then comparing another digit 
var smallest = number % 10

while(number !=0 ){

    let last_digit = number % 10

    if (last_digit <= smallest){

        smallest = last_digit
    }

    number = Math.floor(number/10)
}

console.log((smallest));
