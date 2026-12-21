# Sharing KaYan Keyboard

Share **https://lynnmeanslight.github.io/kayan-keyboard/** first. People can write a message right away. The optional v0.1.0 download is an experimental layout for Keyman. It needs the Keyman app and has not been validated on all five operating systems.

## Materials

- [Social image](https://lynnmeanslight.github.io/kayan-keyboard/images/share.jpg) for a Facebook post or group announcement
- [One-page A4 flyer](https://lynnmeanslight.github.io/kayan-keyboard/share/kayan-flyer.pdf) for classrooms, libraries and community centers
- [QR code](https://lynnmeanslight.github.io/kayan-keyboard/share/kayan-qr.png) for workshops or slides
- [Typing guide](https://lynnmeanslight.github.io/kayan-keyboard/#guide) and [device instructions](https://lynnmeanslight.github.io/kayan-keyboard/#install)
- [Feedback](https://github.com/lynnmeanslight/kayan-keyboard/issues/new) for reproducible problems. Issues are public.

Both QR codes lead to the landing page. Check the printed code with a phone before printing a large batch. If the site URL changes, update the metadata, share link, flyers and codes together.

## First week

1. **Start with a small group.** Invite five to ten Kayǎn speakers, including a teacher and people using different phones. Ask them to type a familiar phrase, paste into a messaging app and check that the marks survive. Let people choose their own words. Ask before recording a demo or quoting anyone.
2. **Make a 20-second phone video.** Show the address, then tap Shift, K, a, y, a, the caron key (ǎ), and n. Tap Copy and paste into an empty message. End on the QR code. Keep contact names, notifications and private messages out of the video.
3. **Ask group admins first.** Share the video and page link in one or two relevant Facebook, Messenger or WhatsApp groups. Invite a fluent reviewer to adapt the caption to the local language and spelling conventions. Offer the flyer to teachers for a short classroom demonstration.
4. **Follow up.** Track how many testers can type and paste without help, which device they used and where they got stuck. Ask for the layout, device, browser, keys pressed and expected result. Use made-up examples instead of collecting private messages. Report back to the group when you fix a problem.

### Ready-to-share caption

> Want to type Kayǎn on your phone or computer? Try this free keyboard in your browser. Tap a vowel, add its mark and copy your words into a message. No account needed.
>
> https://lynnmeanslight.github.io/kayan-keyboard/
>
> Can you type and paste “Kayǎn” correctly? Tell us which device you tried and what could be easier.

## Distribute the native package

- For now, send testers to the install section. Explain that a .kmp file is a Keyman package. It is not an Android APK or a standalone iPhone app.
- Before calling a version stable, test installing, switching keyboards, typing and removing the package on Android, iOS, Windows, macOS and Linux. Check single and stacked marks, letters on the SIL shortcuts, backspace, and pasting into a second app. Record OS and Keyman versions and ask a fluent speaker to review the results.
- For a tested release, update the source version, website and package together. Run `npm ci`, `npm test` and `npm run build:native`. Check the contents of `native/build/kayan_keyboard.kmp`, including the SIL license, before replacing the bundled download. Tag the tested commit and attach the matching package, SHA-256 checksum, installation notes, known limitations and attribution to a GitHub Release. Keep previous versions available.
- Coordinate with [the upstream SIL layout maintainers](https://github.com/keymanapp/keyboards/tree/master/release/k/kayan) before submitting a new layout to the Keyman catalog. Document the differences and retain SIL Global's copyright and MIT license. The website and adapted package are independent of SIL.
