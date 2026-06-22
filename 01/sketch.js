const canvas01 = document.querySelector("#canvas-01");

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

drawWork01();
