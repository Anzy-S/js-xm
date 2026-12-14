
//* 
//  * 
//    *
//      * 
//        *

for(row=1;row<=5;row++){
    rowStr=''
    for(col=1;col<=5;col++){
        if(row==col){
            rowStr+='*'+' '
        }else{
            rowStr+=' '
        }
    }
    console.log(rowStr)
}