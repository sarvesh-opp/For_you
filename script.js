// ===== Elements =====
const pages = document.querySelectorAll(".page");
const startBtn = document.getElementById("startBtn");
const envelope = document.querySelector(".envelope");
const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const typewriter = document.getElementById("typewriter");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const hearts = document.getElementById("hearts");

let musicPlaying = false;

// ===== Change Page =====
function showPage(index){
    pages.forEach(p=>p.classList.remove("active"));
    pages[index].classList.add("active");
}

// ===== Music =====
function setMusicButtonState(isPlaying){
    musicBtn.innerHTML = isPlaying ? "🎵" : "🔇";
}

function playMusic(){
    if(musicPlaying) return;

    const playPromise = music.play();

    if(playPromise && typeof playPromise.then === "function"){
        playPromise.then(()=>{
            musicPlaying = true;
            setMusicButtonState(true);
        }).catch(()=>{
            musicPlaying = false;
            setMusicButtonState(false);
        });
    } else {
        musicPlaying = true;
        setMusicButtonState(true);
    }
}

function pauseMusic(){
    music.pause();
    musicPlaying = false;
    setMusicButtonState(false);
}

function toggleMusic(){
    if(music.paused){
        playMusic();
    } else {
        pauseMusic();
    }
}

musicBtn.onclick = toggleMusic;
window.addEventListener("load", playMusic);
document.addEventListener("click", playMusic, { once: true });
document.addEventListener("touchstart", playMusic, { once: true });
document.addEventListener("keydown", playMusic, { once: true });

// ===== Typewriter =====
const letter = `

Dear Somu ❤️,

I know I made mistakes.

I know sometimes I don't have manners.

Sometimes I react without thinking.

Sometimes I hurt the person who means the most to me.

And for that...

I'm truly sorry.

You deserve respect.

You deserve love.

You deserve someone who makes you smile...

not someone who becomes the reason for your tears.

I can't change yesterday.

But I promise...

I'll become a better version of myself.

because you deserve it.

Thank you for reading this.

❤️
`;

let i = 0;

function typeText(){

    if(i < letter.length){

        typewriter.innerHTML += letter.charAt(i);

        i++;

        setTimeout(typeText,35);

    }

}

// ===== Page 1 =====
startBtn.onclick=()=>{

    playMusic();

    showPage(1);

};

// ===== Envelope =====
envelope.onclick=()=>{

    document.querySelector(".letter").style.transform="translateY(-120px)";

    setTimeout(()=>{

        showPage(2);

        typeText();

    },900);

};

// ===== Continue =====
continueBtn.onclick=()=>{

    showPage(3);

};

// ===== NO Button =====
function moveNo(){
    const buttons = document.querySelector('.buttons');
    const buttonWidth = noBtn.offsetWidth || 140;
    const buttonHeight = noBtn.offsetHeight || 48;
    const containerRect = buttons.getBoundingClientRect();
    const padding = 16;
    const maxX = Math.max(padding, containerRect.width - buttonWidth - padding);
    const maxY = Math.max(padding, containerRect.height - buttonHeight - padding);

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.zIndex = "1000";
}

function avoidNoClick(event){
    if(event.type === "touchstart" || event.type === "pointerdown"){
        event.preventDefault();
    }
    moveNo();
}

moveNo();
window.addEventListener("resize", moveNo);
noBtn.addEventListener("mouseenter", avoidNoClick);
noBtn.addEventListener("mousedown", avoidNoClick);
noBtn.addEventListener("pointerdown", avoidNoClick);
noBtn.addEventListener("touchstart", avoidNoClick, { passive: false });
noBtn.addEventListener("touchmove", avoidNoClick, { passive: false });

// ===== Hearts =====
function createHeart(){

    let span=document.createElement("span");

    span.innerHTML="❤️";

    span.style.left=Math.random()*100+"vw";

    span.style.fontSize=(18+Math.random()*22)+"px";

    span.style.animationDuration=(4+Math.random()*3)+"s";

    hearts.appendChild(span);

    setTimeout(()=>{

        span.remove();

    },7000);

}

setInterval(createHeart,350);

// ===== YES =====
yesBtn.onclick=()=>{

    showPage(4);

    for(let j=0;j<120;j++){

        setTimeout(createHeart,j*40);

    }

    // Sunrise
    document.body.style.transition="4s";

    document.body.style.background="linear-gradient(180deg,#FFB75E,#ED8F03,#FFD56F)";

};

// ===== Little Glow =====
setInterval(()=>{

    yesBtn.style.transform="scale(1.05)";

    setTimeout(()=>{

        yesBtn.style.transform="scale(1)";

    },500);

},1200);