import React from "react";

export function VoiceSettings({ voiceSettings, setVoiceSettings }) {
  return (
    <div className="mb-4 flex gap-4">
      <div>
        <label className="block text-xs text-gray-600 mb-1">Stability</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={voiceSettings.stability}
          onChange={(e) =>
            setVoiceSettings((v) => ({
              ...v,
              stability: parseFloat(e.target.value),
            }))
          }
          className="w-32"
        />
        <span className="ml-2 text-xs">{voiceSettings.stability}</span>
      </div>
      <div>
        <label className="block text-xs text-gray-600 mb-1">
          Similarity Boost
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={voiceSettings.similarity_boost}
          onChange={(e) =>
            setVoiceSettings((v) => ({
              ...v,
              similarity_boost: parseFloat(e.target.value),
            }))
          }
          className="w-32"
        />
        <span className="ml-2 text-xs">{voiceSettings.similarity_boost}</span>
      </div>
    </div>
  );
}
