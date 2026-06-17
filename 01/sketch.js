const canvas01 = document.querySelector("#canvas-01");
const canvas02 = document.querySelector("#canvas-02");

function setFill(ctx, color) {
  ctx.fillStyle = color;
}

function setStroke(ctx, color, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
}

function ellipseCorner(ctx, x, y, width, height = width) {
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y + height / 2, Math.abs(width / 2), Math.abs(height / 2), 0, 0, Math.PI * 2);
  ctx.fill();
}

function ellipseCenter(ctx, x, y, width, height = width) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.abs(width / 2), Math.abs(height / 2), 0, 0, Math.PI * 2);
  ctx.fill();
}

function polygon(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.closePath();
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawWork01() {
  const ctx = canvas01.getContext("2d");
  ctx.clearRect(0, 0, canvas01.width, canvas01.height);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas01.width, canvas01.height);
  ctx.lineCap = "square";

  [
    ["#e8e8e8", 0, 0, 113, 264],
    ["#fafafa", 114, 0, 364, 264],
    ["#c8c8c8", 507, 0, 105, 264],
    ["#dcdcdc", 478, 0, 29, 264],
    ["#aaaaaa", 612, 0, 181, 264],
    ["#f3f3f3", 153, 264, 143, 264],
    ["#d2d2d2", 296, 264, 53, 264],
    ["#b7b7b7", 348, 264, 22, 264],
    ["#d2d2d2", 370, 264, 53, 264],
    ["#e6e6e6", 423, 264, 143, 264],
    ["#fafafa", 566, 264, 359, 264],
    ["#fafafa", -19, 528, 113, 264],
    ["#dcdcdc", 94, 528, 36, 264],
    ["#c6c6c6", 130, 528, 26, 264],
    ["#b9b9b9", 156, 528, 13, 264],
    ["#acacac", 169, 528, 26, 264],
    ["#a2a2a2", 195, 528, 36, 264],
    ["#959595", 227, 528, 74, 264],
    ["#656565", 301, 528, 492, 264],
  ].forEach(([color, x, y, width, height]) => {
    setFill(ctx, color);
    ellipseCorner(ctx, x, y, width, height);
  });

  setFill(ctx, "#b7b7b7");
  ellipseCorner(ctx, 0, 792, 122, 122);
  ctx.fillRect(63, 792, 730, 122);

  setFill(ctx, "#4e4e4e");
  ellipseCorner(ctx, 301, 914, 122, 122);
  ctx.fillRect(-369, 914, 730, 122);

  setFill(ctx, "#212121");
  ellipseCorner(ctx, 63, 1036, 188, 188);
  ctx.fillRect(159, 1036, 730, 188);

  setStroke(ctx, "#fafafa", 1);
  line(ctx, 0, 264, 1224, 264);
  line(ctx, 113, 0, 113, 1224);
  line(ctx, 0, 393, 1224, 393);
  line(ctx, 568, 264, 568, 1224);
  line(ctx, 113, 1036, 1224, 1036);
}

function drawGradientEllipse(ctx, gradient, x, y, size) {
  ctx.fillStyle = gradient;
  ellipseCorner(ctx, x, y, size, size);
}

function drawWork02() {
  const ctx = canvas02.getContext("2d");
  ctx.clearRect(0, 0, canvas02.width, canvas02.height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas02.width, canvas02.height);

  setFill(ctx, "#000");
  polygon(ctx, [
    [600, 600],
    [600, 1200],
    [1200, 1200],
    [1200, 600],
  ]);

  setFill(ctx, "#d9d9d9");
  ellipseCenter(ctx, 714 + 911 / 2, 659 + 791 / 2, 911, 791);
  polygon(ctx, [
    [480, 1055],
    [892, 741],
    [892, 1368],
  ]);

  setFill(ctx, "#ff000022");
  ellipseCenter(ctx, 846 + 221 / 2, 856 + 221 / 2, 221);
  ellipseCenter(ctx, 847 + 388 / 2, 790 + 388 / 2, 388);
  ellipseCenter(ctx, 836 + 521 / 2, 749 + 521 / 2, 521);
  ellipseCenter(ctx, 816 + 704 / 2, 703 + 704 / 2, 704);

  setFill(ctx, "#d9d9d9");
  ellipseCenter(ctx, 3 + 832 / 2, 208 + 722 / 2, 832, 722);
  polygon(ctx, [
    [548, 241],
    [1050, 572],
    [673, 853],
  ]);

  setFill(ctx, "#ff000022");
  ellipseCenter(ctx, 96 + 643 / 2, 251 + 643 / 2, 643);

  setFill(ctx, "#006570");
  ellipseCenter(ctx, 900, 600 + 311, 358, 311);
  polygon(ctx, [
    [628, 912],
    [790, 788],
    [790, 1033],
  ]);
  polygon(ctx, [
    [1010, 788],
    [1172, 912],
    [1010, 1033],
  ]);

  setFill(ctx, "#fff");
  ellipseCenter(ctx, 900, 785 + 277 / 2, 277);
  setFill(ctx, "#ff000055");
  ellipseCenter(ctx, 900, 785 + 277 / 2, 277);
  ellipseCenter(ctx, 900, 855 + 205 / 2, 205);
  ellipseCenter(ctx, 900, 900 + 152 / 2, 152);
  ellipseCenter(ctx, 900, 960 + 89 / 2, 89);

  setFill(ctx, "#e8ff1c");
  polygon(ctx, [
    [0, 0],
    [600, 0],
    [600, 600],
    [0, 600],
  ]);

  setFill(ctx, "#e40067");
  polygon(ctx, [
    [0, 0],
    [180, 0],
    [491, 470],
    [100, 80],
    [361, 560],
    [0, 463],
  ]);

  setFill(ctx, "#00c47c");
  polygon(ctx, [
    [510, 0],
    [292, 171],
    [599, 274],
    [385, 310],
    [599, 330],
    [431, 380],
    [599, 529],
    [350, 540],
    [599, 573],
    [0, 594],
    [0, 600],
    [600, 600],
    [600, 0],
  ]);

  setFill(ctx, "#060101");
  polygon(ctx, [
    [600, 0],
    [1200, 0],
    [1200, 600],
    [600, 600],
  ]);

  const gradient1 = ctx.createLinearGradient(674, 345, 674, 215);
  gradient1.addColorStop(0, "#000a42");
  gradient1.addColorStop(1, "#0019a833");
  [274, 234, 194, 154].forEach((y) => drawGradientEllipse(ctx, gradient1, 608, y, 131));

  const gradient2 = ctx.createLinearGradient(674, 345, 674, 215);
  gradient2.addColorStop(0, "#000a42");
  gradient2.addColorStop(1, "#0019a833");
  [374, 297, 137, -11].forEach((y) => drawGradientEllipse(ctx, gradient2, 742, y, 207));

  const gradient3 = ctx.createLinearGradient(674, 345, 674, 215);
  gradient3.addColorStop(0, "#000a42");
  gradient3.addColorStop(1, "#0019a833");
  [230, 220, 210, 180, 160, 120, 80, 40, 10].forEach((y) => drawGradientEllipse(ctx, gradient3, 950, y, 100));

  const gradient4 = ctx.createLinearGradient(674, 345, 674, 215);
  gradient4.addColorStop(0, "#000a42");
  gradient4.addColorStop(1, "#0019a833");
  [432, 422, 390, 360, 330, -81, 179].forEach((y) => drawGradientEllipse(ctx, gradient4, 1052, y, 141));

  setFill(ctx, "#ff0004");
  polygon(ctx, [
    [0, 600],
    [600, 600],
    [600, 1200],
    [0, 1200],
  ]);

  setFill(ctx, "#380051");
  polygon(ctx, [
    [0, 600],
    [0, 691],
    [600, 691],
    [600, 600],
  ]);
  polygon(ctx, [
    [0, 1034],
    [0, 1200],
    [600, 1200],
    [600, 1034],
  ]);
  polygon(ctx, [
    [48, 826],
    [34, 931],
    [48, 941],
  ]);
  polygon(ctx, [
    [100, 785],
    [76, 977],
    [91, 1009],
    [106, 1016],
  ]);
  polygon(ctx, [
    [130, 821],
    [129, 975],
    [138, 943],
  ]);
  polygon(ctx, [
    [186, 816],
    [186, 923],
    [231, 949],
    [519, 743],
    [558, 810],
    [583, 751],
    [538, 719],
    [202, 916],
    [193, 910],
  ]);

  setFill(ctx, "#1a0026");
  polygon(ctx, [
    [240, 710],
    [197, 769],
    [153, 814],
  ]);
}

drawWork01();
drawWork02();
