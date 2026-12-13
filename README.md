# E&D notes

A small, free web app for dictating a dental check-up and turning it into a short Exam & Diagnosis note to paste into Plato.

1. Tap the mic and talk. Your words are transcribed by **Whisper large v3** on Groq's free tier, primed with about 60 dental terms. Text appears every 30 seconds or so.
2. Tap **Make notes**. A free open model (**gpt-oss-120b** on Groq) sorts it into your E&D template, using FDI tooth numbers.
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
