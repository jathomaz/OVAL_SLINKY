 
 let y=0;
 let x = 0;

function setup() {
  createCanvas(windowWidth,windowHeight);
  colorMode(HSB);
  background(220,100,100);
}

function draw() {
//translate(screenWidth/2,screenHeight/2);
//background(220,100,100);

  fill(0,100,100); //orange
  ellipse(mouseX, mouseY, windowWidth/50, windowHeight/50);
}
function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  background(220,100,100);
}