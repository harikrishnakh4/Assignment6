
function calculateGrade() {
let a = Number(prompt ("Enter your marks for English"))
let b = Number(prompt ("Enter your marks for Maths"))
let c = Number(prompt ("Enter your marks for Science"))
let d = Number(prompt ("Enter your marks for Social"))
let e = Number(prompt ("Enter your marks for Hindi"))

let total = a+b+c+d+e;
let averageMarks = total/5;
let grade;

if(averageMarks>=90){
    grade = "A+";
}else if(averageMarks>=80 && averageMarks<=89){
    grade = "A";
}else if(averageMarks>=70 && averageMarks<=79){
    grade = "B";
}else if(averageMarks>=60 && averageMarks<=69){
    grade = "C";
}else if(averageMarks>=50 && averageMarks<=59){
    grade = "D";
}else if(averageMarks<50){
    grade = "F";
}else {
    grade = "Your input is invalid";
}

alert(`Total Marks : ${total}
Average : ${averageMarks}
Grade : ${grade}`)
}
