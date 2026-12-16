let reg_email = "bushra@gmail.com"
let reg_password = "bushra#123"

let email = prompt("Enter your Email")
let password = prompt("Enter your password")

if(email ==" " || password == " "){
    console.log("Password or Email cannot be empty")
}else if(email == reg_email && password == reg_password){
    console.log("Login Successful")
}else{
    console.log("Invalid Credentials")
}