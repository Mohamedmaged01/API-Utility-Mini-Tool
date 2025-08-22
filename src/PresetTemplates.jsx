import React from "react";

const PRESET_TEMPLATES = [
  {
    label: "Follow-up",
    text: "Hello, I wanted to follow up regarding our previous conversation. Please let me know if you have any updates or questions. Thank you!",
  },
  {
    label: "Thank You",
    text: "Thank you for your feedback and for choosing my services. I look forward to working with you again soon!",
  },
  {
    label: "Deadline Extension",
    text: "I wanted to inform you that I need a little more time to complete the project. I appreciate your understanding and will keep you updated on my progress.",
  },
  {
    label: "Project Proposal",
    text: "I am pleased to submit my proposal for your project. Please review the details and let me know if you have any questions or suggestions.",
  },
];

export function PresetTemplates({ setText }) {
  return (
    <div className="mb-6">
      <p className="text-sm font-medium text-gray-700 mb-2">Quick Templates:</p>
      <div className="flex flex-wrap gap-2">
        {PRESET_TEMPLATES.map((tpl) => (
          <button
            key={tpl.label}
            onClick={() => setText(tpl.text)}
            className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
          >
            {tpl.label}
          </button>
        ))}
      </div>
    </div>
  );
}
