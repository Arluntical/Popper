var img = document.getElementById("popcat1");
var count = document.getElementById("score");
var slovakiaScore = document.getElementById('my_score');
var score = 0;
var MyScore = 14;

const sound = new Audio("pop.mp3");

const bgm = new Audio("./Soonish.mp3");
bgm.loop = true;
bgm.preload = "auto";

document.addEventListener("click", () => {
  bgm.play().catch(console.error);
  bgm.volume = 0.25;
  overlay.classList.add("fade");


  setTimeout(() => {
    overlay.remove();
  }, 1000);
}, { once: true });


bgm.play().catch(err => {
  console.log("Audio blocked or failed:", err);
});

function pop() {
  const clone = sound.cloneNode();
  clone.volume = 1;
  clone.play();
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// mouseclick event
img.addEventListener("mousedown", function(){
    increaseScore();
    const face = Math.floor(Math.random() * 4) + 1;
    if (face == 1) {
        img.src = 'AHHHHHHHHHHH.png';
    } else if (face == 2){
        img.src = 'pop lol.png';
    } else if (face == 3) {
        img.src = 'idiotic.png';
    } else if (face == 4) {
        img.src = 'yay.png';
    }
    pop();
});
    
img.addEventListener("mouseup", function(){
    img.src = 'normal.png';
});

document.body.addEventListener("mouseup", function(){
    img.src = 'normal.png';
});

// touch event
img.addEventListener("touchstart", function(){
    //increaseScore();
    const face = Math.floor(Math.random() * 4) + 1;
    if (face == 1) {
        img.src = 'AHHHHHHHHHHH.png';
    } else if (face == 2){
        img.src = 'pop lol.png';
    } else if (face == 3) {
        img.src = 'idiotic.png';
    } else if (face == 4) {
        img.src = 'yay.png';
    }
    pop();
});

img.addEventListener("touchmove", function(){
    img.src = 'normal.png';
    pop();
});

// Score on leaderboard

function increaseScore(){
    score++;
    MyScore++;
    count.innerHTML = score;
    slovakiaScore.innerHTML = MyScore;
    document.getElementById("table").rows[0].cells.item(3).innerHTML = MyScore;
}