---
title: How to Add Score in Scratch
description: "Give the Scratch Cat one point per coin in Coin Rush. Use the arrow keys to run across the grass, collect gold coins, and reset the score with the green flag."
---

# How to Add Score in Scratch

Open with the Scratch Cat running along the grass, collecting a gold coin, and **Score** jumping from **0 → 1**.

Open [Coin Rush](project.sb3) in Scratch and click the green flag. Use **←** and **→** to run along the grass. Hold **→** for the first coin. Each pickup gives you one point, plays a chime, flashes a sparkle, and moves the coin to a new spot along the grass. Click the green flag again to reset the score and starting positions.

## Add score in three steps

1. Open **Variables**, click **Make a Variable**, and name it **Score**. Select **For all sprites** and tick its checkbox to show it on the stage.
2. On the **Stage**, snap **set Score to 0** under **when green flag clicked**.
3. On the **Coin**, put **change Score by 1** inside the pickup condition. It checks **touching Sprite1?**. Switch to **Sparkle** briefly, then move the coin away and switch back to **Face**.

Collect a coin, then click the green flag again to show the score reset. The same two scoring rules apply in other game engines.

## Video description

Learn how to add score in Scratch with a simple coin collector starring the Scratch Cat. This Scratch score tutorial shows how to create a Score variable, reset it when the game starts, and award one point per coin.

## Tutorial recording

[Gameplay replay](gameplay-replay.json) uses the predictable-coin copy for capture so the cat can follow a repeatable route. Open `project.sb3` for ordinary play with random respawns.

[Sprite design](sprite-design.json) reuses the original Coin drawing steps. Pass `--setup-sprite Coin` with `--sprite-setup` to record the drawing in Scratch Paint. The finished Scratch project includes both the Face and Sparkle costumes.

## Narrated preview

[The timestamped script](narration.txt) follows the upload-based Studio preview. The code narration is tied to block IDs in [subtitle.json](subtitle.json), so it follows the blocks when preview timing changes. Studio uses [n1.mp3](n1.mp3) and [n2.mp3](n2.mp3) for this cut. Their cue ranges are in [recorded-narration.json](recorded-narration.json). [narration.mp3](narration.mp3) is the earlier Paint walkthrough recording.

Rebuild the upload-based preview with the same block timing.

```sh
npm run preview -- --input projects/coin-rush/project.sb3 \
  --with--build-sprite --with-block-source --with-tempo --with-focus-scroll \
  --hide-narrator --with-outro-screen --cond-new-lines --block-duration 1.5
```

## YouTube Video

**Title**

How to Add Score in Scratch | Coin Collector Game Tutorial

**Description**

How do you give the Scratch Cat exactly one point per coin? In this tutorial, we’ll build Coin Rush, a game where you use the arrow keys to run across the grass and collect gold coins.

You’ll create a `Score` variable for all sprites, add one point when the cat touches a coin, and reset the score when you click the green flag. We’ll also play a pickup sound, flash a sparkle, and move the coin far enough away that the cat can’t collect it twice in a row without moving.

**Download the backdrop, costumes, and sounds:** https://basir.github.io/scratch/add-score/add-score.zip

**Chapters**

0:00 Preview Coin Rush and get the project files  
0:10 Upload the backdrop and background music  
0:23 Add the Coin sprite, Sparkle costume, and pickup sound  
0:47 Move the cat with the arrow keys and set stage limits  
1:21 Detect when the cat touches the coin  
1:35 Create the Score variable and award one point per coin  
1:56 Reset the score and loop the music  
2:09 Play Coin Rush and test the score

**Hashtags**

#ScratchCoding #ScratchTutorial #ScratchCat #ScratchVariables #CoinCollector #GameDevelopment #CodingForKids
