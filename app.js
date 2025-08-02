// Operators
// 1. arithmatic 
console.log(2+3)
console.log("2"+3)// type conversion strings
console.log(4-"1")// it's considered as numbers
console.log(4/2) // quotient so o/p is 2
console.log(5%2) //remainder so o/p is 1
// 2. relational (specifies relations between 2 operators)
// its o/p is boolean 
console.log(5>2)// true
console.log(5<2)//false
console.log(5>=2)
// ==,>=,<=,=== (checks value along with datatype)
console.log(4!=5)
//3.bitwise operators
console.log(4&5)//(&- based on truth table )
console.log(4|5) // 5
// <<,>>
//4.logical operators
//(&&- based on scenario)
console.log(3&&2)
console.log(4|| false)
// operand 1 is t - operand 1 is o/p
//operand 1 is f - operand 2 is o/p
// false- NaN,undefined,' ',0,null
console.log(!1)
// 5.Assigment operator
console.log(5=5)
//6.iternary 
//(condition)?" true part":"false part"
//()?:
const result =(5>2)?0:5
console.log(result)
////flow control statements
//1.i if:
// syntax:
// if(condition should be true){
//     console.log()
// }
//1.ii if-else:
// if(true){
//     body
// }
// else(if the condition is false){

// }
//1.iii if ,else-if and else:
// if(true){
//     body
// }
// else if(true){// we sholud check both if and else if conditions 
//     body
// }
// else{
//    body
// }
// 2.looping statements (for,while,do while):
// for loop iterative statements only ,while as long as it satisfying the given condition loop breaks when the condition is false, do while the loop will be executed at leastonce here 
// array - square brackets 
for(i=0;i<n;i++){
console.log(i)
}
// while loop:
// while(condition){
//     body
// } if we know iteration prefer for loop if not while loop
var i =1
while(i<=100){
    console.log(i)
    i+1
}
// do while:
// do{
//     body
// }while(condition) 
var i=1
do{
    console.log(i)
    i+1
}while(i<=100)
// 3.transfer statements:(break ,continue)
for(i=1;i<=100;i+1){
    if(i == 3){
        break// continue it avoids 3 and prints remaining but if we use break it breaks at 3 and stops printing
    }else{
    console.log(i)
    }
}
// FUNCTIONS:
//Function which executes a block of code
// function executes when 1. there is function declaration and 2. function calling 
function name(){
    for(i =1;i<=100;i++){
        if(i %2 ==0){
        console.log(i)}
        else{
            continue
        }
    }
}
name()
function name1(a,b){
    return a+b
}
a= 30
b=80
const res = name1()
console.log(res)
name1()
// arrow function:()=>{} :es 6, direct returning nad syntax difference 
const name =()=>{
    console.log("coding")
}
name()
// to return :
const name2 =()=>10
console.log(name2())
// String methods:
const name3 = 'virat${love}'
const name4 = anushka
const love = " 79 centuries"
console.log(name3)
console.log(name3.length)//length of string
console.log(name3.charAt(1))// char at particular index
console.log(name3.charCodeAt(1))// ascii value for particular char A=> 65+26; a=>97+26 126
console.log(name3.codePointAt(1))// same as charcode at
console.log(name3.concat(name4))// joins the strings
// trim() == removes the space at the end.
// Array Methods:
const numbers = [10,20,30,40]
console.log(numbers[3])
console.log(numbers.length)
numbers.push(12)// adds the numbers to last
numbers.pop()// deletes the last number
//numbers.map( anonymous functions(){
//}) its output is always array only on arrays ,chaining is possible like from below example we can double it again 
//anonymoous functions == ()=>{}
    const res1=numbers.map((x)=>{
        return x+x
    })
    console.log(res1)
for(i=0;i<=numbers.length-1;i++){
    console.log(2*numbers[i])
}
const res3=numbers.filter((x)=>{
    return x>25
})
console.log(res3)
// reduce array method type its result is single numbers like its sum or gretest value or lowest value
const res4 = numbers.reduce((x,y)=>{
    return x=x+y
})
console.log(res4)
// higher order functions map,reduce ,filter- its a funtion which takes another function as an argument
//call back function is a function which becomes as an argument for another function
// arrays destructing: take out values from an array without using indexing
const [one,two,three] = numbers
//object destructing:
// const user{
//     name: "Nikhitha"
//     age:21
//     email: nikhithgurunatham@gmail.com
//     Address: AP,ctr
// }
// const {name,age,email}= user
// for object we have to use same variable names but for arrays we can use differnt ones
// rest and speed operator
// rest - grouping the indivual elements(...a)a- any variable in function 
// speed - for spreading too same
// Input(group) ===> ... spread====> o/p(individual)
// input(individaul) ====> ...rest =====> o/p(group)
//TYPES OF ERRORS:(SYNTAX,LOGICAL,RUNTIME(EXCEPTION))
//handling runtime errors or exception handling
console.log(2/0)