// The phone app's values (obsydian-tech/naleko-people-mobile), light and dark, from the
// approved prototype. The spec that explains them is project/phone/readme.md, and
// scripts/phone.test.mjs fails when the two disagree.
// These are not web tokens: no web component or screen may use them.

export const colour = {
  accent:     { light: '#5b4bd6', dark: '#5b4bd6' }, // the company colour; this one until a company sets its own
  background: { light: '#f2f2f7', dark: '#000000' },
  card:       { light: '#ffffff', dark: '#1c1c1e' },
  ink:        { light: '#16132b', dark: '#f5f5f7' },
  subtle:     { light: '#6e6c7e', dark: '#9b99a8' },
  line:       { light: '#e4e3ea', dark: '#2c2c2e' },
  fill:       { light: '#e9e8ef', dark: '#2c2c2e' },
  warn:       { light: '#c4320a', dark: '#ff8a65' },
  ok:         { light: '#0f7b3f', dark: '#4cd07d' },
  glass:      { light: '#ffffffc7', dark: '#222226c7' }, // #rrggbbaa
};

// The same in light and dark.
export const fixed = {
  white: '#ffffff',
  inkOnWhite: '#16132b', // words on the white button inside the accent card
  scrim: '#00000061',    // behind the bottom panel
  shadow: '#00000026',   // under the floating iPhone tab bar
  markLeft: '#ff7a59',   // the mark's left circle; the middle one is the accent
  markRight: '#2bb3a3',
  camera: '#050507',     // camera screen
};
