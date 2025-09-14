const count = 10;
let character = "*";
const rows = [];
let inverted = false;
let currentRow = 0;
let animationSpeed = 300; // milliseconds between rows
let pyramidElement;
let animationPaused = false;
let characterOptions = ["*", "#", "◆", "■", "●", "▲"];
let currentCharIndex = 0;

function createRow(rowNum, rowCount) {
   return " ".repeat(rowCount - rowNum) + 
   character.repeat(2 * rowNum - 1) + 
   " ".repeat(rowCount - rowNum); 
}

function generateRows() {
  rows.length = 0; // Clear existing rows
  for (let i = 1; i <= count; i++) {
    if(inverted) {
      rows.unshift(createRow(i, count));
    } else {
      rows.push(createRow(i, count));
    }
  }
}

function animatePyramid() {
  if (currentRow < rows.length && !animationPaused) {
    // Create a new row element with fade-in effect
    const rowElement = document.createElement('div');
    rowElement.textContent = rows[currentRow];
    rowElement.style.opacity = '0';
    rowElement.style.transform = 'translateY(10px)';
    rowElement.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    pyramidElement.appendChild(rowElement);
    
    // Trigger reflow to ensure transition works
    void rowElement.offsetWidth;
    
    // Apply fade-in effect
    rowElement.style.opacity = '1';
    rowElement.style.transform = 'translateY(0)';
    
    currentRow++;
    setTimeout(animatePyramid, animationSpeed);
  } else if (currentRow >= rows.length && !animationPaused) {
    // Update control buttons in the existing controls div instead of creating new ones
    updateControlButtons();
  }
}

function updateControlButtons() {
  // Get the controls div
  const controlsDiv = document.querySelector('.controls');
  
  // Remove any existing buttons first
  const existingButtons = controlsDiv.querySelectorAll('button');
  existingButtons.forEach(button => button.remove());
  
  // Add reset button
  const resetButton = document.createElement('button');
  resetButton.textContent = '🔄 Reset Animation';
  resetButton.onclick = resetAnimation;
  controlsDiv.appendChild(resetButton);
  
  // Add pause/play button
  const pauseButton = document.createElement('button');
  pauseButton.textContent = animationPaused ? '▶️ Play' : '⏸️ Pause';
  pauseButton.onclick = togglePause;
  controlsDiv.appendChild(pauseButton);
  
  // Add invert button
  const invertButton = document.createElement('button');
  invertButton.textContent = inverted ? '🔼 Normal Pyramid' : '🔽 Inverted Pyramid';
  invertButton.onclick = toggleInversion;
  controlsDiv.appendChild(invertButton);
  
  // Add character change button
  const charButton = document.createElement('button');
  charButton.textContent = '✨ Change Character';
  charButton.onclick = changeCharacter;
  controlsDiv.appendChild(charButton);
}

function resetAnimation() {
  pyramidElement.innerHTML = '';
  currentRow = 0;
  animationPaused = false;
  animatePyramid();
}

function toggleInversion() {
  inverted = !inverted;
  generateRows();
  resetAnimation();
}

function togglePause() {
  animationPaused = !animationPaused;
  
  // Update the pause button text
  const pauseButton = document.querySelector('.controls button:nth-child(2)');
  if (pauseButton) {
    pauseButton.textContent = animationPaused ? '▶️ Play' : '⏸️ Pause';
  }
  
  // Continue animation if unpaused and not finished
  if (!animationPaused && currentRow < rows.length) {
    animatePyramid();
  }
}

function changeCharacter() {
  // Cycle through character options
  currentCharIndex = (currentCharIndex + 1) % characterOptions.length;
  character = characterOptions[currentCharIndex];
  
  // Regenerate rows with new character and reset animation
  generateRows();
  resetAnimation();
}

window.onload = function() {
  pyramidElement = document.getElementById('pyramid');
  generateRows();
  animatePyramid();
};