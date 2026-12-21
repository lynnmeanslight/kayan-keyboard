# KaYan-KeyBoard v0.1.0

A development starter for digital Kayǎn writing: a Keyman package for system input and a separate offline web typing workspace.

## Try it
- Install Keyman from https://keyman.com/download/ on your device.
- Open the bundled `kayan_keyboard.kmp` with Keyman (or install the local package using its configuration screen). Enable the keyboard/input method in your system settings if required.
- For the web prototype, open `web/index.html` in a desktop or mobile browser. It needs no server, account, or internet connection to type. QWERTY mode keeps all 26 letters, with a separate mark row; SIL layout mode enables the original desktop letter shortcuts. The web app is a typing workspace, not a system keyboard.

The native package retains the original 1.5.4 desktop and touch mappings under a new package ID, so it is a starting point rather than a new native layout. The web prototype has its own layout; its SIL mode implements the alphabet shortcuts and selected accent shortcuts, not every physical-key detail of Keyman's native engine.

## Build

Requires Node.js 20+ and npm. On Windows, macOS or Linux:

```sh
npm install
npm run build:native
npm test
```

The compiler produces the installable `native/build/kayan_keyboard.kmp` and desktop/web assets. The package includes its own license and keyboard documentation. The web prototype can also be served using `npm run preview` (Python 3 required, then visit http://localhost:8000).

## Layout reference

The upstream desktop mapping has these mark shortcuts. Type the base vowel, then its vowel-change mark, then its tone mark.

| Key | Output (dotted circle for visibility) |
|---|---|
| F or backtick | ◌̀ |
| Z | ◌́ |
| J | ◌̂ |
| V | ◌̌ |
| Q | ◌̀̌ |
| X | ◌̂̌ |
| Shift + hyphen | ◌̄ |

The actual output is the combining mark, not the dotted circle. The native package supports right Alt on Q/F/J/Z/X/V for uppercase Latin letters and includes SIL's original phone/tablet layout. The web prototype has direct mark buttons even in QWERTY mode. For rendering, try Andika (not bundled): https://software.sil.org/andika/. Some font/device combinations handle stacked diacritics imperfectly.

## Tested
- Keyman compiler 18.0.255: source and package compiled successfully.
- Node unit tests: QWERTY, SIL mark shortcuts, Unicode deletion, grapheme counts.
- Headless Chromium: editor, mode switching, mark insertion, backspace, text export, mobile-width layout.
- Still needed: installation and typing on physical Windows/macOS/Linux/Android/iOS devices; native speaker review of writing conventions; font-rendering validation for stacked marks.

## Next development milestone
1. Validate the layout with Kayǎn speakers, including stacked vowel and tone marks.
2. Design a native mobile layout with a dedicated mark row and usability feedback.
3. Collect a consented, properly licensed word list to create a Keyman lexical model for suggestions.
4. Test, package and publish a stable release.

## Attribution
Native rules, visual keyboard, and touch layout adapted from SIL Global's Kayǎn keyboard 1.5.4 under its MIT license. Package ID/name/version changed; fonts and upstream welcome assets were not bundled in this starter. The original upstream license is retained at `LICENSE.md` and `native/LICENSE.md`.

- Source: https://github.com/keymanapp/keyboards/tree/master/release/k/kayan
- Reference: https://help.keyman.com/keyboard/kayan/1.5.4/kayan
- Compiler: https://help.keyman.com/developer/current-version/reference/kmc/cli/get-started
