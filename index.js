// Problem 1: Reverse a String

function myFunction(string) {
    return string.split("").reverse().join("").split(" ").reverse().join(" ")
};

console.log(myFunction("hello"))
// Problem 2: Count Vowels in a String


 const vowelFunction=(string)=>{
let vowels='aeiouAEIOU'
let count=0;
for(let i of string){
    if( vowels.includes(i) ){
        count++
    }
    
}return count
 }
 console.log(vowelFunction('programming'))

//  Problem 3: Check for Palindrome

const myPalindrome=(str)=>{
    let p=str.length-1
    for (let i=0;i<str.length/2;i++){
        if(str[i]!==str[p]){
return false
        }p--
       
    } return true
}
console.log(myPalindrome('madam'))
console.log(myPalindrome('hello'))

// Problem 4: Find the Maximum Number

const findNumber=(arr)=>{
    let largeN=arr[0]
    for(num of arr){
        if(num>largeN){
largeN=num
        }
    }return largeN
}
console.log(findNumber([5, 1, 9, 3]))
// Problem 5: Remove Duplicates from an Array

const myUniq=(arr)=>{
    return Array.from(new Set(arr))
}
console.log(myUniq( [1, 2, 2, 3,3, 4, 4]))
// Problem 6: Sum of All Numbers in an Array

const sumNum=(arr)=>{
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum +=arr[i]
    }return sum
}
console.log(sumNum([1, 2, 3, 4]))
// Problem 7: Find Even Numbers in an Array

const isEven=(arr)=>{
    let even=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            even.push(arr[i])
        }
    }return even

}
console.log(isEven([1, 2, 3, 4, 5, 6]))
// Problem 8: Capitalize First Letter of Each Word


const myCapitalize=(str)=>{

  return  str.split(' ').map(item=>item.replace(item.charAt(0),item.charAt(0).toUpperCase())).join(' ')
}
console.log(myCapitalize('hello world'))
// Problem 9: Find the Factorial of a Number
function fact(x) {
    if (x <= 1) {
        return 1
    }
    else {
        return (x * fact(x-1))
    }
}
console.log(fact(5))
// Problem 10: PingPong Challenge

const pingPong=()=>{
    for(let i=0;i<20;i++){
        if(i % 3===0 && i% 5 ===0){
 console.log("PingPong")
        }else if(i % 3===0){
          console.log("Pong") }
            else if( i% 5 ===0){
   console.log("Ping")
    }
    else console.log(i) 
    }
}
pingPong()