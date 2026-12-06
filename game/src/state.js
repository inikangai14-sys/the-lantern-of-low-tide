// The whole mutable state of The Lantern of Low Tide, in one place.
// Nothing here draws or listens: it only describes what is true right now
// (which flags the player has earned, what sits in the inventory, what the
// dialogue box says) so every other file can read it and stay small.

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', hint: 'A heavy brass key, warm from the sun.' },
  oil: { id: 'oil', name: 'Oil Can', hint: 'Lantern oil, sloshing gently.' },
  tinder: { id: 'tinder', name: 'Tinderbox', hint: 'Flint, steel and dry tinder.' },
};

/** A fresh game: an empty harbour at dusk, the great lamp dark. */
export function createState() {
  return {
    screen: 'title', // 'title' | 'play' | 'win'
    time: 0,
    flags: {
      keyFound: false,
      oilFound: false,
      metOlan: false,
      gotTinderbox: false,
      doorUnlocked: false,
      doorOpen: false,
      lampOiled: false,
      lampLit: false,
      gullHint: false,
    },
    inventory: [], // item ids, in the order they were picked up
    selected: null, // id of the inventory item armed for the next click
    dialogue: null, // { speaker, text } shown in the dialogue box
    hover: null, // id of the hotspot under the pointer, or null
    muted: false,
    wonAt: null,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

/** True once the lamp burns and the festival can begin. */
export function isWon(state) {
  return state.flags.lampLit;
}
