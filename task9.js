let data_plan 
let gb = 11

if(gb<=2){
    data_plan = 99
}else if(gb>2 && gb<=5){
    data_plan = 199
}else if(gb>5 && gb<=10){
    data_plan = 299
}else{
    console.log("Please select an unlimited plan")
}
console.log(data_plan)