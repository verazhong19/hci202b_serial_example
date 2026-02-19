const serial = new p5.WebSerial();
let portButton;

let inData = 0;        // raw reading
let smoothData = 0;    // smoothed reading

function setup() {
  createCanvas(400, 300);

  if (!navigator.serial) {
    alert("WebSerial is not supported in this browser. Try Chrome or MS Edge.");
  }

  serial.getPorts();
  serial.on("noport", makePortButton);
  serial.on("portavailable", openPort);
  serial.on("requesterror", portError);
  serial.on("data", serialEvent);
  serial.on("close", makePortButton);

  navigator.serial.addEventListener("connect", portConnect);
  navigator.serial.addEventListener("disconnect", portDisconnect);
}

function draw() {
  background(0);
  fill(255);

  // Smooth to reduce jitter
  smoothData = lerp(smoothData, inData, 0.2);

  // Map cm range to a drawable size (tune these numbers)
  let size = map(smoothData, 5, 60, 20, 250);
  size = constrain(size, 20, 250);

  text("distance (cm): " + nf(smoothData, 1, 2), 30, 50);
  ellipse(width / 2, height / 2 + 40, size);
}

function makePortButton() {
  portButton = createButton("choose port");
  portButton.position(10, 10);
  portButton.mousePressed(choosePort);
}

function choosePort() {
  serial.requestPort();
}

function openPort() {
  serial.open({ baudRate: 9600 }).then(() => {
    console.log("port open");
  });

  if (portButton) portButton.hide();
}

function portError(err) {
  alert("Serial port error: " + err);
}

function serialEvent() {
  // read a line (until newline)
  let str = serial.readLine();

  if (!str) return;
  str = str.trim();
  if (str.length === 0) return;

  let val = Number(str);
  if (!Number.isNaN(val) && val >= 0) {
    inData = val;
  }
}

function portConnect() {
  console.log("port connected");
  serial.getPorts();
}

function portDisconnect() {
  serial.close();
  console.log("port disconnected");
}

function closePort() {
  serial.close();
}
