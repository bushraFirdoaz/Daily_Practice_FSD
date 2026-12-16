let amount = 800
let distance = 12
let delivery_charge
if(amount>=1000){
    console.log("Delivery is free")
}else if(distance<=5){
    delivery_charge =30
}else{
    delivery_charge = 30+ Math.ceil((distance-5)/5) *10
}
console.log(delivery_charge)
console.log(amount+delivery_charge)