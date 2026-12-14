//w.a.p to check if a number is a prime
let num=7;
let count=0;
for(i=1;i<=num;i++) {
  if(num%i==0){
    count++;
  }
}
if(count==2) {
  console.log("prime no");
}else{
  console.log("not prime");
}