var word = ["cricket","football","chess","hockey","badminton"]

// convert all word to uppercase = map
var uc = word.map(chara=>chara.toUpperCase())
console.log(uc);

// word with starting with vowels
var vc = word.filter(chara=> "aeiou".includes(chara[0]))
console.log(vc);

// words with length > 5
var length = word.filter(chara=> chara.length > 5)
console.log(length);


// sort words wrt length
word.sort((chara1,chara2)=>chara2.length-chara1.length)
console.log(word);


// word with most number of character
var most = word.reduce((ch1,ch2)=>ch1.length > ch2.length?ch1:ch2)
console.log(most);

