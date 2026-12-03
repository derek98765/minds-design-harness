# Minds Scene Skill

Lets Claude Code generate Minds images in our settled art styles: the vinyl-toy
discovery cards and the cinematic film stills. All the character references, the
prompts and the rules we learned the hard way are inside.

## What you need

- A Mac with [Claude Code](https://claude.com/claude-code)
- A WaveSpeed API key. Ask Gwen how the team is handling these.

## Install

1. Unzip this folder anywhere.
2. In Terminal, run the line below and paste your key when asked:

   ```bash
   bash ~/Downloads/generate-minds-scene/install.sh
   ```

   If you unzipped it somewhere else, use that path instead.

3. Start a new Claude Code session.

You should see `OK: key works, both models available.` If you don't have a key
yet, press Enter to skip, then run `add-key.sh` from this folder later.

## Use it

Just ask Claude Code. Describe the story, not the prompt:

> Make a discovery card for "plan my trip": three Minds packing for a trip.

> Make a movie-style still of Oscar and two Minds stuck in a lift.

Claude picks the style, chooses characters from the reference sheets, and renders
**one test image** for you to check before doing more. Images land in a folder on
your Desktop.

To see the quality bar, open `generate-minds-scene/examples/`.

## Before you share an image

Check every Mind yourself:

- Exactly **three antenna balls**, on the Mind's own right (your left when it
  faces you)
- **Four fingers** on each hand
- The outfit matches the reference
- No garbled text anywhere

## Good to know

- Each image costs money on your WaveSpeed account, so test one before making
  more.
- Your references and prompts are sent to WaveSpeed to make the image. Don't add
  unreleased or personal images without checking first.
- Never paste your key into a chat or commit it. It stays in
  `~/.wavespeed/api_key`.
- To update, move `~/.claude/skills/generate-minds-scene` somewhere else, then run
  `install.sh` from the new kit.

Questions about the style go to Gwen.
