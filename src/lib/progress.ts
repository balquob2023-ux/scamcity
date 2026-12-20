"use client";

import { useSyncExternalStore } from "react";
import { DISTRICTS, type DistrictId } from "@/lib/districts";

// Progress lives in this browser until accounts arrive with Supabase.
const STORAGE_KEY = "scamcity-best-scores";
const listeners = new Set<() => void>();

type BestScores = Partial<Record<DistrictId, number>>;

function readBestScores(): BestScores {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    const scores: BestScores = {};
    for (const { id } of DISTRICTS) {
      if (Number.isFinite(saved?.[id])) scores[id] = saved[id];
    }
    return scores;
  } catch {
    // Storage is blocked or holds something unreadable: start from zero.
    return {};
  }
}

function readPoints() {
  return Object.values(readBestScores()).reduce((sum, score) => sum + score, 0);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Total points: the best score of every district added up. */
export function usePoints() {
  return useSyncExternalStore(subscribe, readPoints, () => 0);
}

/** Keeps the score only if it beats the previous best in that district. */
export function saveScore(district: DistrictId, score: number) {
  const scores = readBestScores();
  if (score <= (scores[district] ?? 0)) return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...scores, [district]: score }),
    );
  } catch {
    // Nothing to do: the game still works, it just will not be remembered.
  }
  listeners.forEach((listener) => listener());
}
