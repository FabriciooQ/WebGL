export function rand0toN(n, intFlag){
    if(intFlag){
        return Math.floor(0+Math.random()*n)
    }else{
        return 0+Math.random()*n
    }
    
}