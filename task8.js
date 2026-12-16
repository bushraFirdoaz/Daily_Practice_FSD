let sub1 = 90
let sub2 = 80
let sub3 = 70

let tot = sub1+sub2+sub3
let avg = (tot)/3
let grade

if(sub1 <35 || sub2 <35 || sub3 < 35){
    console.log("Failed in exam")
}else if(avg >=90){
    grade = "A"
}else if(avg>=75){
    grade = "B"
}else if(avg >= 60){
    grade = "C"
}else{
    grade = "D"
}
console.log(tot, grade)