// convert to uppercase and filter to vovels
var word = ["earn","learn","air","power","fight"]

var uc = word.map(chara=>chara.toUpperCase())
console.log(uc);

var vs = word.filter(chara=> "aeiou".includes(chara[0]))
console.log(vs);
