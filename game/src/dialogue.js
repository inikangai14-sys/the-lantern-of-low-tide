// Every line anyone says in the harbour, and Olan's memory: what he says
// depends on what the player has already done, so talking to him twice is
// never the same conversation.

import { giveItem, hasItem, say } from './state.js';

/** Olan's line, chosen by what he remembers about the player. */
export function talkToOlan(state) {
  const f = state.flags;
  if (f.lampLit) {
    say(state, 'Olan', 'Look at her shine, Mira! The harbour remembers this night — and so will I.');
    return;
  }
  if (f.lampOiled) {
    say(state, 'Olan', 'Good, the lamp drinks the oil. Now strike the tinderbox and give us back our light.');
    return;
  }
  if (f.doorOpen) {
    say(state, 'Olan', 'The door stands open. Oil the lamp first — a dry wick only smokes, child.');
    return;
  }
  if (f.doorUnlocked) {
    say(state, 'Olan', 'You unlocked her! Push the door and climb to the lamp room. Mind the steep stair.');
    return;
  }
  if (f.gotTinderbox) {
    say(state, 'Olan', 'The door is locked and the key is lost. I dropped it by the boats, I think — the gull saw where.');
    return;
  }
  if (f.keyFound) {
    // He remembers the key — and pays the player back with his tinderbox.
    say(state, 'Olan', 'You found my brass key! I knew the gulls had not eaten it. Here — take my tinderbox. A lamp needs a steady hand and a dry spark.');
    f.gotTinderbox = true;
    f.metOlan = true;
    giveItem(state, 'tinder');
    return;
  }
  if (f.metOlan) {
    say(state, 'Olan', 'The lamp is dark and the festival starts at moonrise. The key to her door is lost somewhere by the boats — go and look, child.');
    return;
  }
  f.metOlan = true;
  say(state, 'Olan', 'The great lamp is dark, child, and the Tide Festival starts at moonrise. Without her light no boat finds the harbour. Will you help an old keeper?');
}

/** What the gull says, in its own way — a hint, if the player asks. */
export function talkToGull(state) {
  const f = state.flags;
  if (!f.keyFound) {
    f.gullHint = true;
    say(state, 'Gull', 'Kree! The gull hops toward the fishing boat and pecks at the net, twice, as if to say: look under there.');
  } else if (!f.oilFound) {
    say(state, 'Gull', 'Kree! The gull settles on the old crate and taps it with its beak. Something inside sloshes.');
  } else {
    say(state, 'Gull', 'Kree! The gull watches the lantern tower, waiting for the light to come home.');
  }
}

/** A short narration line, spoken by no one. */
export function narrate(state, text) {
  say(state, '', text);
}

/** Mira's own thought when she looks at the lamp. */
export function lookAtLamp(state) {
  const f = state.flags;
  if (f.lampLit) {
    say(state, 'Mira', 'There she burns — steady, gold, and ours. The festival can begin.');
  } else if (f.lampOiled) {
    say(state, 'Mira', 'The lamp is oiled and the wick is ready. One spark from the tinderbox and she will burn.');
  } else if (f.doorOpen) {
    say(state, 'Mira', 'The lamp room waits, dark and dry. She needs oil before any spark will take.');
  } else {
    say(state, 'Mira', 'The great lamp, dark as a closed eye. Forty years she has guided the boats home — tonight she needs us.');
  }
}

export { hasItem };
