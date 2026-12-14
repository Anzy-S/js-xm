//w a p to print all amstrong number b/w 1 & 1000
for(num=1;num<=1000;num++){
    let temp=num;
    let sum=0;
    while(temp>0){
        let digit=temp%10;
        sum+=digit**3;
        temp=Math.floor(temp/10);
    }
    if(sum==num){
        console.log(num);
    }
}