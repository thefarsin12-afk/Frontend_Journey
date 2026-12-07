// 1.sum of digit in a number

var number = 2025;

var sum = 0;

while(number != 0){

    let last_digit = number % 10;

    sum = sum + last_digit;

    number = Math.floor(number / 10);
}

console.log(sum);


