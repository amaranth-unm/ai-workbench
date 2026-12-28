{% comment %}
  Shared exercise body for the full guide and standalone tutorial. No parameters.
  Usage: {% include tutorials/transcribe-audio-with-whisperx.md %}
{% endcomment %}
To demonstrate the use of WhisperX, the workshop referred to the audio files in the [Lao Special Guerrilla Unit and Royal Lao Army Veteran Interviews Collection](https://www.loc.gov/collections/lao-special-guerrilla-unit-and-royal-lao-army-veteran-interviews) at the Library of Congress.

For your own project, start by setting up a project folder, putting MP3s in an `audio` subfolder and renaming them so the names have no spaces or special characters. Next, open a terminal, install Python and ffmpeg if you don't already have them, and create a virtual environment, which keeps WhisperX and the software it depends on separate from everything else on your computer. Install WhisperX there and transcribe a single file as a test, which confirms your setup works, shows how long a file takes and lets you pick a model that is accurate enough. Then transcribe all ten files in one batch, which gives you a plain-text transcript, subtitle files with timestamps and detailed timing data for each recording. If you want, label who is speaking, which needs a free Hugging Face token, and give WhisperX a short initial prompt so it spells names and specialist terms correctly. Finally, treat the output as a draft: listen to the audio while you read the transcript, fix misspelled names, watch for invented or repeated text and replace the generic speaker labels with real roles. Whenever you need help fixing an error, writing a script or cleaning up a transcript, paste one of the sample prompts into an AI assistant (at this time, a frontier model works best). For a step-by-step guide, open the dialog box below.

<details class="more" markdown="1" open>
<summary>Transcribing a folder of MP3s with WhisperX: a beginner's guide</summary>

**Goal:** You have one folder with 10 `.mp3` files. At the end you will have a text transcript, plus subtitle and timing files, for each one. You can also label speakers if you want.

**Time needed:** About 30–60 minutes to set up the first time. After that, transcribing takes from a few minutes to a few hours, depending on your computer and how long the audio is.

#### Before you start: what you need

| Item | Why | Notes |
|---|---|---|
| A computer running macOS, Windows, or Linux | WhisperX runs on your own machine | It works without a GPU, just more slowly |
| **Python 3.10, 3.11, or 3.12** | WhisperX is a Python program | 3.11 is a safe choice |
| **ffmpeg** | Reads and decodes the MP3 files | Free command-line tool |
| About 10 GB of free disk space | For the speech models that download the first time you run it | |
| *(Optional)* An NVIDIA GPU | Makes transcription roughly 10× faster | Needs the CUDA 12.8 toolkit. Macs have no NVIDIA GPU, so they run on the CPU |
| *(Optional)* A free Hugging Face account | Needed only if you want speaker labels ("Speaker 1", "Speaker 2") | See Step 8 |



#### Step 1: Organize your files

1. Make a folder with a short, simple name and **no spaces**, for example:
   - macOS/Linux: `~/transcribe`
   - Windows: `C:\transcribe`
2. Inside it, make a subfolder called `audio` and put your 10 MP3s there.
3. Rename the files so they have **no spaces or special characters**. That avoids a lot of command-line trouble.

```
transcribe/
├── audio/
│   ├── interview_01.mp3
│   ├── interview_02.mp3
│   ├── ...
│   └── interview_10.mp3
└── transcripts/        <- WhisperX will write its output here
```

#### Step 2: Open the terminal

**New to the terminal?** The *terminal* (macOS/Linux) or *PowerShell* (Windows) is a window where you type commands. In this guide, every gray code box is something you copy, paste, and run by pressing **Enter**.

- **macOS:** Press `Cmd + Space`, type **Terminal**, press Enter.
- **Windows:** Press the Windows key, type **PowerShell**, press Enter.
- **Linux:** Press `Ctrl + Alt + T`.

Move into your project folder:

```bash
# macOS / Linux
cd ~/transcribe

# Windows PowerShell
cd C:\transcribe
```

#### Step 3: Install Python and ffmpeg

##### Check whether they are already installed

```bash
python3 --version     # macOS/Linux  (on Windows, type: python --version)
ffmpeg -version
```

If each command prints a version number, skip to Step 4. If you see "command not found" or "not recognized," install what's missing:

##### MAC (using Homebrew)

```bash
# Install Homebrew first if you don't have it (see https://brew.sh), then:
brew install python@3.11 ffmpeg
```

##### Windows

```powershell
winget install Python.Python.3.11
winget install Gyan.FFmpeg
```

**Close PowerShell and open it again** so it picks up the new programs.



#### Step 4: Create a virtual environment

A *virtual environment* is a self-contained space for WhisperX and everything it depends on, so it won't clash with other software on your computer.

```bash
# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate

# Windows PowerShell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Once it's active, you'll see `(.venv)` at the start of your command line.

> **Remember:** Each time you open a new terminal window, go back to your folder (`cd ...`) and run the `activate` line again before using WhisperX.

> **Windows tip:** If PowerShell says scripts are disabled, run this once and then try activating again:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

#### Step 5: Install WhisperX

```bash
pip install --upgrade pip
pip install whisperx
```

This can take several minutes, because it downloads PyTorch and other large libraries.

**Check that it worked:**

```bash
whisperx --help
```

If you see a long list of options, WhisperX is installed.

> **Optional, NVIDIA GPU users only:** Install the CUDA 12.8 toolkit from NVIDIA **before** installing WhisperX. If you skip this, WhisperX will still work on the CPU.

> **Ask an AI assistant:**
>
> *"I ran `pip install whisperx` inside a Python 3.11 virtual environment on [your OS] and got this error: [paste the last 20–30 lines]. What went wrong and how do I fix it?"*

#### Step 6: Test it on one file first

Don't start with all 10 files. Run a single file first to make sure everything works and to see how long it takes.

##### If do not have a NVIDIA GPU (all Macs, most laptops)

```bash
whisperx audio/interview_01.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts
```

##### If you have an NVIDIA GPU

```bash
whisperx audio/interview_01.mp3 --model large-v3 --language en --output_dir transcripts
```

**What each part means:**

| Option | What it does |
|---|---|
| `--model` | Which Whisper model to use. Options include `tiny`, `base`, `small`, `medium`, `large-v2`, `large-v3`. Bigger models are more accurate and slower |
| `--language en` | Tells WhisperX the audio is in English, so it doesn't have to guess. Use `es`, `fr`, `de`, `ca`, etc. for other languages |
| `--device cpu` | Run on the processor rather than a GPU |
| `--compute_type int8` | Uses a lighter number format so it runs well on a CPU |
| `--output_dir transcripts` | Where to save the results |

The **first run** downloads the model (from a few hundred MB up to about 3 GB), so it will be slower than later runs.

**Check the output.** Open the `transcripts` folder. You should see files such as:

- `interview_01.txt`: plain-text transcript
- `interview_01.srt` / `.vtt`: subtitles with timestamps
- `interview_01.json`: full detail, including word-level timings
- `interview_01.tsv`: timestamped segments you can open in a spreadsheet

Read through the `.txt`. If the accuracy isn't good enough, try `--model medium` or `--model large-v3`. They're slower on a CPU, but more accurate.

#### Step 7: Transcribe all 10 files

Once the test works, run the whole folder. Replace the options with whatever worked for you in Step 6.

##### mac

WhisperX accepts multiple files at once, so a wildcard works:

```bash
whisperx audio/*.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts
```

##### Windows PowerShell

PowerShell doesn't expand `*.mp3` for you, so loop over the files:

```powershell
Get-ChildItem audio\*.mp3 | ForEach-Object {
    whisperx $_.FullName --model small --language en --device cpu --compute_type int8 --output_dir transcripts
}
```

**Tips for a long batch:**

- Plug in your laptop and turn off sleep mode.
- Leave the terminal window open. Closing it stops the job.
- If the job stops partway through, delete the half-finished output files for the last file, then rerun only the files that are missing.


#### Step 8 (optional): Label who is speaking (diarization)

If your recordings include more than one speaker, such as interviews or panels, WhisperX can tag each segment with `SPEAKER_00`, `SPEAKER_01`, etc.

##### One-time setup

1. Create a free account at [huggingface.co](https://huggingface.co).
2. Go to the model page [`pyannote/speaker-diarization-community-1`](https://huggingface.co/pyannote/speaker-diarization-community-1) and accept its user agreement.
3. Go to **Settings → Access Tokens**, create a token with **Read** permission, and copy it. It starts with `hf_...`.

Treat this token like a password. Don't paste it into documents you share or into public forums.

##### Run with speaker labels

```bash
whisperx audio/interview_01.mp3 --model small --language en --device cpu --compute_type int8 \
  --diarize --hf_token hf_YOURTOKENHERE --min_speakers 2 --max_speakers 2 \
  --output_dir transcripts
```

On Windows, put the command on one line, or replace each `\` at the end of a line with a backtick (`` ` ``).

- `--min_speakers` / `--max_speakers`: if you know how many people are talking, saying so improves accuracy.
- Speaker labels are generic. You'll need to work out who `SPEAKER_00` is by listening.

#### Step 9: Help WhisperX with names and jargon (initial prompt)

Whisper often misspells names, places, and specialist terms. You can pass a short **initial prompt**, a sentence of context in the style of the recording, to point it toward the right spellings.

```bash
whisperx audio/interview_01.mp3 --model small --language en --device cpu --compute_type int8 \
  --initial_prompt "An oral history interview about Albuquerque, New Mexico, discussing the Rio Grande, acequias, and Los Alamos." \
  --output_dir transcripts
```

**Sample initial prompts:**

| Recording type | Example `--initial_prompt` |
|---|---|
| Oral history | `"Oral history interview with a veteran of the Royal Lao Army, recorded in 2004, discussing Long Tieng and Vang Pao."` |
| Academic lecture | `"A university lecture on medieval Iberia covering the Crown of Aragon, Barcelona, and the Corts."` |
| Podcast | `"A podcast conversation between two hosts, Maria and David, about local history. Hello and welcome back to the show."` |
| Meeting | `"Weekly team meeting. Attendees: Priya Raman, Tom Okafor, and Luis Chávez. Agenda: budget, hiring, Q3 roadmap."` |

**Tips:**

- Keep it short (one to three sentences) and write it the way the speakers talk.
- Include proper nouns spelled exactly as you want them to appear.
- The prompt is a nudge, not a rule. Always proofread names afterward.

#### Step 10: Review and clean up

Machine transcripts are drafts. Plan to:

1. **Listen while reading.** Open the `.srt` file alongside the audio in a media player such as VLC, which can load `.srt` subtitles, and correct errors as you go.
2. **Search for proper nouns.** Use find-and-replace for names WhisperX consistently gets wrong.
3. **Check for "hallucinations."** In long silences or music, Whisper sometimes invents text or repeats a phrase over and over. Search for repeated lines.
4. **Replace speaker labels** (`SPEAKER_00` → `Interviewer`) if you used diarization.

> **Ask an AI assistant to help with cleanup:**
>
> - *"Here is a raw WhisperX transcript. Fix obvious punctuation and capitalization, but do NOT change any wording. Mark anything that looks garbled with [unclear]."*
> - *"In this transcript, SPEAKER_00 is the interviewer and SPEAKER_01 is the narrator. Replace the labels and merge consecutive lines from the same speaker into paragraphs."*
> - *"Scan this transcript for passages that might be Whisper hallucinations: repeated phrases, text that doesn't fit the context, or 'thank you for watching' type filler. List them with their timestamps."*
> - *"Convert this WhisperX .tsv file into a clean Markdown transcript with a timestamp every 30 seconds."*

#### Troubleshooting quick reference

| Problem | Likely fix |
|---|---|
| `whisperx: command not found` | Your virtual environment isn't active. Run the `activate` command from Step 4 |
| `ffmpeg not found` | Install ffmpeg (Step 3), then close and reopen the terminal |
| `CUDA out of memory` | Add `--batch_size 4` (or 2), or use a smaller model |
| Error mentioning `float16` on CPU | Add `--compute_type int8 --device cpu` |
| `libcudnn...` errors (GPU) | A CUDA/cuDNN version mismatch. Run on the CPU for now, or ask for help (prompt below) |
| Diarization error about access / 401 / gated model | Accept the pyannote model agreement on Hugging Face and check your token |
| Transcript is in the wrong language or garbled | Add `--language` with the correct code |
| Very slow | Normal on a CPU with large models. Try `--model small` first |

> **Ask an AI assistant when something goes wrong:**
>
> *"I'm a beginner using WhisperX on [OS], [GPU model or 'no GPU'], Python [version]. I ran this command: [paste command]. I got this error: [paste the full error]. Explain in plain language what went wrong and give me the exact command to fix it."*

#### Cheat sheet

```bash
# Every new session:
cd ~/transcribe                 # or: cd C:\transcribe
source .venv/bin/activate       # or: .venv\Scripts\Activate.ps1

# One file (CPU):
whisperx audio/FILE.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts

# All files (macOS/Linux, CPU):
whisperx audio/*.mp3 --model small --language en --device cpu --compute_type int8 --output_dir transcripts

# With speakers + context:
whisperx audio/FILE.mp3 --model small --language en --device cpu --compute_type int8 \
  --diarize --hf_token hf_XXXX --min_speakers 2 --max_speakers 2 \
  --initial_prompt "Short description with Proper Names." --output_dir transcripts
```

The official project page is [WhisperX on GitHub](https://github.com/m-bain/whisperX).

</details>

<div class="keypoint" markdown="1">
WhisperX offers you the chance to transcribe audio without any upload to the cloud.
</div>
