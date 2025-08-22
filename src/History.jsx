import React from "react";
import { Clock } from "lucide-react";

export function History({ history, setText, setAudioUrl, downloadAudio }) {
  if (!history.length) return null;
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-8">
      <h3 className="text-md font-semibold text-gray-800 mb-2 flex items-center gap-2">
        <Clock className="w-4 h-4" /> Recent Messages
      </h3>
      <ul className="space-y-2">
        {history.map((item, idx) => (
          <li
            key={idx}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b pb-2 last:border-b-0"
          >
            <span className="text-xs text-gray-600 flex-1">
              {item.text.slice(0, 60)}
              {item.text.length > 60 ? "..." : ""}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setText(item.text);
                  setAudioUrl(item.audioUrl);
                }}
                className="text-blue-600 text-xs underline"
              >
                Reuse
              </button>
              <button
                onClick={() => downloadAudio(item.audioUrl)}
                className="text-gray-600 text-xs underline"
              >
                Download
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
