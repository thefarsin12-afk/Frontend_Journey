numbers = [10,20,30,40]

k=1

for (let num=1 ;num<=k;num++){

    let laste_element = numbers.pop()

    numbers.unshift(laste_element)
}
console.log((numbers));
