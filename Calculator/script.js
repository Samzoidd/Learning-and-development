let output="";
let number1="";
let number2="";
const numbers=document.querySelectorAll(".number");
const back=document.getElementById("all_clear");
const add=document.getElementById("addition");
const sub=document.getElementById("subtraction");
const div=document.getElementById("division");
const multi=document.getElementById("multiplication");
const result=document.getElementById("ans")
const show=document.getElementById("display");
function append(){
    output=output+number;
    show.textcontent=output;
}
numbers.addEventListener("click",append);

