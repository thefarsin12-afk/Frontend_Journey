// this is decsion making fizzbuzz question working method

number = 11

// first passing to large number so that related
if (number % 15==0){

    console.log("fizzbuz");
}

// then second large
else if (number % 5 == 0){

    console.log("fizz");
    
}
// working to step based 
else if (number % 3==0){

    console.log("buzz");
    
}

else{
    console.log(number);
    
}