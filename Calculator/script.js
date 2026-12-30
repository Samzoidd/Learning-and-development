
const num=document.querySelectorAll(".number");
const op=document.querySelectorAll(".operator");
const an=document.getElementById("ans");
const backs=document.getElementById("back");
const space=document.getElementById("all_clear");
const dis=document.getElementById("display");

an.addEventListener("click",function(){
    dis.textContent=eval(dis.textContent);
})
function clear(){
    dis.textContent=dis.textContent.slice(0,-1);
}
backs.addEventListener("click",clear);
function clea(){
    dis.textContent="";
}
space.addEventListener("click",clea);

num.forEach(function(button) {
    button.addEventListener("click", function(){
        dis.textContent+=button.textContent;
    });
});

op.forEach(function(button) {
    button.addEventListener("click", function(){
        dis.textContent+=button.textContent;
    });
});