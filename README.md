# S.V.O.Y.A.K module template

A starting point for a module: a new kind of question for
[S.V.O.Y.A.K](https://github.com/Sailarn/S.V.O.Y.A.K.). This one asks one question; the picker
types an answer and the host judges it.

## What a module is

A module takes one cell of the board and paints that question's **stage**. Everything anybody
touches is the game's own: the buzzer, the answer field, «Пас», the host's verdict and «Далі»,
the seats. The module switches those on with `game.controls` and hears them with
`game.onControl`. The one input a module draws itself is a tap or a drag inside its own stage.

Every device runs its own copy. The **host's copy is the brain**: it alone gets the content,
keeps the state and decides; it shows every other screen a view.

## Files

| File | What it is |
|---|---|
| `module.json` | The manifest: id, version, names, a `description` for the pack editor, who plays, the content and settings forms, the score limit, assets, and an `example` of the content for testing. A string field with `"format": "pack-audio"` lets the pack author choose one of the pack's audio files — play it with `game.media.playFile`. |
| `index.html` | The one page every screen loads. |
| `play.js`, `style.css` | The module's code and look, linked from `index.html`. |
| `assets/` | Images, audio and video the module ships with, listed in `module.json`. |
| `screenshot.png` | Optional: how the stage looks mid-question; the pack editor shows it with the cell. |

Nothing outside the folder loads: no CDNs, no fonts from the web, no `fetch`. 10 MB at most.

## Making one

1. Use this repo as a template («Use this template» on GitHub), named `svoyak-module-<name>`.
2. In the game's pack editor, «Створити модуль» copies the prompt for any AI chat — the whole
   API and rules. Describe the idea there, or change this module by hand.
3. Test it: pack editor → «Тест модуля» → drop this folder (or a `.zip` of it). Problems come
   back as text to paste into the chat. Play it as the host, either player and the TV.

## Releasing

Bump `version` in `module.json`, tag the commit `v<version>`, and add the topic
`svoyak-module` to the repo so it can be found.

## Licence

MIT, as the game.
