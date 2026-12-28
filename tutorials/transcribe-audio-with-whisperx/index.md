---
title: Transcribe Interview Audio with WhisperX
layout: tutorial
tutorial_order: 3
parent_tutorial: /tutorials/local-ai/
presenter: Jonathan Seyfried
available: 2026-12-02
summary: "Transcribe one recording locally, check it against the audio, then process a folder of MP3s."
card:
  icon: microphone
  setup: "You’ll need Python, ffmpeg, and a short MP3."
---

# Transcribe Interview Audio with WhisperX

Produce a local transcript and check it against the recording before you batch-process a collection. The workshop used interviews from the [Lao Special Guerrilla Unit and Royal Lao Army Veteran Interviews Collection](https://www.loc.gov/collections/lao-special-guerrilla-unit-and-royal-lao-army-veteran-interviews).
{: .lead}

## 1. Getting set up
{: .step #set-up-the-project}

Create a folder with an `audio` subfolder and put a short MP3 there, for example `audio/interview_01.mp3`. Open Terminal or PowerShell in the project folder. Install Python and ffmpeg first if you need them. The [full setup walkthrough]({{ '/tutorials/local-ai/extended-exercises.html#step-3-install-python-and-ffmpeg' | relative_url }}) includes platform-specific instructions.

Create and activate a virtual environment. On macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

On Windows PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

With that environment active, run `python -m pip install whisperx` and check `whisperx --help`.

## 2. Transcribe and check one interview
{: .step #transcribe-and-check-one-interview}

This command runs on a CPU. Replace `en` with the language you are transcribing and use your filename. The model downloads on the first run.

```bash
whisperx audio/interview_01.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts
```

Open the `.txt` transcript and play the corresponding audio. Use the `.srt` timestamps to check names, interruptions and long pauses. Mark unclear speech and correct mistranscriptions while keeping the original audio and machine output.

## 3. Transcribe a folder of recordings
{: .step #transcribe-a-folder-of-recordings}

Once the check shows that the settings work for one recording, use them for the rest. On macOS or Linux:

```bash
whisperx audio/*.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts
```

On Windows PowerShell:

```powershell
Get-ChildItem audio\*.mp3 | ForEach-Object {
    whisperx $_.FullName --model small --language en --device cpu --compute_type int8 --output_dir transcripts
}
```

Check one difficult passage per file before using the transcripts. The [extended audio walkthrough]({{ '/tutorials/local-ai/extended-exercises.html#step-1' | relative_url }}) includes speaker labels, vocabulary hints, GPU options and troubleshooting. [Return to Working with AI Locally]({{ '/tutorials/local-ai/' | relative_url }}).

{% include tutorials/earlier-bookmarks.html %}
