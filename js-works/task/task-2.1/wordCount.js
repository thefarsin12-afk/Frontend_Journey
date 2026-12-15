var word = "hai hello hai hello hello"

var wordCount = {}

for (let ch of word.split(" ")){

    if (ch in wordCount){

        wordCount[ch]+=1
    }

    else{

        wordCount[ch]=1
    }
}
console.log(wordCount);
