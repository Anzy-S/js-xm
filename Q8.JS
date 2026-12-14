//15 14 13 12
//11 10 9
//8 7 6
//5 4
//3
let num=15
for (row=4;row>=1; row--){
  let rowStr = '';
  for(col=1;col<=row;col++){
    rowStr+=num+' ';
    num--
}
console.log(rowStr);
}

