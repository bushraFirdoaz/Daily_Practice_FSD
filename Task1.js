let acc_bal = 10000
let with_draw = 4000

if(with_draw < acc_bal){
    let remaining = acc_bal - with_draw
    console.log(remaining)
}else{
    console.log("Insufficient balance")
}