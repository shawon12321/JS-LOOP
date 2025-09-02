const college = {
    name : 'hatimara high school and college', //comma dite hobe
    class : ['11','12','13','14'],
    events : ['indpendentday'],
    unique : {
        color : 'blue',
        result : {
            gpa : 5,
            merit : 'top',
            
        }
    }


}
// console.log(college.unique.color)\
// console.log(college.unique.result.gpa)
college.unique.result.merit = 'bad college'
console.log(college.unique.result.merit)
delete college.class;
console.log(college)