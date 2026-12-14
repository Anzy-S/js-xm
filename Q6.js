//from 5 numbers from the user and find the second largest no
let a = 5;
let b = 10;
let c = 20;
let d = 15;
let e = 30;
if (b>a) {
    let temp =a;
    a=b;
    b=temp;
}
if (c>a){
    b=a;
   a=c;
}
else if (c>b){
    b=c;
}
if (d>a){
    b=a;
    a=d
}
else if (d>b){
    b=d
}
if (e>a){
    b=a
    a=e
}
else if (e>b){
    b=e
}
console.log("Second largest number is " + b);