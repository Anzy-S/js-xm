//Accept a number and find:
//total no of digits.
//sum of all digits.
//product of all digit
let num=123
let org=num
let count=0
let sum=0
let product=1
while (num>0){
    let digit=num%10
    count++
    sum+=digit
    product*= digit
    num= Math.floor(num/10)
}
console.log('Total digits',count)
console.log('Sum of digits',sum)
console.log('Product of digits',product)
