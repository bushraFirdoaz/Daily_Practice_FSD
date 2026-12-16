let tot_days = 30
let attended_days = 27
let attendance_percent = (attended_days/tot_days) *100
if(attendance_percent>=90){
    console.log("Excellent")
}else if(attendance_percent > 75){
    console.log("Good Attendance")
}else{
    console.log("Low Attendance")
}