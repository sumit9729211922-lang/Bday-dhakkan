const pages = document.querySelectorAll(".page");
let currentPage = 0;

function showPage(index){
    pages.forEach(page=>page.classList.remove("active"));
    pages[index].classList.add("active");
}

function nextPage(){
    if(currentPage < pages.length-1){
        currentPage++;
        showPage(currentPage);
    }
}

function prevPage(){
    if(currentPage > 0){
        currentPage--;
        showPage(currentPage);
    }
}

showPage(currentPage);

// Music Button
const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

musicBtn.onclick=()=>{

if(music.paused){
music.play();
musicBtn.innerHTML="⏸ Pause Music";
}
else{
music.pause();
musicBtn.innerHTML="🎵 Play Music";
}

}

// Floating Hearts
const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML=["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,350);

// Auto Next Every 8 Seconds
setInterval(()=>{

if(currentPage<pages.length-1){

nextPage();

}

},8000);

// Swipe Support
let startX=0;

document.addEventListener("touchstart",e=>{

startX=e.touches[0].clientX;

});

document.addEventListener("touchend",e=>{

let endX=e.changedTouches[0].clientX;

if(endX-startX>80){

prevPage();

}

if(startX-endX>80){

nextPage();

}

});