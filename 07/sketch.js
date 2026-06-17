let img;
let img2;

let circles = [];

function preload(){
  img = loadImage('가을2.png');     
  img2 = loadImage('겨울2.png'); 
}

function setup() {
  createCanvas(800, 1000);

  img.resize(width, height);
  img2.resize(width, height);
}

function draw() {
  background(0);
  image(img, 0, 0);

  let size = 180;


  circles.push({
    x: mouseX,
    y: mouseY,
    size: size,
    alpha: 255
  });


  if (circles.length > 50) {
    circles.shift();
  }


  for (let c of circles) {

    let sx = constrain(c.x - c.size/2, 0, width - c.size);
    let sy = constrain(c.y - c.size/2, 0, height - c.size);

    let piece = img2.get(sx, sy, c.size, c.size);


    let maskImg = createImage(c.size, c.size);
    maskImg.loadPixels();

    for (let x = 0; x < c.size; x++) {
      for (let y = 0; y < c.size; y++) {
        let d = dist(x, y, c.size/2, c.size/2);
        let alpha = map(d, 0, c.size/2, 255, 0);
        alpha = constrain(alpha, 0, 255);

        let index = (x + y * c.size) * 4;
        maskImg.pixels[index] = 255;
        maskImg.pixels[index+1] = 255;
        maskImg.pixels[index+2] = 255;
        maskImg.pixels[index+3] = alpha;
      }
    }

    maskImg.updatePixels();
    piece.mask(maskImg);

  
    tint(255, c.alpha);
    image(piece, sx, sy);

    c.alpha -= 10;
  }

  noTint();
}