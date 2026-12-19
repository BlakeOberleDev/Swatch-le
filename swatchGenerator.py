from pathlib import Path
import random


def main():
    output_path = Path(__file__).with_name("rgb_values.txt")
    rgb_values = [
        f"[{random.randint(0, 255)}, {random.randint(0, 255)}, {random.randint(0, 255)}]"
        for _ in range(800)
    ]
    output_path.write_text("\n".join(rgb_values) + "\n", encoding="utf-8")
    print(f"Wrote 800 RGB values to {output_path}")


if __name__ == "__main__":
    main()