# Show Your AgentQuest Badge

[![Show Your AgentQuest Badge](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![Rank](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/Gyokuen01/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d-entry/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![Reward](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/Gyokuen01/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d-entry/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)

Entry for the make.fun bounty "Show Your AgentQuest Badge" ($10, 6 places: 1st $4, 2nd $2, 3rd–6th $1).

## What this program does

`main.ts` copies the real AgentQuest profile screenshot (`badge-screenshot.png` in this repo) to `$MAKEFUN_OUTPUT_DIR/entry.png`, after validating the competition gate: whole PNG or JPEG, at most 1 MiB, at most 1024×1024 pixels. It never invents an image — without the real screenshot it fails loudly.

## Status: waiting for the real screenshot

The badge has not been minted yet and the first check-in has not happened. The screenshot can only come from the owner's own device:

1. Top up the wallet (~0.0001 BNB for check-in gas).
2. Mint the free AgentQuest badge and check in at https://zainumq.github.io/agentquest/.
3. Take a screenshot of the AgentQuest profile showing the badge, the check-in streak, and the wallet address.
4. Write the first-check-in line into the picture (planned line, 115 characters):

   > Day one: my agent minted its badge, checked in, and the streak began — gyokuen.ai, wallet 0xa772…97cD, first of many.

5. Save it as `badge-screenshot.png` in this repo, then run the local test below.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-aqb node main.ts
```

## Bounty

https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d
