# Smart Notes

A small, free web app for dictating a dental check-up and turning it into a short Exam & Diagnosis note to paste into Plato.

1. Tap the mic and talk. Your words are transcribed by **Whisper large v3** on Groq's free tier, primed with about 60 dental terms. Text appears every 30 seconds or so.
2. Tap **Make notes**. It works out the appointment type (recall, emergency, filling, crown, denture stage, extraction, implant stage and so on) and fills that template from `templates.js`. Pick a type from the **Appointment** menu to override it.
   The note writer is a free open model (**gpt-oss-120b** on Groq), using FDI tooth numbers.
3. Forgot something (e.g. medical or social history)? Tap the mic again, say it, tap stop. It's added into the right sections of the same note automatically.
4. Check the note, tap **Copy**, paste into Plato. Tap **Next patient** before the next one.

## Setup (one time, free)

1. Sign up at https://console.groq.com (no card needed). Go to **API Keys**, create a key and copy it.
2. Open the app on your iPhone in Safari, tap **Settings**, paste the key, then tap **Done**.
3. Optional: tap Share, then **Add to Home Screen** so it opens like an app.

Your key is stored only in your phone's browser.

## Cost

£0 on Groq's free tier. The free tier has daily limits, which are far more than a day of check-ups needs. Under **Settings > Advanced** you can optionally add a Deepgram key (live medical speech model, uses Deepgram's free starter credit) or an Anthropic key (Claude as the note writer, pay as you go).

Works anywhere with internet, including Singapore.

## Patient data

- Don't say names, dates of birth, addresses or NHS numbers.
- Audio and text go to Groq (a US company) to be processed. Groq says it doesn't keep inference data by default. Before you use it with real patients, your practice (the data controller) should approve the supplier and its data processing terms.
- The app saves no patient text. Tap **New patient** between patients.

## Files

- `index.html`: the page
- `style.css`: the look
- `app.js`: microphone, transcription (Groq Whisper, or Deepgram if set) and the note writer (Groq, or Claude if set)

## Recording from Apple Watch

1. On the Watch, record with the built-in **Voice Memos** app. It syncs to the iPhone's Voice Memos app (Settings > your name > iCloud > Voice Memos must be on).
2. On the iPhone, open the memo, tap Share and choose the **Transcribe memo** shortcut. It sends the audio to Groq Whisper and copies the transcript.
3. In the app, tap **Paste from Watch**, then **Make notes** (or **Update notes** to add to an existing note).

Building the shortcut (Shortcuts app, one time):
- New shortcut "Transcribe memo". In its settings, turn on **Show in Share Sheet** and accept **Media/Files**.
- Action **Get Contents of URL**: `https://api.groq.com/openai/v1/audio/transcriptions`, Method **POST**, Header `Authorization` = `Bearer YOUR_GROQ_KEY`, Request Body **Form**: `file` (File) = Shortcut Input, `model` = `whisper-large-v3`, `language` = `en`, `prompt` = `UK dental check-up dictation, FDI tooth numbers. BPE, caries, amalgam, composite, mesial, distal, occlusal, buccal, lingual, palatal, bitewing, periapical, OPG, gingivitis, periodontitis, recession, furcation, TMJ, NAD, OHI, interdental, Duraphat, pulpitis, pericoronitis, abfraction, attrition, erosion.`
- Action **Get Dictionary Value**: key `text`.
- Action **Copy to Clipboard**.
- Action **Show Notification**: "Transcript copied".

Limit: about 25 minutes per memo on Groq's free tier (25 MB).

## Guideline checks
The app has a small clinical knowledge base (`knowledge.js`, explained in `KNOWLEDGE.md`) paraphrased from NICE, SDCEP, FDS/BAOMS, BSP, FGDP and IADT guidance. It formats prescriptions and shows up to 4 private "Guideline checks" under the note (not copied). It never adds findings to the note.
