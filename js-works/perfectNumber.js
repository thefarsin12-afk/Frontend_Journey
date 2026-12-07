var number = 28;

var sum = 0;

for (let i=1; i<number; i++){

    if (number%i==0){

        sum = sum + i
    }
}

if (number == sum){

    console.log("perfect number");
}

else{
    console.log("not perfect number");
    
}