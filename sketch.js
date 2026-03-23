/**
 * DATA CARD - Conceptual Sketch Drawing (p5.js)
 * Logic: Lo-fi Pixel Art / Voxel Deconstruction simulation.
 */

let resolution = 20; // Blocky pixel art resolution
let cols, rows;

function setup() {
  let canvas = createCanvas(800, 600);
  canvas.parent('canvas-container');
  cols = width / resolution;
  rows = height / resolution;
}

function draw() {
  background(5);
  
  // 1. Draw Standalone Viewfinder UI
  drawCardFrame();

  // 2. Simulate Local Voxel Deconstruction
  let jitter = mouseIsPressed ? 15 : 2; 
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * resolution;
      let y = j * resolution;
      
      // Simulating a lo-fi voxel "brain"
      let noiseVal = noise(x * 0.01, y * 0.01, frameCount * 0.02);
      let r = map(noiseVal, 0, 1, 0, 100);
      let g = map(i, 0, cols, 50, 255);
      let b = map(j, 0, rows, 100, 200);
      
      // Audio Jitter
      let offX = random(-jitter, jitter);
      let offY = random(-jitter, jitter);
      
      fill(r, g, b, 200);
      stroke(0, 50);
      rect(x + offX, y + offY, resolution - 2, resolution - 2);
    }
  }
}

function drawCardFrame() {
  // Postcard Card UI
  noFill();
  stroke(0, 255, 0, 100);
  strokeWeight(4);
  rect(0, 0, width, height, 10); 
  
  // Technical Overlays
  strokeWeight(1);
  line(width/2, 20, width/2, 50);
  line(width/2, height-50, width/2, height-20);
  
  // Corner accents
  rect(10, 10, 30, 30);
  rect(width-40, height-40, 30, 30);

  // Labels
  fill(0, 255, 0, 200);
  noStroke();
  textSize(12);
  textAlign(LEFT);
  text("SYSTEM: STANDALONE_V1.0", 20, height - 20);
  textAlign(RIGHT);
  text("BUFFER: 128x128_PX", width - 20, 30);
}
