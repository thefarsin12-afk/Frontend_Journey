var number = 1629

var largest = 0

while(number!=0){

    // using to inside the loop

    let last_digit = number % 10

    if (last_digit>largest){

        largest = last_digit
    }

    number = Math.floor(number/10)
}
console.log(largest);
