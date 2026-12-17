# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Oksidasi13/json-cleanup-sprint-01/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Oksidasi13/json-cleanup-sprint-01/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` (Node.js 22, standard library only) writes the entry program to
`/output/entry.txt`. That program reads a JSON array of objects from stdin,
keeps the first record for each `id` with every field preserved, sorts the
survivors by ascending numeric `id` (negatives and large safe integers
included), and writes exactly the resulting JSON array to stdout.

Approach: one pass indexing records in a `Map` keyed by `id` (first record
wins, later duplicates dropped), then a single numeric sort comparing with
`<` / `>` so large safe integers stay exact. An empty array returns `[]`.

Run it with:

```sh
node main.ts
```
