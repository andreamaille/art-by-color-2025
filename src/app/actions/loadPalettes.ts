"use server";

import { fetchPalettes } from "@/app/lib/palette";

const ID_PATTERN = /^[0-9a-f-]{36}$/i;
const MAX_IDS = 48;

/** Palettes for works already on screen, so the grid can show up first. */
export async function loadPalettes(imageIds: string[]) {
  return fetchPalettes(
    imageIds.filter((id) => ID_PATTERN.test(id)).slice(0, MAX_IDS),
  );
}
