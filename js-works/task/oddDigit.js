// 3.display odd digit in a number

var number = 8932;

while (number != 0 ){

    let last_digit = number % 10;

    if (last_digit % 2 != 0){

        console.log(last_digit);
    }

    number = Math.floor(number / 10);
}