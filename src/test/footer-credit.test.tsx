import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FooterCredit } from "@/components/footer-credit";
import { routeTree } from "@/routeTree.gen";
import { trustPages } from "@/lib/trust-pages";

afterEach(cleanup);

/**
 * The footer credit is the shared bottom-of-page block. Render it through a
 * throwaway route so its <Link to="/privacy"> resolves against the real router,
 * without running any real page loader.
 */
function renderFooterCredit() {
  const root = createRootRoute();
  const footerRoute = createRoute({
    getParentRoute: () => root,
    path: "/footer-under-test",
    component: FooterCredit,
    staticData: { sitemap: false },
  });
  const tree = routeTree.addChildren([footerRoute]);
  const router = createRouter({
    routeTree: tree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/footer-under-test"] }),
  });
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  ).unmount;
}

describe("Footer credit block", () => {
  it("shows a visible Confidențialitate link to /privacy on every page that renders it", async () => {
    const unmount = renderFooterCredit();
    const link = await screen.findByRole("link", { name: "Confidențialitate" });
    expect(link.getAttribute("href")).toBe("/privacy");
    unmount();
  });

  it("keeps the web-designer credit next to the privacy link", async () => {
    const unmount = renderFooterCredit();
    const credit = await screen.findByRole("link", { name: "webdesign.vale" });
    expect(credit.getAttribute("href")).toBe("https://webdesignvale.com/");
    expect(credit.getAttribute("target")).toBe("_blank");
    expect(credit.getAttribute("rel")).toContain("noopener");
    unmount();
  });
});

describe("Privacy page content", () => {
  const text = trustPages.privacy.paragraphs.join(" ");

  it("describes the technical hosting cookie with its real name and lifetime", () => {
    expect(text).toContain("__dpl");
    expect(text).toContain("7 zile");
  });

  it("states the admin login is kept in browser local storage", () => {
    expect(text).toContain("stocare local");
  });

  it("states Lovable visitor analytics uses no cookies and identifies no one", () => {
    expect(text).toContain("nu folosește cookie-uri");
    expect(text).toContain("nu păstrează adresa IP");
  });

  it("tells visitors they can delete or block cookies from browser settings", () => {
    expect(text).toContain("șterse sau blocate din setările browserului");
  });
});
