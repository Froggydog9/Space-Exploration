let cameraDistance = 10;
const planetName = "Earth";
const rotationSpeed = 0.01;
let earthRotation = 0;
let isHovering = true;
let isDragging = false;
let previousX = 0;
function trackMouse(event) {
  document.addEventListener("mousemove");
  currentX = event.clientX;
  deltaX = currentX - previousX;
  console.log(deltaX);
}

function startDragging() {
  isDragging = true;
  console.log(isDragging);
}
function stopDragging() {
  isDragging = false;
  console.log(isDragging);
}
document.addEventListener("mousedown", startDragging);
document.addEventListener("mouseup", stopDragging);
