const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");
const random = require("canvas-sketch-util/random");
const eases = require("eases");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};
let audio;
let audioContext, audioData, sourceNode, analyserNode;
let manager;
let minDb, maxDB;

const sketch = () => {
  const bins = [];
  const numCircles = 5;
  const numSlices = 9;
  const slice = (Math.PI * 2) / numSlices;
  const radius = 200;
  const lineWidths = [];

  let lineWidth, bin, mapped;

  for (let i = 0; i < numCircles * numSlices; i++) {
    bin = random.rangeFloor(4, 64);
    if (random.value() > 0.5) bin = null;

    bins.push(bin);
  }

  for (let i = 0; i < numCircles; i++) {
    const t = i / (numCircles - 1);
    lineWidth = eases.quadIn(t) * 200;
    lineWidths.push(lineWidth);
  }

  return ({ context, width, height }) => {
    // White background instead of cream
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, width, height);

    if (!audioContext) return;
    analyserNode.getFloatFrequencyData(audioData);

    context.save();
    context.translate(width * 0.5, height * 0.5);

    let cradius = radius;

    for (let i = 0; i < numCircles; i++) {
      context.save();

      for (let j = 0; j < numSlices; j++) {
        context.rotate(slice);
        context.lineWidth = lineWidths[i];

        bin = bins[i * numSlices + j];
        if (bin === null) continue;

        mapped = math.mapRange(audioData[bin], minDb, maxDB, 0, 1, true);

        // Use the correct lineWidth for this circle
        lineWidth = lineWidths[i] * mapped;
        if (lineWidth < 1) continue;
        context.lineWidth = lineWidth;

        // Apply Tekfolio gradient colors based on circle position
        const gradient = context.createLinearGradient(0, -cradius, 0, cradius);

        // Use Tekfolio colors - deeper purple for outer circles, transitioning to royal blue
        const t = i / (numCircles - 1);
        const startColor = `hsl(${270 - t * 20}, ${70 + t * 20}%, ${
          40 + t * 10
        }%)`;
        const endColor = `hsl(${260 - t * 15}, ${75 + t * 15}%, ${
          35 + t * 15
        }%)`;

        // Alternative: Use the exact hex colors from your gradient
        if (i % 2 === 0) {
          // First gradient variant
          gradient.addColorStop(0, "#6B2FB5"); // Deep purple
          gradient.addColorStop(1, "#3D28A6"); // Royal blue
        } else {
          // Second gradient variant
          gradient.addColorStop(0, "#7B3AC5"); // Lighter purple
          gradient.addColorStop(1, "#4527A0"); // Deeper blue
        }

        context.strokeStyle = gradient;

        context.beginPath();
        context.arc(0, 0, cradius + context.lineWidth * 0.5, 0, slice);
        context.stroke();
      }

      // Accumulate radius with the BASE lineWidth, not the mapped one
      cradius += lineWidths[i];
      context.restore();
    }

    context.restore();
  };
};

const addListeners = () => {
  window.addEventListener("mouseup", () => {
    if (!audioContext) createAudio();
    if (audio.paused) {
      audio.play();
      manager.play();
    } else {
      audio.pause();
      manager.pause();
    }
  });
};

const createAudio = () => {
  audio = document.createElement("audio");
  audio.src = "audio/Faceless-Ft-Serotonin-Venus.mp3";
  audioContext = new AudioContext();
  sourceNode = audioContext.createMediaElementSource(audio);
  sourceNode.connect(audioContext.destination);
  analyserNode = audioContext.createAnalyser();
  analyserNode.fftSize = 512;
  analyserNode.smoothingTimeConstant = 0.9;
  sourceNode.connect(analyserNode);

  minDb = analyserNode.minDecibels;
  maxDB = analyserNode.maxDecibels;

  audioData = new Float32Array(analyserNode.frequencyBinCount);
};

const getAverage = (data) => {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
  }
  return sum / data.length;
};

const start = async () => {
  addListeners();
  manager = await canvasSketch(sketch, settings);
  manager.pause();
};

start();
