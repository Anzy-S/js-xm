//H     H
//H     H
//H H H H
//H     H
//H     H
 
for(row=1;row<=5;row++){
   let rowStr=''
    for(col=1;col<=5;col++){
        if(col==1||col==5||row==3){
            rowStr+='H'+' '
        }else{
            rowStr+=' '
        }
    }
    console.log(rowStr)
}
