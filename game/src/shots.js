// The staged scenes behind ?shot=cover|play|oil|win. Each one sets the real
// game state to a moment a player can genuinely reach — the cover with a
// full satchel and Olan mid-sentence, the win with the lamp burning — then
// the frame is drawn exactly as the game draws it, so every screenshot is
// a true render of the game's own code.

import { giveItem, say } from './state.js';

/** Move `state` to the named scene and return the screen to draw. */
export function stageShot(name, state) {
  const f = state.flags;
  state.screen = 'play';
  if (name === 'win') {
    f.keyFound = true;
    f.oilFound = true;
    f.metOlan = true;
    f.gotTinderbox = true;
    f.doorUnlocked = true;
    f.doorOpen = true;
    f.lampOiled = true;
    f.lampLit = true;
    state.inventory = ['key', 'tinder'];
    state.screen = 'win';
    say(state, 'Olan', 'There she is! There she is! The harbour glows again, Mira — you did it!');
    return;
  }
  if (name === 'oil') {
    f.keyFound = true;
    f.oilFound = true;
    f.metOlan = true;
    f.gotTinderbox = true;
    f.doorUnlocked = true;
    f.doorOpen = true;
    state.inventory = ['key', 'oil', 'tinder'];
    state.selected = 'oil';
    state.hover = 'lamp';
    say(state, 'Mira', 'The lamp room waits, dark and dry. She needs oil before any spark will take.');
    return;
  }
  if (name === 'play') {
    f.keyFound = true;
    f.metOlan = true;
    state.inventory = ['key'];
    state.hover = 'olan';
    say(state, 'Olan', 'You found my brass key! I knew the gulls had not eaten it. Here — take my tinderbox. A lamp needs a steady hand and a dry spark.');
    f.gotTinderbox = true;
    giveItem(state, 'tinder');
    return;
  }
  // cover: the richest honest moment — full satchel, door open, lamp oiled,
  // Olan remembering the player's help, every hotspot glowing.
  f.keyFound = true;
  f.oilFound = true;
  f.metOlan = true;
  f.gotTinderbox = true;
  f.doorUnlocked = true;
  f.doorOpen = true;
  f.lampOiled = true;
  state.inventory = ['key', 'oil', 'tinder'];
  state.selected = 'tinder';
  state.hover = 'lamp';
  say(state, 'Olan', 'Good, the lamp drinks the oil. Now strike the tinderbox and give us back our light.');
}
