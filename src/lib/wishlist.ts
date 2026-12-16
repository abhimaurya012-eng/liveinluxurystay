"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "lil_wishlist_v1";
const EVENT_NAME = "lil-wishlist-change";

function readSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

function writeSlugs(slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage quota errors
  }
}

export function useWishlist() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    setSlugs(readSlugs());
    const sync = () => setSlugs(readSlugs());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isSaved = useCallback(
    (slug: string) => slugs.includes(slug),
    [slugs]
  );

  const toggle = useCallback((slug: string) => {
    const current = readSlugs();
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [slug, ...current];
    writeSlugs(next);
    setSlugs(next);
  }, []);

  const remove = useCallback((slug: string) => {
    const next = readSlugs().filter((s) => s !== slug);
    writeSlugs(next);
    setSlugs(next);
  }, []);

  const clear = useCallback(() => {
    writeSlugs([]);
    setSlugs([]);
  }, []);

  return {
    slugs,
    count: slugs.length,
    isSaved,
    toggle,
    remove,
    clear,
  };
}
