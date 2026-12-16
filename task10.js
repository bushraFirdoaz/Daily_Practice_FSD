let age = 20
let salary = 25000
let credits = 750

if((age>=21 && age<60) && salary >=25000 && credits>=700){
    console.log("Eligible for Loan")
}else{
    if(age<25){
        console.log("Age is less")
    }else if(salary<25000){
        console.log("Salary is less")
    }else if(credits<700){
        console.log("Credits are less")
    }
}