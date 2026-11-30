import type { CarId, TrackId } from './types';

const SHUFFLE_BAG_KEY = 'my_asphalt_shuffle_bag_v1';

export interface ShuffleBagState {
  remainingLocations: TrackId[];
  remainingPlayerCars: CarId[];
  remainingRivalIds: string[];
}

export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function loadShuffleBag(): ShuffleBagState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { remainingLocations: [], remainingPlayerCars: [], remainingRivalIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(SHUFFLE_BAG_KEY);
    if (!raw) return { remainingLocations: [], remainingPlayerCars: [], remainingRivalIds: [] };
    const parsed = JSON.parse(raw) as Partial<ShuffleBagState>;
    return {
      remainingLocations: Array.isArray(parsed.remainingLocations) ? parsed.remainingLocations : [],
      remainingPlayerCars: Array.isArray(parsed.remainingPlayerCars) ? parsed.remainingPlayerCars : [],
      remainingRivalIds: Array.isArray(parsed.remainingRivalIds) ? parsed.remainingRivalIds : [],
    };
  } catch {
    return { remainingLocations: [], remainingPlayerCars: [], remainingRivalIds: [] };
  }
}

export function saveShuffleBag(state: ShuffleBagState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SHUFFLE_BAG_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export interface RandomizedMatchup {
  trackId: TrackId;
  playerCarId: CarId;
  rivalIds: string[];
  nextBag: ShuffleBagState;
}

/**
 * Draws a non-repeating Quick Race matchup (1 location, 1 player car, N rival IDs)
 * from a persisted Fisher-Yates shuffle bag, reshuffling only when each pool empties.
 */
export function drawFromShuffleBag(
  bag: ShuffleBagState,
  allLocations: readonly TrackId[],
  allCars: readonly CarId[],
  allRivalIds: readonly string[],
  rivalCount = 5
): RandomizedMatchup {
  let locPool = bag.remainingLocations.filter((id) => allLocations.includes(id));
  if (locPool.length === 0) locPool = fisherYatesShuffle(allLocations);
  const trackId = locPool[0];
  const nextLocations = locPool.slice(1);

  let carPool = bag.remainingPlayerCars.filter((id) => allCars.includes(id));
  if (carPool.length === 0) carPool = fisherYatesShuffle(allCars);
  const playerCarId = carPool[0];
  const nextCars = carPool.slice(1);

  let rivalPool = bag.remainingRivalIds.filter((id) => allRivalIds.includes(id));
  const chosenRivals: string[] = [];
  while (chosenRivals.length < rivalCount && allRivalIds.length > 0) {
    if (rivalPool.length === 0) {
      rivalPool = fisherYatesShuffle(allRivalIds).filter((id) => !chosenRivals.includes(id));
    }
    const nextId = rivalPool.shift();
    if (nextId && !chosenRivals.includes(nextId)) {
      chosenRivals.push(nextId);
    }
  }

  const nextBag: ShuffleBagState = {
    remainingLocations: nextLocations,
    remainingPlayerCars: nextCars,
    remainingRivalIds: rivalPool,
  };

  return {
    trackId,
    playerCarId,
    rivalIds: chosenRivals,
    nextBag,
  };
}
