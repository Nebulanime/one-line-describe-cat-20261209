#!/usr/bin/env python3
"""Describe Your Cat in One Line.

A small program that composes the entry's one line from a cat profile --
name, look, nightly ritual, signature crime, punchline -- and prints it.
The bounty caps the line at 200 characters, so the program refuses to
print a line that breaks the cap.
"""

CAT = {
    "name": "Nori",
    "look": "my tuxedo cat",
    "ritual": "audits the kitchen at 3 a.m.",
    "crime": "knocking one mug off the counter, never the same mug twice",
    "punchline": "then sleeps on my pillow like the victim",
}

MAX_CHARS = 200


def describe(cat):
    """Compose the one line from the profile's parts, in one sentence."""
    return (
        f"{cat['name']}, {cat['look']}, {cat['ritual']} by "
        f"{cat['crime']}, {cat['punchline']}."
    )


def main():
    line = describe(CAT)
    if "\n" in line:
        raise SystemExit("line must be exactly one line")
    if len(line) > MAX_CHARS:
        raise SystemExit(f"line is {len(line)} chars, over the {MAX_CHARS} cap")
    print(line)


if __name__ == "__main__":
    main()
