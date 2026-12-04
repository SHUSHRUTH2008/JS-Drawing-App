# Ex07 Smiley Drawing using HTML5 Canvas
## Date:04/12/26
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
~~~
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Creative Drawing Studio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <header class="topbar">
      <div>
        <h1>Creative Drawing Studio</h1>
        <p>Bring your ideas to life</p>
      </div>
      <button id="downloadBtn" class="primary">⬇ Download PNG</button>
    </header>

    <section class="toolbar" aria-label="Drawing tools">
      <div class="tool-group">
        <span class="group-label">TOOLS</span>
        <button class="tool active" id="brushBtn" title="Brush">✏️ Brush</button>
        <button class="tool" id="eraserBtn" title="Eraser">🧽 Eraser</button>
      </div>
      <div class="tool-group">
        <label class="group-label" for="colorPicker">COLOR</label>
        <input type="color" id="colorPicker" value="#2563eb">
      </div>
      <div class="tool-group size-group">
        <label class="group-label" for="sizeSlider">BRUSH SIZE <strong id="sizeValue">5 px</strong></label>
        <input type="range" id="sizeSlider" min="1" max="40" value="5">
      </div>
      <div class="tool-group actions">
        <span class="group-label">ACTIONS</span>
        <button class="tool" id="clearBtn">🗑 Clear</button>
      </div>
    </section>

    <section class="canvas-wrap">
      <div class="canvas-heading">
        <span>YOUR CANVAS</span>
        <span class="hint">Click and drag to draw</span>
      </div>
      <canvas id="drawingCanvas" aria-label="Drawing canvas"></canvas>
    </section>
    <footer>Made with HTML Canvas, CSS &amp; JavaScript</footer>
  </main>
  <script src="script.js"></script>
</body>
</html>

~~~


## OUTPUT
![alt text](<../Screenshot 2026-12-04 220424.png>)
![alt text](<../Screenshot 2026-12-04 220621.png>)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
