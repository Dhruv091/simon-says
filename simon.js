let gameseq=[];
let userseq=[];

let btns=["yellow","red","blue","green"];
let h2=document.querySelector("h2");

let started=false;
let level=0;

document.addEventListener("keydown",function(){
    if(started==false){
        console.log("game started");
    }
    started=true;
    levelUp();
});

function flash(btn){
    btn.classList.add("flash");
    
    setTimeout(function() {
        btn.classList.remove("flash");
    },500);
}

function userflash(btn){
    btn.classList.add("userflash");
    
    setTimeout(function() {
        btn.classList.remove("userflash");
    },500);
}

function levelUp(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    console.log(gameseq);
    flash(randbtn);
}

function check(idx){

    if(userseq[idx]===gameseq[idx]){
        if(userseq.length===gameseq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML=`game over! your score was <b>${level}</b><br> Press any key to restart`; 
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },500);
        reset();
    }
    
}
 
function btnPress(){
    let btn=this;
    userflash(btn); 

    let userColor=btn.getAttribute("id");
    userseq.push(userColor);
    console.log(userseq);

    check(userseq.length-1);
}   

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started =false;
    gameseq=[];
    userseq=[];
    level=0;
}