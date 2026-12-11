// 6.display sum of square digits in a number

var number = 1983

var sum = 0

while (number != 0){

    let last_digit = number % 10

    sum = sum + last_digit ** 2

    number = Math.floor(number / 10)

    
}
console.log(sum);