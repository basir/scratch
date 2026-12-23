---
scratchId: 1453646232
---
# Space Survival

Fly with WASD and aim with the mouse. The ship fires automatically. Line up enemies to pierce several with one shot. You start with five lives and lose one per collision.

| Enemy | Hits | Points | Reward |
|---|---:|---:|---|
| Red circle | 1 | 1 | One chance in six of a heart when hurt |
| Purple hexagon | 1 | 3 | Always drops a diamond |

At 10 points, each new enemy has a 20% chance of being an elite. Elites move twice as fast as regular hunters. Both disappear on the first hit. Fly over a mint diamond to fire rapidly for five seconds. Another diamond restarts the timer. Pink hearts restore one life, up to five. Pickups last about eight seconds at 30 frames per second.

## Teaching order

1. **Player and Stars** — Keep the ship centered. D moves the world left. Apply the same idea to the other keys and multiply each scroll speed by 0.8 for friction. The star pattern repeats every 240 by 180 pixels.
2. **Bullet** — Make a clone, aim once, fly to the edge. Wait Fire Delay seconds between shots. Start at 0.18 seconds.
3. **Enemy** — Red hunters move 2 steps and purple elites move 4. On contact with a bolt, award Speed minus 1 points and switch to Burst. The spawn delay falls as Score rises.
4. **Pickups** — Reuse the defeated clone. Speed 4 identifies an elite even after its costume changes. Keep Drop X and Drop Y private to the clone so it remembers where the pickup is when it goes off screen.
5. **Stage** — Diamonds broadcast Rapid fire. The Stage sets Fire Delay to 0.06 seconds, waits five seconds and restores 0.18. Receiving the same message again restarts that script. The green flag resets the round and keeps the session record.
