let particles = [];
let groundHeights = []; 
let bg = 20;

const sentences = [
  "말은사람의입에서태어났다가사람의귀에서죽는다.하지만어떤말들은죽지않고사람의마음속으로들어가살",
  "아남는다.사람을좋아하는일이꼭울음으로여겨질때가많았다.일부러시작할수도없고그치려해도잘그쳐지",
  "지않는.흐르고흘러가다툭툭떨어지기도하며.일상의공간은어디로든떠날수있는출발점이되어주고여행의",
  "시간은그간우리가지나온익익숙함들을가장눈부신것으로되돌려놓는다.떠나야돌아올수있다.말은죽는다"
];

let currentSentenceIdx = 0;
let lineOffsetRow = 0; 

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('serif'); 
  textAlign(CENTER, CENTER); 
  noStroke();
  

  for (let i = 0; i < width; i++) {
    groundHeights[i] = height - 30;
  }
  

  initSentence(sentences[currentSentenceIdx], lineOffsetRow);
}

function draw() {
  background(bg);
  
  let allIdle = true; 

  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    p.update();
    p.show();
    
  
    if (p.state === "ARRIVE") {
      allIdle = false;
    }
    
  
    if (p.state === "FALL") {
      let xIdx = floor(p.x);
      
      if (xIdx >= 0 && xIdx < width && p.y >= groundHeights[xIdx]) {
        p.y = groundHeights[xIdx]; 
        p.state = "STACKED";       
        
      
        let stackRadius = 16; 
        for (let a = xIdx - stackRadius; a < xIdx + stackRadius; a++) {
          if (a >= 0 && a < width) {
            groundHeights[a] -= map(abs(a - xIdx), 0, stackRadius, 14, 0);
          }
        }
      }
    }
  }
  
 
  let idleCount = particles.filter(p => p.state === "IDLE").length;
  if (idleCount === 0 && allIdle && particles.length > 0) {
    lineOffsetRow++; 
    currentSentenceIdx = (currentSentenceIdx + 1) % sentences.length;
    initSentence(sentences[currentSentenceIdx], lineOffsetRow);
  }
}

function initSentence(txt, rowOffset) {
  bg = color(random(20, 40), random(20, 40), random(20, 40));

  let gap = 32; 
  let cols = floor((width - 200) / gap);
  
  for (let i = 0; i < txt.length; i++) {
    let col = i % cols;
    let row = floor(i / cols) + rowOffset; 
    
    let targetX = 100 + col * gap;
    let targetY = 150 + row * gap; 
    
    particles.push(new Char(targetX, targetY, txt[i]));
  }
}

function mousePressed() { triggerDrop(); }
function mouseDragged() { triggerDrop(); }

function triggerDrop() {
  for (let p of particles) {
    if (p.state === "IDLE" && dist(mouseX, mouseY, p.x, p.y) < 40) {
      p.state = "FALL";
      p.vx = random(-1, 1); 
    }
  }
}


class Char {
  constructor(tx, ty, c) {
    this.targetX = tx;
    this.targetY = ty;
    this.ch = c;
    
   
    this.x = tx + random(-20, 20);
    this.y = random(-100, -30); 
    
    this.state = "ARRIVE"; 
    this.vx = 0;
    this.vy = 0;
    this.gravity = 0.35; 
    this.easing = 0.07;  
    
    this.ang = 0;
    this.rot = random(-3, 3);
  }
  
  update() {
    if (this.state === "ARRIVE") {
      let dx = this.targetX - this.x;
      let dy = this.targetY - this.y;
      
      this.x += dx * this.easing;
      this.y += dy * this.easing;
      
      if (abs(dx) < 0.5 && abs(dy) < 0.5) {
        this.x = this.targetX;
        this.y = this.targetY;
        this.state = "IDLE";
      }
    } 
    else if (this.state === "FALL") {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.ang += this.rot;
    }
  }
  
  show() {
    push();
    translate(this.x, this.y);
    rotate(radians(this.ang));
    
    if (this.state === "STACKED") fill(255, 120); 
    else if (this.state === "ARRIVE") fill(255, 180); 
    else fill(255, 230); 
    textSize(20);
    text(this.ch, 0, 0);
    pop();
  }
}