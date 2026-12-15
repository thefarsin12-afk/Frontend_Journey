var number = [2,2,2,3,3,3,4,4,4,1,1]

var happyCount = {}

for(let num of number){

    if (num in happyCount){

        happyCount[num]+=1
    }

    else{

        happyCount[num]=1
    }
}

for(let [k,v] of Object.entries(happyCount)){

    if (k==v){
        console.log(k,"happy number");
        
    }
}