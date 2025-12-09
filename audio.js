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
  const numSlices = 13;
  const slice = (Math.PI * 3) / numSlices;
  const radius = 150;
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
    // White background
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

        // Create gradient for each arc segment
        const gradient = context.createLinearGradient(0, -cradius, 0, cradius);
        gradient.addColorStop(0, "#7B3AC5"); // Deeper Tekfolio purple
        gradient.addColorStop(1, "#2D1B80"); // Deeper Tekfolio blue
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
  window.addEventListener("mouseup", async () => {
    if (!audioContext) {
      try {
        await createAudio();
      } catch (error) {
        console.error("Failed to create audio:", error);
        return;
      }
    }

    try {
      if (audio.paused) {
        await audio.play();
        manager.play();
        console.log("Audio playing");
      } else {
        audio.pause();
        manager.pause();
        console.log("Audio paused");
      }
    } catch (error) {
      console.error("Error playing/pausing audio:", error);
      alert("Failed to play audio. Check console for details.");
    }
  });
};

const createAudio = () => {
  return new Promise((resolve, reject) => {
    audio = document.createElement("audio");
    audio.crossOrigin = "anonymous"; // ← CRITICAL: Enable CORS
    audio.src =
      "https://pub-0531f7210e304509adf6fa458910d2c4.r2.dev/faceless-venus.mp3";

    // Success handlers
    audio.addEventListener("loadeddata", () => {
      console.log("✅ Audio loaded successfully");
      console.log("Duration:", audio.duration, "seconds");
      resolve();
    });

    audio.addEventListener("canplay", () => {
      console.log("✅ Audio ready to play");
    });

    // Error handlers
    audio.addEventListener("error", (e) => {
      console.error("❌ Audio loading error:", e);
      console.error("Error code:", audio.error?.code);
      console.error("Error message:", audio.error?.message);

      // Provide user-friendly error messages
      const errorMessages = {
        1: "MEDIA_ERR_ABORTED - Audio loading was aborted",
        2: "MEDIA_ERR_NETWORK - Network error while loading audio",
        3: "MEDIA_ERR_DECODE - Audio file is corrupt or format not supported",
        4: "MEDIA_ERR_SRC_NOT_SUPPORTED - Audio source not found or format not supported",
      };

      const friendlyError =
        errorMessages[audio.error?.code] || "Unknown error loading audio";
      console.error("Friendly error:", friendlyError);

      reject(new Error(friendlyError));
    });

    // Load the audio
    audio.load();

    // Create audio context and nodes
    try {
      audioContext = new AudioContext();
      console.log("AudioContext created, state:", audioContext.state);

      sourceNode = audioContext.createMediaElementSource(audio);
      sourceNode.connect(audioContext.destination);

      analyserNode = audioContext.createAnalyser();
      analyserNode.fftSize = 512;
      analyserNode.smoothingTimeConstant = 0.9;
      sourceNode.connect(analyserNode);

      minDb = analyserNode.minDecibels;
      maxDB = analyserNode.maxDecibels;

      audioData = new Float32Array(analyserNode.frequencyBinCount);

      console.log("Audio nodes configured successfully");
    } catch (error) {
      console.error("Error creating audio context:", error);
      reject(error);
    }
  });
};

const getAverage = (data) => {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
  }
  return sum / data.length;
};

const start = async () => {
  try {
    addListeners();
    manager = await canvasSketch(sketch, settings);
    manager.pause();
    console.log("Canvas sketch initialized. Click to play audio.");
  } catch (error) {
    console.error("Error initializing sketch:", error);
  }
};

start();
