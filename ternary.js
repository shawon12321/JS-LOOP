const age = 110 ;
// normal case

// if (age >=18){
//     console.log('tui vote dite parbi')
// }
// else{
//     console.log('tui vote dite parbi na ')
// }

// simple case
// age >=12 ? console.log('vote dis') : console.log('ghuma jaiya') 

let price = 500;
const isLeader = false;
if (isLeader === true){
 price = 0;
}
else{
    price = price + 100
}
console.log(price)

price = isLeader===true ? 0 : price + 100;