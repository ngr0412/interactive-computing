let x, y;
let rad1 = 0,
	rad2 = 0;

function setup() {
	createCanvas(windowWidth, windowHeight);
	x = width/2;
	y = height/2;
}

function draw() {
	background('#00ffae');
	noStroke();

	for (let x = 0; x < width+300; x += 200) {
		for (let y = 0; y < height+300; y += 200) {
			push();
			translate(x-50, y-50);
			rotate(rad1);
			fill('#ff006f');
			beginShape();

         vertex(0, 0);
			vertex(25, 0);
			vertex(365, 0);
			vertex(311, 249);
			vertex(229, 238);
			vertex(194, 111);
			vertex(0, 77);

			scale(0.5);

      
			endShape();
			pop();

		}
	}
	for (let x = 0; x < width+200; x += 220) {
		for (let y = 0; y < height+200; y += 180) {
			push();
			translate(x-50, y-50);
			rotate(rad2);
			fill('#ffffff');
			beginShape();
			
			vertex(0, 41); 
			vertex(134, 136); 
			vertex(0, 243); 
			bezierVertex(167, 366, 249, 372, 379, 307);

			
			vertex(245, 212);
			vertex(379, 104);
			bezierVertex(211, -17, 130, -24, 0, 41);
			
			scale(0.7);

			endShape();
			
			pop();

		}
	}

	rad1 += PI / 200;
	rad2 -= PI / 200;
}