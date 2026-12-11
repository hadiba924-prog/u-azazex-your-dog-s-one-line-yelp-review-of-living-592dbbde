# Your Dog's One-Line Yelp Review of Living With You

[![make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hadiba924-prog/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hadiba924-prog/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A one-line Yelp review of living with his owner, written from the dog's point
of view: a rating, a complaint, and the reason he keeps coming back.

The line (177 characters):

> 3 stars: He named the bathroom spider Gerald and forbids me to eat him; Gerald pays no rent, but the man reads aloud nightly and I guard the story from the bath mat, so I renew.

## Run

Requires Node.js 22 (standard library only, no dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`)
as UTF-8 with no trailing newline. The program validates that the entry is
1-199 code points, a single line, and not whitespace-only, then verifies the
written file byte-for-byte by reading it back.

## Why this line

The joke is pinned to one household: a named bathroom spider the dog is
forbidden to eat, a nightly read-aloud ritual, and a bath-mat guard post.
The complaint (Gerald pays no rent) and the reason to stay (guarding the
story) both come from how a dog actually reasons about his home — territory,
routine, and who is allowed to eat whom — while the star rating and the
renewal verdict keep the Yelp-review shape without burying the joke.

## License

MIT — see [LICENSE](LICENSE).
