// The clickable places in the scene: where they are, what they are called,
// and what the pointer promises when it rests on them. The label is the
// verb the click will do, so the cursor always says what answers.

export const HOTSPOTS = [
  {
    id: 'boat',
    name: 'Fishing boat',
    x: 60, y: 420, w: 280, h: 150,
    label: (state) => (state.flags.keyFound ? 'Look at the fishing boat' : 'Search the fishing boat'),
  },
  {
    id: 'crate',
    name: 'Old crate',
    x: 344, y: 556, w: 130, h: 92,
    label: (state) => (state.flags.oilFound ? 'Look at the old crate' : 'Open the old crate'),
  },
  {
    id: 'gull',
    name: 'Harbour gull',
    x: 682, y: 356, w: 72, h: 76,
    label: () => 'Look at the gull',
  },
  {
    id: 'olan',
    name: 'Keeper Olan',
    x: 848, y: 448, w: 96, h: 196,
    label: () => 'Talk to Keeper Olan',
  },
  {
    id: 'door',
    name: 'Lantern house door',
    x: 984, y: 512, w: 84, h: 136,
    label: (state) => {
      if (state.flags.doorOpen) return 'Look inside the lantern house';
      if (state.flags.doorUnlocked) return 'Open the lantern house door';
      return state.selected === 'key' ? 'Unlock the door with the brass key' : 'Try the lantern house door';
    },
  },
  {
    id: 'lamp',
    name: 'The great lamp',
    x: 968, y: 104, w: 116, h: 88,
    label: (state) => {
      if (state.flags.lampLit) return 'Look at the burning lamp';
      if (state.selected === 'oil' && !state.flags.lampOiled) return 'Oil the great lamp';
      if (state.selected === 'tinder' && state.flags.lampOiled) return 'Light the great lamp';
      return 'Look at the great lamp';
    },
  },
];

/** The hotspot under point (x, y) in scene coordinates, or null. */
export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

/** The verb label the pointer shows for a hotspot right now. */
export function hotspotLabel(hotspot, state) {
  return hotspot.label(state);
}
