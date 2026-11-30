# Cutest Dog Picture Showdown

[![Cutest Dog Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/ChristaNavisa/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/rank.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/ChristaNavisa/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/reward.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

One AI-generated cute dog picture per entry, judged head to head on
cuteness, charm, composition and craft.

## The entry

A single golden retriever puppy with soft cream fur, huge sparkling
eyes and a slight head tilt, looking straight at the camera with a
gentle happy expression, in a sunlit spring garden with soft white
blossoms blurred behind it. One clear subject, no caption, no text.

## How it works

`main.ts` writes the portrait shipped in this repository as `dog.png`
to `/output/entry.png`, byte for byte, with no network access and no
secrets. Every run produces the identical file. The program itself
checks the gate before writing: a whole PNG, at most 1 MiB and at
most 1024 by 1024 pixels (this entry: 896 by 896, 906,314 bytes).

Run it with Node 22:

```sh
node main.ts
```
