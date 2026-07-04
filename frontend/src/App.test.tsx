import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function jsonResponse(body: unknown, ok = true) {
  return Promise.resolve({
    ok,
    json: () => Promise.resolve(body),
  } as Response);
}

describe("App", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.startsWith("/api/units")) return jsonResponse({ units: ["GA01", "GC01"] });
        if (url.startsWith("/api/orders") && (!init || init.method === undefined)) {
          return jsonResponse({ count: 0, orders: [] });
        }
        if (url.startsWith("/api/orders") && init?.method === "POST") {
          return jsonResponse({ id: "ord_1", unit: "GC01", total: 100000 }, true);
        }
        return jsonResponse({}, false);
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("lets a user pick a unit, choose a size, and submit an order", async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = await screen.findByPlaceholderText(/cari unit/i);
    await user.click(searchInput);
    await user.type(searchInput, "GC01");
    await user.click(await screen.findByRole("button", { name: "GC01" }));

    expect(await screen.findByText("GC01")).toBeInTheDocument();

    await user.click((await screen.findAllByRole("button", { name: "M" }))[0]);

    const submitButton = await screen.findByRole("button", { name: /kirim pesanan/i });
    await user.click(submitButton);

    expect(await screen.findByText("Pesanan terkirim!")).toBeInTheDocument();
  });
});
