import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the facial, body, and second treatment pages available", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/tratamentos-faciais").at(-1)?.routeId).toBe("/tratamentos-faciais");
    expect(router.matchRoutes("/tratamentos-corporais").at(-1)?.routeId).toBe(
      "/tratamentos-corporais",
    );
    expect(router.matchRoutes("/harmonizacao-facial").at(-1)?.routeId).toBe("/harmonizacao-facial");
    expect(router.matchRoutes("/dentistica").at(-1)?.routeId).toBe("/dentistica");
  });
});
