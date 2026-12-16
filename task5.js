let age = 12
let show_type = "Normal"

let price

if(show_type ==="Normal"){
    price=150
}else if(show_type ==="premium"){
    price =250
}

if(age<=12){
    price = price - (price *50)/100
}else if(age >=60){
    price = price - (price *30)/100
}

console.log("Final Ticket: "+price)