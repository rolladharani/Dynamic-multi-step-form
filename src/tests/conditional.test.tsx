import { render, screen } from "@testing-library/react";
import Step2 from "../forms/Step2";
import { BrowserRouter } from "react-router-dom";

test("shows company fields when employed", () => {
  render(
    <BrowserRouter>
      <Step2 />
    </BrowserRouter>
  );

  expect(screen.getByText(/Are you employed/i)).toBeInTheDocument();
});
