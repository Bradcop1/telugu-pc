# Native review sheet

Status for every line: `pending-native-review`.

A native speaker of Standard Telugu should check:

- Meaning matches the English gloss
- Register is polite spoken Standard Telugu
- Script spelling is correct
- Audio is intelligible, with audible vowel length and dental/retroflex contrast

Mark a line `approved` only after both text and recording pass.

## How to review in this repo

1. Open `content/course.json` and read each lesson line.
2. Play the matching clip from `content/audio/` (Shruti, Mohan, and Kiran development voices).
3. Note any change in this file, then update the lesson text and regenerate audio if needed.
4. Studio recordings should replace the neural clips before a public release.

## Known limits of the current pack

- Voices are Microsoft neural TTS, not studio speakers.
- Only two voices are present. Ear training wants a third speaker.
- No human has signed off the Telugu yet.
