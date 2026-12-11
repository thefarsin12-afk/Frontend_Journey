
var word = "a."

const alpha = "abcdefghijklmnoqrstuwxyz"

for(let chara of word){

    if (alpha.includes(chara.toLowerCase())){

        console.log("pangram");
        break
        
    }

    else{

        console.log("not pangram");
        
    }
}

// var ispangram = true

// for (let chara of word){

//     if(! chara.includesa(word))
//         ispangram = false
//     break
// }