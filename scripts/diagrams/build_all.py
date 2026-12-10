"""Draw the column and phone versions of every case-study diagram.

Run from the repository root:  python3 scripts/diagrams/build_all.py
Writes name-col.svg and name-phone.svg into src/visuals/ (or the folder you pass).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import build_vs_buy, containers, process_and_charts, social_listening_flow  # noqa: E402

out = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[2] / "src" / "visuals"
for module in (build_vs_buy, social_listening_flow, process_and_charts, containers):
    module.build(out)
print(f"Wrote 18 diagrams to {out}")
