const sentence = 'i am learning web dev.'
let reverse = ''
for(const letter of sentence){
    reverse = letter + reverse;
    
}
console.log(reverse);


for(let i = 0; i <sentence.length;i++){
    console.log(i);
    console.log(sentence[i])
}

const reversed = sentence.split('').reverse();
console.log(reversed)