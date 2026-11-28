"""Fetch YouTube channel stats and save them to data/youtube-stats.json.

Run daily by .github/workflows/update-youtube-stats.yml. Uses only the
Python standard library, so no API key or installs are needed.
"""

import json
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

CHANNEL_ID = "UCFbgygybsy0tKYdBCyhydMw"
OUT_FILE = Path(__file__).resolve().parents[2] / "data" / "youtube-stats.json"


def fetch_page() -> str:
    req = urllib.request.Request(
        f"https://www.youtube.com/channel/{CHANNEL_ID}/about",
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
            "(KHTML, like Gecko) Chrome/130 Safari/537.36",
            "Accept-Language": "en-US,en;q=0.9",
            # Skip the EU cookie-consent interstitial
            "Cookie": "CONSENT=YES+1; SOCS=CAI",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def grab(html: str, key: str) -> str:
    m = re.search(rf'"{key}":"([^"]+)"', html)
    if not m:
        raise ValueError(f"Could not find {key} on the YouTube page")
    return m.group(1).split(" ")[0]  # "97,584 views" -> "97,584"


def compact(value: str) -> str:
    """'97,584' -> '97.6K', '1,234,567' -> '1.2M'. Already-short values ('1.2K') pass through."""
    digits = value.replace(",", "")
    if not digits.isdigit():
        return value
    n = int(digits)
    for limit, suffix in ((1_000_000_000, "B"), (1_000_000, "M"), (1_000, "K")):
        if n >= limit:
            return f"{n / limit:.1f}".rstrip("0").rstrip(".") + suffix
    return str(n)


def main() -> int:
    html = fetch_page()
    stats = {
        "subscribers": compact(grab(html, "subscriberCountText")),
        "views": compact(grab(html, "viewCountText")),
        "videos": compact(grab(html, "videoCountText")),
    }

    old = {}
    if OUT_FILE.exists():
        old = json.loads(OUT_FILE.read_text(encoding="utf-8"))
    if {k: old.get(k) for k in stats} == stats:
        print("No change:", stats)
        return 0

    stats["updated"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    OUT_FILE.parent.mkdir(exist_ok=True)
    OUT_FILE.write_text(json.dumps(stats, indent=2) + "\n", encoding="utf-8")
    print("Updated:", stats)
    return 0


if __name__ == "__main__":
    sys.exit(main())
