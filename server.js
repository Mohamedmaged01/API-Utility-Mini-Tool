import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import fetch from "node-fetch";
import { fileURLToPath } from "url";

// Polyfill __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "build")));
}

// Serve audio files
app.use("/audio", express.static(path.join(__dirname, "audio")));

// Create audio directory if it doesn't exist
const audioDir = path.join(__dirname, "audio");
if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}



app.post("/api/text-to-speech", async (req, res) => {
  try {
    const { text, voice_id = "pNInz6obpgDQGcFmaJgB" } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voice_id}`,
      {
        method: "POST",
        headers: {
          Accept: "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.message || "Failed to generate speech");
    }

    const audioBuffer = await response.arrayBuffer();
    const filename = `tts_${Date.now()}.mp3`;

    fs.writeFileSync(path.join(audioDir, filename), Buffer.from(audioBuffer));

    res.json({
      success: true,
      audioUrl: `/audio/${filename}`,
      message: "Audio generated successfully",
    });
  } catch (error) {
    console.error("ElevenLabs API Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to generate speech",
    });
  }
});

app.get("/api/voices", async (req, res) => {
  try {
    const response = await fetch("https://api.elevenlabs.io/v1/voices", {
      headers: {
        "xi-api-key": process.env.ELEVENLABS_API_KEY,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail?.message || "Failed to fetch voices");
    }

    res.json({
      success: true,
      voices: data.voices.map((voice) => ({
        voice_id: voice.voice_id,
        name: voice.name,
        category: voice.category,
      })),
    });
  } catch (error) {
    console.error("ElevenLabs Voices Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch voices",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// Serve React app in production
if (process.env.NODE_ENV === "production") {
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "build/index.html"));
  });
}

// Cleanup old audio files (optional - runs every hour)
const cleanupOldFiles = () => {
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  const now = Date.now();

  fs.readdir(audioDir, (err, files) => {
    if (err) return;

    files.forEach((file) => {
      const filePath = path.join(audioDir, file);
      fs.stat(filePath, (err, stats) => {
        if (err) return;

        if (now - stats.mtime.getTime() > maxAge) {
          fs.unlink(filePath, (err) => {
            if (!err) console.log(`Cleaned up old file: ${file}`);
          });
        }
      });
    });
  });
};

// Run cleanup every hour
setInterval(cleanupOldFiles, 60 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
