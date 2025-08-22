import React from "react";
import { Mic, Download, Play, Pause } from "lucide-react";

export function AudioControls({
  isGeneratingAudio,
  generateAudio,
  audioUrl,
  isPlaying,
  playAudio,
  pauseAudio,
  downloadAudio,
  text,
}) {
  return (
    <div className="flex gap-3 flex-wrap mt-4">
      <button
        onClick={generateAudio}
        disabled={isGeneratingAudio || !text.trim()}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
      >
        {isGeneratingAudio ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Mic className="w-4 h-4" />
            <span>Generate Audio</span>
          </>
        )}
      </button>
      {audioUrl && (
        <>
          <button
            onClick={isPlaying ? pauseAudio : playAudio}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => downloadAudio()}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </>
      )}
    </div>
  );
}
