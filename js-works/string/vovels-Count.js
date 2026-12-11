// vowels count

word = "iam iam there"

const vovels = "aeius"

count = 0

for (let chara of word){

    if (vovels.includes(chara)){

        count++
        
    }
}

console.log(count);
