import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("scrolls to the top when navigating to another page", async () => {
  // jsdom does not implement matchMedia (used by Cursor) or element scrolling
  window.matchMedia = () =>
    ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    } as unknown as MediaQueryList);
  const scrollTo = jest.fn();
  Element.prototype.scrollTo = scrollTo;

  render(<App />);
  scrollTo.mockClear();

  userEvent.click(screen.getByRole("link", { name: "About" }));

  await waitFor(() => expect(window.location.pathname).toBe("/about"));
  await waitFor(() => expect(scrollTo).toHaveBeenCalledWith(0, 0));
});
