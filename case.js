const school = 'RAJUK UTTARA SCHOOL'

console.log(school.toLowerCase())
// uppercase : ABCDE FGHIJ KLMNO PQRST UVWXY Z
// lowercase : abcde fghij klmno pqrst uvwxy z
const subject = 'Chemistry'
const book = 'chemistry'
if(subject.toLowerCase() === book.toLowerCase()){
    console.log('ami porikkhai fataiya falamu')

}
else{
    console.log('hudai pista ultai ar bhat khai')
}

const drink = 'water';
const lequid = '  water'
if(drink.trim === lequid.trim){
    console.log('ami pani khamu')
}
else{
    console.log('ami pani khamu na pet bhora')
}