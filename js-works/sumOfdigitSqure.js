//6.display sum square of digits in a number

var number = 2026;

var sum = 0;

while (number != 0){

    let last_digit = number % 10

    let square = last_digit ** 2

    sum = sum + square;

    number = Math.floor(number/10)
}
console.log(sum);
