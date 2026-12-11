var arr = [2,4,6,7,8,]

var sum = arr.reduce((n1,n2)=>n1+n2)

console.log(sum);

var product = arr.reduce((n1,n2)=>n1*n2)
console.log(product);

var max = arr.reduce((n1,n2)=>n1>n2?n1:n2)
console.log(max);

var min = arr.reduce((n1,n2)=>n1<n2?n1:n2)
console.log(min);
