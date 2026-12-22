# Telugu for PC

A Windows desktop course that teaches everyday spoken Telugu to English speakers.

The lesson loop follows `docs/PEDAGOGY.md`: ear warmup, picture scene, pattern notice, say-it-back, spaced review, mini story.

## Run

```bash
npm start
```

Browser preview:

```bash
npm run web
```

Then open http://127.0.0.1:4173

Windows installer:

```bash
npm run dist
```

The installer is written to `dist/`. If OneDrive locks that folder, build with `npx electron-builder --win nsis --config.directories.output="%LOCALAPPDATA%\telugu-pc-dist"`. Progress can be exported from Today and imported after a reinstall.

## Content status

Lesson text and audio are marked `pending-native-review`. Development audio uses Shruti, Mohan, and a pitched third timbre labeled Kiran so the app can play sound before studio recordings exist.

See `docs/STYLE_GUIDE.md` for the recording checklist.
