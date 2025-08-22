import { render, screen, fireEvent } from "@testing-library/react";
import { PresetTemplates } from "./PresetTemplates";
import React from "react";

describe("PresetTemplates", () => {
  it("renders all preset template buttons and calls setText on click", () => {
    const setText = jest.fn();
    render(<PresetTemplates setText={setText} />);
    expect(screen.getByText("Follow-up")).toBeInTheDocument();
    expect(screen.getByText("Thank You")).toBeInTheDocument();
    expect(screen.getByText("Deadline Extension")).toBeInTheDocument();
    expect(screen.getByText("Project Proposal")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Thank You"));
    expect(setText).toHaveBeenCalledWith(
      "Thank you for your feedback and for choosing my services. I look forward to working with you again soon!"
    );
  });
});
