"""Column (576) and phone (310) versions of the build-vs-buy decision matrix."""
from svgkit import SVG, wrap, tw, INK, BODY, MUTE, YELLOW

TITLE = "Decision matrix: buy a social-listening tool or build a scoped MVP"
ROWS = [
    ("Cost", "Quoted at £35K a year", "Capped running costs, on the data platform I already ran"),
    ("Scope", "Covered far more than Comms needed", "Five sources, chosen in discovery"),
    ("Labels", "Generic", "Specific to Polkadot, with a searchable history"),
    ("Commitment", "A full tool, paid for before knowing if it’s used", "A scoped MVP for two people, to test use first"),
]
FOOT = ("Seven months on", "Five teams read it every morning and the £35K-a-year subscription was never needed.")
S = 12.5
LH = 17


def column(W=576):
    """Three columns, text wrapped: for the 680px reading column on desktop."""
    s = SVG(W)
    lab, bx, dx = 0, 108, 338  # label, buy, build x
    bw, dw = dx - bx - 16, W - dx - 14
    title = wrap(TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    y0 = 8
    rows = []
    for label, buy, build in ROWS:
        b, d = wrap(buy, bw, S), wrap(build, dw, S, 500)
        rows.append((label, b, d, max(len(b), len(d))))
    head_h = 58
    body_h = sum(22 + n * LH + 4 for *_, n in rows)
    s.rect(dx - 14, y0, W - dx + 14, head_h + body_h, fill=YELLOW, rx=0, stroke=None)
    s.text(bx, y0 + 26, "Buy", 15, 700)
    s.text(bx, y0 + 44, "commercial social-listening tool", 12, 400, MUTE)
    s.text(dx, y0 + 26, "Build", 15, 700)
    s.text(dx, y0 + 44, "scoped MVP", 12, 400, MUTE)
    s.rect(W - 98, y0 + 12, 84, 22, fill=INK, rx=11, stroke=None)
    s.text(W - 56, y0 + 27, "My decision", 10.5, 700, "#fff", "middle")
    y = y0 + head_h
    s.line(0, y, W, y, sw=1.25)
    for i, (label, b, d, n) in enumerate(rows):
        ty = y + 26
        s.text(lab, ty, label, S, 700)
        s.lines(bx, ty, b, S, 400, BODY, lh=LH)
        s.lines(dx, ty, d, S, 500, INK, lh=LH)
        y += 22 + n * LH + 4
        s.line(0, y, W, y, sw=1.25 if i == len(rows) - 1 else 0.6)
    s.line(bx - 12, y0, bx - 12, y, stroke="#d0d0d4")
    fy = y + 28
    s.text(0, fy, FOOT[0], S, 700)
    last = s.lines(0, fy + 20, wrap(FOOT[1], W, S), S, 400, BODY, lh=LH)
    return s.render(-top, top + last + 8, title, "bvb-col")


def phone(W=310):
    """Stacked rows: each criterion becomes a heading with Buy and Build side by side (NN/g: two columns fit for wordy content)."""
    s = SVG(W)
    g = 12
    cw = (W - g) / 2
    bx, dx = 0, cw + g
    title = wrap(TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    y0 = 8
    rows = []
    for label, buy, build in ROWS:
        b, d = wrap(buy, cw - 10, S), wrap(build, cw - 20, S, 500)
        rows.append((label, b, d, max(len(b), len(d))))
    buy_sub = wrap("commercial social-listening tool", cw - 4, 12)
    head_h = 40 + len(buy_sub) * 15 + 30
    # The yellow sits behind the Build cells only, so each criterion reads as a white label across
    # both columns and the Build text starts level with the Buy text.
    s.rect(dx - 8, y0, W - dx + 8, head_h, fill=YELLOW, rx=0, stroke=None)
    s.text(bx, y0 + 24, "Buy", 15, 700)
    s.lines(bx, y0 + 42, buy_sub, 12, 400, MUTE, lh=15)
    s.text(dx, y0 + 24, "Build", 15, 700)
    s.text(dx, y0 + 42, "scoped MVP", 12, 400, MUTE)
    s.rect(dx, y0 + 54, 84, 22, fill=INK, rx=11, stroke=None)
    s.text(dx + 42, y0 + 69, "My decision", 10.5, 700, "#fff", "middle")
    y = y0 + head_h
    s.line(0, y, W, y, sw=1.25)
    for i, (label, b, d, n) in enumerate(rows):
        h = 58 + (n - 1) * LH
        s.text(0, y + 22, label, S, 700)
        s.rect(dx - 8, y + 30, W - dx + 8, h - 30, fill=YELLOW, rx=0, stroke=None)
        s.lines(bx, y + 46, b, S, 400, BODY, lh=LH)
        s.lines(dx, y + 46, d, S, 500, INK, lh=LH)
        y += h
        s.line(0, y, W, y, sw=1.25 if i == len(rows) - 1 else 0.6)
    fy = y + 28
    s.text(0, fy, FOOT[0], S, 700)
    last = s.lines(0, fy + 20, wrap(FOOT[1], W, S), S, 400, BODY, lh=LH)
    return s.render(-top, top + last + 8, title, "bvb-phone")


def build(out):
    open(f"{out}/build-vs-buy-col.svg", "w").write(column())
    open(f"{out}/build-vs-buy-phone.svg", "w").write(phone())
