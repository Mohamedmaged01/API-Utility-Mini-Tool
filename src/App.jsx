import React, { useState, useEffect } from "react";
import { Header } from "./Header";
import { PresetTemplates } from "./PresetTemplates";
import { VoiceSettings } from "./VoiceSettings";
import { AudioControls } from "./AudioControls";
import { History } from "./History";
import { Features } from "./Features";

const TextToSpeechTool = () => {
  const [text, setText] = useState("");
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState("pNInz6obpgDQGcFmaJgB");
  const [audioElement, setAudioElement] = useState(null);
  const [history, setHistory] = useState([]);
  const [voiceSettings, setVoiceSettings] = useState({
    stability: 0.5,
    similarity_boost: 0.5,
  });
  const API_BASE = "/api";

  useEffect(() => {
    fetchVoices();
  }, []);

  const fetchVoices = async () => {
    try {
      const response = await fetch(`${API_BASE}/voices`);
      const data = await response.json();
      if (data.success) {
        setVoices(data.voices);
      }
    } catch (error) {
      console.error("Failed to fetch voices:", error);
    }
  };

  const generateAudio = async () => {
    if (!text.trim()) return;
    setIsGeneratingAudio(true);
    setAudioUrl("");
    try {
      const response = await fetch(`${API_BASE}/text-to-speech`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text,
          voice_id: selectedVoice,
          ...voiceSettings,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setAudioUrl(`http://localhost:5000${data.audioUrl}`);
        setHistory((prev) => [
          {
            text,
            audioUrl: `http://localhost:5000${data.audioUrl}`,
            date: new Date(),
          },
          ...prev.slice(0, 4),
        ]);
      } else {
        alert("Failed to generate audio: " + data.error);
      }
    } catch (error) {
      console.error("Audio generation error:", error);
      alert("Error occurred while generating audio.");
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const playAudio = () => {
    if (audioUrl) {
      if (audioElement) {
        audioElement.pause();
      }
      const audio = new Audio(audioUrl);
      setAudioElement(audio);
      audio.addEventListener("ended", () => {
        setIsPlaying(false);
      });
      audio.play();
      setIsPlaying(true);
    }
  };

  const pauseAudio = () => {
    if (audioElement) {
      audioElement.pause();
      setIsPlaying(false);
    }
  };

  const downloadAudio = async (url = audioUrl) => {
    if (url) {
      try {
        const response = await fetch(url);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `tts_${Date.now()}.mp3`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } catch (err) {
        alert("Failed to download audio file.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Header />
          <PresetTemplates setText={setText} />
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter text to convert to speech:
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your message here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm min-h-[100px]"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Voice:
              </label>
              <select
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                {voices.map((voice) => (
                  <option key={voice.voice_id} value={voice.voice_id}>
                    {voice.name} ({voice.category})
                  </option>
                ))}
              </select>
            </div>
            <VoiceSettings
              voiceSettings={voiceSettings}
              setVoiceSettings={setVoiceSettings}
            />
            <AudioControls
              isGeneratingAudio={isGeneratingAudio}
              generateAudio={generateAudio}
              audioUrl={audioUrl}
              isPlaying={isPlaying}
              playAudio={playAudio}
              pauseAudio={pauseAudio}
              downloadAudio={downloadAudio}
              text={text}
            />
          </div>
          <History
            history={history}
            setText={setText}
            setAudioUrl={setAudioUrl}
            downloadAudio={downloadAudio}
          />
          <Features />
        </div>
      </div>
    </div>
  );
};

export default TextToSpeechTool;
