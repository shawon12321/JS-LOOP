const mobile = { 
    brand: 'samsung',
    price : 120000,
    color : 'gray',
    camera : '12mp',
    isNew : true 

}
// 'for in ' for object
for(const prop in mobile){
    // console.log(prop)
    // console.log(mobile[prop])
}
const keys = Object.keys(mobile)
console.log(keys)

// 'for of ' for array 
for(const key of keys){
    console.log(key,mobile[key])
}