// The puzzle chain: every click in the scene runs through here, and the
// rules are the story, not "use everything on everything". The order is
// fixed by the tale itself: find the key, earn the tinderbox from Olan,
// unlock the door, oil the lamp, light it.

import { giveItem, hasItem, say } from './state.js';
import { lookAtLamp, narrate, talkToGull, talkToOlan } from './dialogue.js';

/** Apply a click on hotspot `id` to the state; returns nothing, says plenty. */
export function applyClick(state, id) {
  const f = state.flags;
  const selected = state.selected;

  if (id === 'boat') {
    if (!f.keyFound) {
      f.keyFound = true;
      giveItem(state, 'key');
      say(state, 'Mira', 'Under the net — the brass key! It is Olan\'s, I would know it anywhere. He must have dropped it mending the nets.');
    } else {
      narrate(state, 'The fishing boat rocks on the tide. The net is empty now — the key is safe in my pocket.');
    }
    return;
  }

  if (id === 'crate') {
    if (!f.oilFound) {
      f.oilFound = true;
      giveItem(state, 'oil');
      say(state, 'Mira', 'Lamp oil, a full can, tucked in the crate with the spare wicks. Olan keeps his stores well.');
    } else {
      narrate(state, 'Spare wicks and rags, nothing more. The oil can is already in my satchel.');
    }
    return;
  }

  if (id === 'gull') {
    talkToGull(state);
    return;
  }

  if (id === 'olan') {
    talkToOlan(state);
    return;
  }

  if (id === 'door') {
    if (f.doorOpen) {
      narrate(state, 'The stair climbs into the dark lamp room. The lamp waits above, dry and patient.');
      return;
    }
    if (f.doorUnlocked) {
      f.doorOpen = true;
      say(state, 'Mira', 'The door swings open on its old hinges. Cool air, dust, and the smell of cold oil — the lamp room is just above.');
      return;
    }
    if (selected === 'key') {
      f.doorUnlocked = true;
      state.selected = null;
      say(state, 'Mira', 'The brass key turns with a deep, satisfied clunk. The lantern house is open to us again.');
      return;
    }
    narrate(state, 'Locked, and the padlock is older than I am. Olan must have the key — or have lost it somewhere.');
    return;
  }

  if (id === 'lamp') {
    if (f.lampLit) {
      lookAtLamp(state);
      return;
    }
    if (selected === 'oil' && !f.lampOiled) {
      f.lampOiled = true;
      state.inventory = state.inventory.filter((item) => item !== 'oil');
      state.selected = null;
      say(state, 'Mira', 'I pour the oil slow and steady. The wick drinks it in, dark and ready.');
      return;
    }
    if (selected === 'tinder' && f.lampOiled) {
      f.lampLit = true;
      state.selected = null;
      state.screen = 'win';
      state.wonAt = state.time;
      say(state, 'Olan', 'There she is! There she is! The harbour glows again, Mira — you did it!');
      return;
    }
    if (selected === 'tinder' && !f.lampOiled) {
      narrate(state, 'The wick is bone dry — a spark would only smoke and die. She needs oil first.');
      return;
    }
    if (selected === 'oil' && f.lampOiled) {
      narrate(state, 'She is oiled already. What she needs now is a spark.');
      return;
    }
    lookAtLamp(state);
    return;
  }
}

export { hasItem };
