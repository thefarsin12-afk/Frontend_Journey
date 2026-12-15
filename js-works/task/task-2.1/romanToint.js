var userinput = "MCMXCIV".toLowerCase()

var romanObject = {

    "i":1,
    "v":5,
    "x":10,
    "L":50,
    "c":100,
    "D":500,
    "m":1000    
}

var sum = 0;

var i = 0;

var limit = userinput.length;

while(i<limit){

    let left = userinput[i]

    let right = userinput[i+1]

    if (romanObject[left]<romanObject[right]){

        sum = sum + (romanObject[right]) - (romanObject[left])

        i = i+2

    }

    else{
        sum = sum + romanObject[left]
        i = i+1
    }
}

console.log(sum);
