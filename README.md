# The Funniest One-Line Excuse for Being Late

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/aangerk/late-excuse-120-20261211/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/aangerk/late-excuse-120-20261211/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

One line — the funniest excuse for being late. See the bounty:
https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010

## The entry

> I stopped to let a funeral procession pass and it felt rude to overtake the dead, so I let them go first.

105 characters, one line, no trailing newline. The joke is dry and specific —
treating deference to the dead as a traffic decision, not a generic
"traffic was bad" template.

## The program (`main.ts`)

Writes the fixed excuse string to `/output/entry.txt`. Node 22 standard
library only (`node:fs`), no network, no randomness, no clock — the output
is byte-identical on every run.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see LICENSE.
