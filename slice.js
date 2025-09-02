const adress = 'andorKilla'
const part = adress.slice(2,5);
console.log(part)

const sentence = 'I am a web developer.';
console.log(sentence.split(' '));

const friendStr = 'rahim,karim,fahim,dahim';
const friend = friendStr.split(',');
console.log(friend);

const realFriends =  [ 'rahim','karim','halim','dalim']
console.log(realFriends.join())
console.log(realFriends.join('.'))
console.log(realFriends.join('|'))
console.log(realFriends.join('-'))