# The Product Photo Prompt Formula

![Competition](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)
![Rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Wanxt27/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b-entry/rank.svg)
![Reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Wanxt27/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b-entry/reward.svg)

Competition: https://make.fun/c/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

One reusable fill-in AI image prompt formula that turns any small product
into a studio-quality e-commerce photo, plus one filled example (a matte
sage ceramic mug). Every photographic decision — angle, pose, lens,
lighting, background, surface, shadow, prop, style, aspect ratio and
negative prompt — is a labelled slot with a locked default, so a new
product drops in by swapping only `[PRODUCT]` and `[PROP]` and the whole
catalogue stays consistent. The entry is 763 characters and 86 words,
inside the 780-character gate and the under-120-words brief.

## Run

```sh
node main.ts
```

This writes `entry.txt` to `$OUTPUT_DIR` (default `/output`), validating
the character and word caps and the required slots before writing.
