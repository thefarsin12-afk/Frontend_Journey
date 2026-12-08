function fibnacciSeries(limit){

    let first = 0

    let second = 1

    let next = 0

    for(let i=1;i<=limit;i++){

        next = first + second

        console.log(next);

        first = second

        second = next
    }
}

fibnacciSeries(15)