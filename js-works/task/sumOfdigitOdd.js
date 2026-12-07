// 4.dispay sum of digit in a odd number

var number = 2345;

var sum = 0;

while(number != 0){

    let last_digit = number % 10

    if (last_digit % 2 != 0){

        sum = sum + last_digit
    }

    number = Math.floor(number / 10)
}

console.log(sum);
