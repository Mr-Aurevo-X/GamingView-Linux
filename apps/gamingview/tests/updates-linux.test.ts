// Copyright (C) 2026 Mr-Aurevo-X
// SPDX-License-Identifier: GPL-3.0-or-later

import assert from "node:assert/strict";
import test from "node:test";

// The repository is chosen when updates.ts loads: the Linux user agent must be set before the import.
Object.defineProperty(globalThis, "navigator", {
  configurable: true,
  value: { userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/605.1.15 (KHTML, like Gecko)" },
});
const { decideUpdate, defaultUpdateEvery, releasePageUrl, RELEASES_PAGE } = await import("../src/lib/updates");

const REPO = "https://github.com/Mr-Aurevo-X/GamingView-Linux";
const bundle = (owner: string, host = "https://github.com", repo = "GamingView-Linux") =>
  `${host}/${owner}/${repo}/releases/download/v9.1.0/org.mraurevox.GamingView-9.1.0.flatpak`;

test("Linux reads its own repository, opt-in", () => {
  assert.equal(RELEASES_PAGE, `${REPO}/releases/latest`);
  assert.equal(defaultUpdateEvery(), "off");
});

test("a release under either owner is announced with its own page", () => {
  // The page keeps the old address, which GitHub redirects after the move.
  for (const owner of ["Mr-Aurevo-X", "MrAurevo", "mraurevo", "MR-AUREVO-X"]) {
    assert.equal(releasePageUrl(bundle(owner)), `${REPO}/releases/tag/v9.1.0`, owner);
    const body = JSON.stringify({ version: "9.1.0", platforms: { "linux-x86_64": { url: bundle(owner) } } });
    const update = decideUpdate("1.0.0", { status: 200, body });
    assert.equal(update.phase === "available" && update.page, `${REPO}/releases/tag/v9.1.0`, owner);
  }
});

test("look-alike owners, hosts and repositories fall back to the releases page", () => {
  const refused = [
    ...["mr-aurevo", "mraurevox", "mraurevo-x", "evil/MrAurevo", "someone"].map((owner) => bundle(owner)),
    ...["http://github.com", "https://github.com.evil.example", "https://github.com@evil.example", "https://github.com:8443"].map((host) =>
      bundle("MrAurevo", host),
    ),
    ...["GamingView-Releases", "GamingView", "GamingView-Linux-evil"].map((repo) => bundle("MrAurevo", undefined, repo)),
  ];
  for (const url of refused) assert.equal(releasePageUrl(url), RELEASES_PAGE, url);
});
