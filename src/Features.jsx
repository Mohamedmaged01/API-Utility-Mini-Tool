import React from "react";
import { Mic, Volume2 } from "lucide-react";

export function Features() {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <Volume2 className="w-8 h-8 text-green-500 mx-auto mb-3" />
        <h3 className="font-semibold mb-2">Voice Generation</h3>
        <p className="text-sm text-gray-600">
          Convert your text to a professional voice message using ElevenLabs
        </p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <Mic className="w-8 h-8 text-blue-500 mx-auto mb-3" />
        <h3 className="font-semibold mb-2">Easy Download & Playback</h3>
        <p className="text-sm text-gray-600">
          Play or download your generated audio instantly for client
          communication
        </p>
      </div>
    </div>
  );
}
