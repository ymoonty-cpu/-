
let currentSize = 16;

function increaseFont(){
currentSize += 2;
document.body.style.fontSize = currentSize + "px";
}

function decreaseFont(){
currentSize -= 2;
document.body.style.fontSize = currentSize + "px";
}

function toggleLanguage(){

let elements = document.querySelectorAll("[data-ar]");

elements.forEach(el=>{

if(document.documentElement.lang==="ar"){
el.innerText = el.dataset.en;
document.documentElement.lang="en";
document.body.dir="ltr";
}else{
el.innerText = el.dataset.ar;
document.documentElement.lang="ar";
document.body.dir="rtl";
}

});

}
