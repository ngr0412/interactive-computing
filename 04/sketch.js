let bCols=['#00ff48','#004f29','#20ac62'];

let w = 200;
let cols, rows;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  rectMode(CENTER);
  noLoop();

  cols= ceil(width / w) + 1;
  rows= ceil(height / w) + 1;

  drawp();

}

function mousePressed(){
  drawp();
}

function drawp(){
  for(let c= 0; c< cols; c++){
     for(let r= 0; r< rows; r++){
       let x = c*w;
       let y = r*w;
       drawReck(x,y,w);
       drawtals(x,y,w);
  }
}
}


function drawReck(x, y, w) {
	push();
	translate(x-50, y-50);
	fill(random(bCols));
	rect(0, 0, w);
	pop();
}

function drawtals(x,y,w) {

for (let theta = 0; theta < 2 * PI; theta += PI / 2) {
  push();
  translate(x,y);
  rotate(theta);
  fill(random(bCols));
  
  beginShape();
  vertex(0, 0);
  bezierVertex(20, 80, 80, 80, 100, 0);

  vertex(100, 50);
  bezierVertex(50, 50, 80, 100, 0, 70);
  endShape(CLOSE);

  beginShape();
  vertex(0, 100);
  bezierVertex(20, 50, 80, 50, 100, 100);
  endShape(CLOSE);
  pop();
}
}

function draw() {

}

function windowResized() {
	resizeCanvas(windowWidth, windowHeight);

	cols = ceil(width / w) + 1;
	rows = ceil(height / w) + 1;

	drawp();

}