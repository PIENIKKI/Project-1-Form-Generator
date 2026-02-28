/* 
Project #1-Form Generator
Nikki Piellusch
January 3,2026
The soccer ball will move based on mouse movement
*/
function setup() {
  createCanvas(600, 600);
  soccerBall(mouseX, mouseY);
}

function draw() {
  background(30, 94, 18); //green
  rectMode(CORNER);
  fill(107, 250, 250); // blue sky
  rect(0, 0, width, 130); //sky
  fill(255);
  rect(140, 70, 300, 100);
  soccerBall(mouseX, mouseY);
}

function soccerBall(x, y) {
  if (mouseX < 240) {
    fill(255, 166, 206);
  }

  if (mouseX >= 240 && mouseX <= 400) {
    fill(0, 255, 0);
  }

  if (mouseX > 400) {
    fill(255);
  }
  let variableSize = map(mouseX, 0, width, 50, 300);// circle
  circle(x, y, variableSize); // soccer ball
  //Add black spots
  rectMode(CENTER);
  fill(0);
  let a= map (mouseX,0,width,0.25,1);// scale factor for our spots
  rect(x + 50*a, y, 60*a, 40*a, 60); // black spot to the right in the middle
  rect(x - 50*a, y, 60*a, 40*a, 60); // black spot on the left in the middle lower than the sport above

  rect(x, y + 60*a, 60*a, 40*a, 60); // black spot on the bottom
  rect(x, y - 60*a, 60*a, 40*a, 60); // black spot on the top
  rect(x, y, 30*a, 30*a, 60);
  
    }
