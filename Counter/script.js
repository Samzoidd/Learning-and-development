let count =0;
const display=document.getElementById("count");
const inc=document.getElementById("increase");
const dec=document.getElementById("decrease");
const dub=document.getElementById("double");
const res=document.getElementById("reset");
function increase(){
    count=count+1;
    display.textContent=count;
}
function decrease(){
    if (count<=0){
        count=0;
    }
    else{
         count=count-1;
    }
    display.textContent=count;
}
function double(){
    count=count+2;
    display.textContent=count;
}
function reset(){
    count=0;
    display.textContent=count;
}
inc.addEventListener("click",increase);
dec.addEventListener("click",decrease);
dub.addEventListener("click",double);
res.addEventListener("click",reset);