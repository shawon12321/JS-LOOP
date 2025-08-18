// continue --> skip this iteration
// break --> i am  done this loop
for(let i = 1; i <10; i++){
    if(i % 2 ===1){
        continue;

    }
    console.log(i);
}
let num = 0;
while(num < 20){
    num++
    if(num % 5 !==0){
        continue;
    }
    console.log(num)
}