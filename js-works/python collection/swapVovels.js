var letters = ['a,e,o,j,k,i']
 
var vovels =["a,e,i,o,u"]

let left = 0

let right = letters.length-1

while(left<right){

    if(text[right].include(vovels) && text[left].include(vovels)){

        text[left],text[right]=text[right],text[left]
    }
}