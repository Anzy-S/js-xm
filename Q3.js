//check whether if a number is perfect no or not
//A perfect no is a no whose sum of proper divisors equal to zero
let num = 6;
let sum = 0;

for (let i = 1; i < num; i++) {
  if (num%i==0) {
    sum=sum+i;
  }
}sum==num?console.log('perfect number'):console.log('Not perfect number')

