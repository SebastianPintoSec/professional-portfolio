"""Create deterministic, metadata-free public copies from private source images.

The crop boxes remove phone UI, social-media overlays and unrelated black bars.
Originals remain untouched and ignored by Git.
"""

from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "images"

ASSETS = (
    {
        "source": "WhatsApp Image 2026-11-21 at 15.13.57 (1).jpeg",
        "expected_size": (387, 512),
        "crop": (6, 0, 381, 500),
        "output": "sebastian-pinto-portrait.webp",
        "quality": 88,
    },
    {
        "source": "WhatsApp Image 2026-11-27 at 14.57.52.jpeg",
        "expected_size": (579, 1280),
        "crop": (0, 160, 470, 835),
        "output": "field-lollapalooza-rack.webp",
        "quality": 84,
    },
    {
        "source": "WhatsApp Image 2026-11-27 at 14.57.53.jpeg",
        "expected_size": (579, 1280),
        "crop": (0, 310, 520, 970),
        "output": "field-network-cabinet.webp",
        "quality": 84,
    },
    {
        "source": "WhatsApp Image 2026-11-27 at 14.57.59.jpeg",
        "expected_size": (579, 1280),
        "crop": (0, 300, 579, 980),
        "output": "field-santiago-2023.webp",
        "quality": 84,
    },
    {
        "source": "WhatsApp Image 2026-11-27 at 14.58.00.jpeg",
        "expected_size": (579, 1280),
        "crop": (0, 425, 579, 855),
        "output": "field-event-operations.webp",
        "quality": 84,
    },
)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for asset in ASSETS:
        source = ROOT / asset["source"]
        if not source.exists():
            raise FileNotFoundError(f"Missing private source: {source.name}")

        with Image.open(source) as image:
            if image.size != asset["expected_size"]:
                raise ValueError(
                    f"Unexpected dimensions for {source.name}: "
                    f"{image.size}, expected {asset['expected_size']}"
                )

            public_copy = image.convert("RGB").crop(asset["crop"])
            destination = OUTPUT / asset["output"]
            public_copy.save(
                destination,
                "WEBP",
                quality=asset["quality"],
                method=6,
            )
            print(f"{destination.relative_to(ROOT)}|{public_copy.width}x{public_copy.height}")


if __name__ == "__main__":
    main()
