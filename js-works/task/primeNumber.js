// 7.display number prime number or not prime number

function isprimenumber(number){

    let i = 2

    let isPrime = true

    if (number <= 1){

        isPrime = false
    }

    while (i < number){

        if (number % i == 0){

            isPrime = false
        }

        i++
    }
    console.log(isPrime?"primenumber":"notprimenumber");

        
}

isprimenumber(10)