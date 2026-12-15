var word = "ABBCD"

// var lst = []

// for(let chara of word){

//     if(lst.includes(chara)){
//         console.log(chara);
        
//     }
//     else{
//         lst.push(chara)
//     }
// }

var count = {}

for(let chara of word){

    if( !(chara in count)){

        count[chara]=1
    }

    else{
        console.log(chara);
        break
    }
}