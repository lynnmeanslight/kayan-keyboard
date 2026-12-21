# KaYan-KeyBoard v0.1.0

[**Type in Kayǎn online**](https://lynnmeanslight.github.io/kayan-keyboard/) · [Typing guide](https://lynnmeanslight.github.io/kayan-keyboard/#guide) · [Install with Keyman](https://lynnmeanslight.github.io/kayan-keyboard/#install) · [Share and distribute](DISTRIBUTION.md)

Write and copy Kayǎn in a browser or try the experimental Keyman package for system input. The browser editor keeps text on your device and does not save drafts.

## Try it
- Install Keyman from https://keyman.com/download/ on your device.
- Open the bundled `kayan_keyboard.kmp` with Keyman (or install the local package using its configuration screen). Enable the keyboard/input method in your system settings if required.
- For offline typing, keep the whole `web/` folder together and open `web/index.html` in a desktop or mobile browser. It needs no server, account, or internet connection to type. QWERTY mode keeps all 26 letters, with a separate mark row; SIL layout mode enables the original desktop letter shortcuts. The web app is a typing workspace, not a system keyboard.

The native package retains the original 1.5.4 desktop and touch mappings under a new package ID, so it is a starting point rather than a new native layout. The web editor has its own layout; its SIL mode implements the alphabet shortcuts and selected accent shortcuts, not every physical-key detail of Keyman's native engine.

## Build

Requires Node.js 20+ and npm. On Windows, macOS or Linux:

```sh
npm install
npm run build:native
npm test
```

The compiler produces the installable `native/build/kayan_keyboard.kmp` and desktop/web assets. The package includes its own license and keyboard documentation. The web editor can also be served using `npm run preview` (Python 3 required, then visit http://localhost:3000).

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

The actual output is the combining mark, not the dotted circle. The native package supports right Alt on Q/F/J/Z/X/V for uppercase Latin letters and includes SIL's original phone layout. The web editor has direct mark buttons even in QWERTY mode. For rendering, try Andika (included on the website, separate from the native package): https://software.sil.org/andika/. Some font/device combinations handle stacked diacritics imperfectly.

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

## Publish the website

The site is plain HTML, CSS and JavaScript in `web/`. Run `npm run preview` to test it. Check typing, copying, exporting, the narrow-screen menu and both keyboard layouts. After pushing reviewed changes to main, run `./scripts/publish-pages.sh` from that commit. The script runs the tests and pushes only the committed web directory to the root of `gh-pages`. GitHub Pages builds from that branch. Check [deployments](https://github.com/lynnmeanslight/kayan-keyboard/deployments) before sharing the site. Changing main alone does not republish the web directory.

Andika, Fraunces and DM Sans are distributed under the SIL Open Font License. See [font licenses](web/fonts/). The website includes [Lucide](web/images/lucide-license.txt) and [Octicons](web/images/octicons-license.txt) icons. The landscape is an original AI-generated illustration.
