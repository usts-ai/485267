import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre du dashboard", () => {
  render(<App />);
  const titleElements = screen.getAllByText("TradeBot");
  expect(titleElements.length).toBeGreaterThan(0);
});
