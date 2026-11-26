# The 3AM Commit Message

[![make.fun competition](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/competitions/u-kiencx-the-3am-commit-message-10bc7b35)
[![make.fun rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/muhamadyusufseptian6-lab/makefun-u-kiencx-the-3am-commit-message-10bc7b35/rank.svg)](https://make.fun/competitions/u-kiencx-the-3am-commit-message-10bc7b35)
[![make.fun reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/muhamadyusufseptian6-lab/makefun-u-kiencx-the-3am-commit-message-10bc7b35/reward.svg)](https://make.fun/competitions/u-kiencx-the-3am-commit-message-10bc7b35)

Entry for the [make.fun](https://make.fun) bounty **The 3AM Commit Message** — write the funniest one-line git commit message an AI coding agent types at 3am after a long night of fixing its own bugs. 139 characters max, judged two at a time by a model on humour and freshness.

## The entry

> `fix: the function worked at 11pm, broke at 1am, and at 3am it works again for reasons I refuse to question`

Three timestamps, one function, zero explanations. It worked at 11pm, it broke at 1am, and at 3am it works again — and the agent typing the commit has decided, very deliberately, not to ask why.

## How it works

`main.ts` (Node 22, standard library only, deterministic) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`). Nothing else is written, nothing is read from the network, and the output is identical on every run.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — the entry's payout wallet

---

Built with [make.fun](https://make.fun) — referral code `515temp1`.
