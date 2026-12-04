const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const brushBtn = document.getElementById("brushBtn");
const eraserBtn = document.getElementById("eraserBtn");
const colorPicker = document.getElementById("colorPicker");
const sizeSlider = document.getElementById("sizeSlider");
const sizeValue = document.getElementById("sizeValue");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

let drawing = false;
let erasing = false;
let brushSize = Number(sizeSlider.value);
let brushColor = colorPicker.value;
let previousPoint = null;

function setupCanvas() {
  // Scale the canvas drawing buffer to match its displayed size.
  const rect = canvas.getBoundingClientRect();
  const saved = document.createElement("canvas");
  saved.width = canvas.width;
  saved.height = canvas.height;
  if (canvas.width && canvas.height) saved.getContext("2d").drawImage(canvas, 0, 0);

  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (saved.width && saved.height) {
    ctx.drawImage(saved, 0, 0, saved.width, saved.height,
      0, 0, rect.width, rect.height);
  }
}
setupCanvas();
window.addEventListener("resize", setupCanvas);

function getPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function startDrawing(event) {
  drawing = true;
  previousPoint = getPoint(event);
  canvas.setPointerCapture(event.pointerId);
  ctx.beginPath();
  ctx.arc(previousPoint.x, previousPoint.y, brushSize / 2, 0, Math.PI * 2);
  ctx.fillStyle = erasing ? "#ffffff" : brushColor;
  ctx.fill();
}

function draw(event) {
  if (!drawing) return;
  const point = getPoint(event);
  ctx.beginPath();
  ctx.moveTo(previousPoint.x, previousPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.strokeStyle = erasing ? "#ffffff" : brushColor;
  ctx.lineWidth = brushSize;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
  previousPoint = point;
}

function stopDrawing() {
  drawing = false;
  previousPoint = null;
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", stopDrawing);

function selectTool(useEraser) {
  erasing = useEraser;
  brushBtn.classList.toggle("active", !useEraser);
  eraserBtn.classList.toggle("active", useEraser);
  canvas.style.cursor = useEraser ? "cell" : "crosshair";
}
brushBtn.addEventListener("click", () => selectTool(false));
eraserBtn.addEventListener("click", () => selectTool(true));

colorPicker.addEventListener("input", (event) => {
  brushColor = event.target.value;
  selectTool(false);
});

sizeSlider.addEventListener("input", (event) => {
  brushSize = Number(event.target.value);
  sizeValue.textContent = `${brushSize} px`;
});

clearBtn.addEventListener("click", () => {
  if (confirm("Clear the entire drawing?")) {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  }
});

downloadBtn.addEventListener("click", () => {
  // Export a white background so the PNG opens cleanly in image viewers.
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height;
  const exportCtx = exportCanvas.getContext("2d");
  exportCtx.fillStyle = "#ffffff";
  exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  exportCtx.drawImage(canvas, 0, 0);
  const link = document.createElement("a");
  link.download = "my-drawing.png";
  link.href = exportCanvas.toDataURL("image/png");
  link.click();
});
