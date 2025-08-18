// odd number

// for(let i = 0; i < 20 ; i = i+1){
//     if(i%2){
//         console.log(i)
//     }
// }


// different ways
// for(let i =1; i <=30; i = i +1){
//     if(i%5===-0){
//         console.log(i)
//     }
// }

// for(let i=0; i <=30; i = i + 1 ){
//     if(i%3===0){
//         console.log(i)
//     }
// }
// for(let i=0; i <=30; i = i + 1 ){
//     if(i%5===0 || i%3===0){
//         console.log(i)
//     }
// }
for(let i=0; i <=30; i = i + 1 ){
    if(i%5===0 && i%3===0){
        console.log(i)
    }
}

// give me the sum of numbers from 1 to 20 that are devidible by 3
let total = 0;
for(let i = 1; i <=20; i = i+1){
   if(i %3===0){
    console.log(i)
    total = total + i;
    console.log('total',total)
   }
}
console.log('total of the numbers',total)