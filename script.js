/* ===================================
        ELEMENTS
=================================== */

const loader = document.getElementById("loader");

const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const puzzle = document.getElementById("puzzle");

const hearts = document.querySelectorAll(".heart");

const heartContainer = document.getElementById("hearts");

const puzzleMessage = document.getElementById("puzzleMessage");

const particleContainer = document.getElementById("particles");

/* ===================================
        LOADER
=================================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.pointerEvents="none";

setTimeout(()=>{

loader.style.display="none";

},600);

},1500);

});

/* ===================================
        SCREEN CHANGE
=================================== */

function showScreen(id){

screens.forEach(screen=>{

screen.classList.remove("active");

});

document
.getElementById(id)
.classList.add("active");

}

/* ===================================
        START BUTTON
=================================== */

startBtn.addEventListener("click",()=>{

showScreen("puzzle");

});

/* ===================================
        SECRET HEART SEQUENCE
=================================== */

const secret=[5];

const wrongMessages = [

"🙈 Ehh... vul hoice. ❤️",

"😝 abar vul korcis gandu. 🔒",

"🥺 hoynai arektat tip de 💖",

"😂 etai khulber pais ne sauyei. ❤️",

"🤭 taratari khol 🤭",

];

let input=[];

hearts.forEach(btn=>{

btn.addEventListener("click",()=>{

const value=
Number(btn.dataset.id);

input.push(value);

btn.classList.add("correct");

setTimeout(()=>{

btn.classList.remove("correct");

},250);

checkSequence();

});

});

/* ===================================
        CHECK SEQUENCE
=================================== */

function checkSequence(){

    let index = input.length - 1;

    if(input[index] !== secret[index]){

        wrongAnimation();

        input = [];

        return;

    }

    if(input.length === secret.length){

        setTimeout(()=>{

            showScreen("unlock");

            startTyping();

        },500);

        input = [];

    }

}

/* ===================================
        WRONG ANIMATION
=================================== */

 function wrongAnimation(){

    hearts.forEach(btn=>{

        btn.classList.add("wrong");

    });

    const random =
    Math.floor(Math.random()*wrongMessages.length);

    puzzleMessage.innerHTML =
    wrongMessages[random];

    puzzleMessage.classList.add("show");

    setTimeout(()=>{

        hearts.forEach(btn=>{

            btn.classList.remove("wrong");

        });

    },500);

    setTimeout(()=>{

        puzzleMessage.classList.remove("show");

    },2500);
}



/* ===================================
        FLOATING HEARTS
=================================== */

function createHeart(){

const heart=
document.createElement("div");

heart.className=
"floating-heart";

heart.innerHTML="❤️";

heart.style.left=
Math.random()*100+"vw";

heart.style.fontSize=
(20+Math.random()*25)+"px";

heart.style.animationDuration=
(6+Math.random()*6)+"s";

heartContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},12000);

}

setInterval(createHeart,450);

/* ===================================
        PARTICLES
=================================== */

function createParticle(){

const p=
document.createElement("div");

p.className="particle";

p.style.left=
Math.random()*100+"vw";

p.style.bottom="-10px";

p.style.animationDuration=
(5+Math.random()*4)+"s";

particleContainer.appendChild(p);

setTimeout(()=>{

p.remove();

},9000);

}

setInterval(createParticle,180);

/* ===================================
        UNLOCK SCREEN
=================================== */

const typing =
document.getElementById("typing");

const continueBtn =
document.getElementById("continueBtn");

const unlockMessage =
`Congratulations! ❤️

obosese khulber palu re gandu
ekhan khulte eto somoy lage
re cudirvai ✨`;

function startTyping(){

typing.innerHTML="";

let index=0;

const timer=setInterval(()=>{

typing.innerHTML+=
unlockMessage.charAt(index);

index++;

if(index>=unlockMessage.length){

clearInterval(timer);

typing.innerHTML+=
'<span class="cursor"></span>';

}

},35);

}

/* ===================================
        CONTINUE
=================================== */

continueBtn.addEventListener("click",()=>{

showScreen("letter");

startLetter();

});

/* ===================================
        LOVE LETTER
=================================== */

const letterText =
document.getElementById("letterText");

const galleryBtn =
document.getElementById("galleryBtn");

const letterMessage =
`Aaaaaa...

mui janom tui egula dekhis...

sejonne tor jonne eta bananu

santi kori dekh 

akhn to tor bou nai

egula dekh r hat mar ❤️`;

function startLetter(){

letterText.innerHTML="";

let i=0;

const timer=setInterval(()=>{

letterText.innerHTML+=
letterMessage.charAt(i);

i++;

if(i>=letterMessage.length){

clearInterval(timer);

}

},30);

}

/* ===================================
        GALLERY
=================================== */

galleryBtn.addEventListener("click",()=>{

showScreen("gallery");

});

/* ===================================
        PHOTO SLIDER
=================================== */

const galleryImage =
document.getElementById("galleryImage");

const nextPhoto =
document.getElementById("nextPhoto");

const prevPhoto =
document.getElementById("prevPhoto");

const photos=[

"assets/photo1.jpg",

"assets/photo2.jpg",

"assets/photo3.jpg",

"assets/photo4.jpg",

"assets/photo5.jpg",

"assets/photo6.jpg",

"assets/photo7.jpg",

"assets/photo8.jpg",

"assets/photo9.jpg",

"assets/photo10.jpg",

];

let currentPhoto=0;

function updatePhoto(){

galleryImage.style.opacity="0";

setTimeout(()=>{

galleryImage.src=
photos[currentPhoto];

galleryImage.style.opacity="1";

},250);

}

nextPhoto.addEventListener("click",()=>{

currentPhoto++;

if(currentPhoto>=photos.length){

currentPhoto=0;

}

updatePhoto();

});

prevPhoto.addEventListener("click",()=>{

currentPhoto--;

if(currentPhoto<0){

currentPhoto=
photos.length-1;

}

updatePhoto();

});
/* ===================================
        TIMELINE
=================================== */

const timelineBtn =
document.getElementById("timelineBtn");

const giftBtn =
document.getElementById("giftBtn");

timelineBtn.addEventListener("click",()=>{

    showScreen("timeline");

});

/* ===================================
        GIFT SCREEN
=================================== */

giftBtn.addEventListener("click",()=>{

    showScreen("gift");

});

const openGiftBtn =
document.getElementById("openGiftBtn");

openGiftBtn.addEventListener("click",()=>{

    launchConfetti();

    showScreen("final");

});

/* ===================================
        MUSIC
=================================== */

const music =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

let playing=false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML="🔊";

        playing=true;

    }else{

        music.pause();

        musicBtn.innerHTML="🎵";

        playing=false;

    }

});

/* ===================================
        DARK MODE
=================================== */

const themeBtn =
document.getElementById("themeBtn");

let dark=false;

themeBtn.addEventListener("click",()=>{

    dark=!dark;

    if(dark){

        document.body.style.background="#111";

        themeBtn.innerHTML="☀️";

    }else{

        document.body.style.background="";

        themeBtn.innerHTML="🌙";

    }

});

/* ===================================
        CONFETTI
=================================== */

function launchConfetti(){

    for(let i=0;i<120;i++){

        const confetti=
        document.createElement("div");

        confetti.className="confetti";

        confetti.innerHTML=
        Math.random()>0.5?"❤️":"✨";

        confetti.style.left=
        Math.random()*100+"vw";

        confetti.style.fontSize=
        (15+Math.random()*20)+"px";

        confetti.style.animationDuration=
        (3+Math.random()*3)+"s";

        document
        .getElementById("confetti")
        .appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },6000);

    }

}

/* ===================================
        SPARKLES
=================================== */

function createSpark(){

    const spark=
    document.createElement("div");

    spark.className="spark";

    spark.style.left=
    Math.random()*100+"vw";

    spark.style.top=
    Math.random()*100+"vh";

    document
    .getElementById("sparkles")
    .appendChild(spark);

    setTimeout(()=>{

        spark.remove();

    },2000);

}

setInterval(createSpark,250);

/* ===================================
        RESTART
=================================== */

const restartBtn=
document.getElementById("restartBtn");

restartBtn.addEventListener("click",()=>{

    currentPhoto=0;

    input=[];

    showScreen("welcome");

});

/* ===================================
        AUTO MUSIC
=================================== */

document.body.addEventListener("click",()=>{

    if(!playing){

        music.play().catch(()=>{});

        playing=true;

        musicBtn.innerHTML="🔊";

    }

},{once:true});

/* ===================================
        END
=================================== */

console.log("Only For You ❤️ Loaded Successfully");