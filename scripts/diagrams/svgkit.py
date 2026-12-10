"""Small helpers for drawing the portfolio's diagrams at a given width.

Matches the style of the existing diagrams in src/visuals: DM Sans, ink #1c1c1e,
yellow #f4e7a1 for what I designed, grey #f0f0f2 for external, D badges for decisions.
"""

INK = "#1c1c1e"
BODY = "#3a3a3d"
MUTE = "#6b6b70"
YELLOW = "#f4e7a1"
GREY = "#f0f0f2"
RULE = "#e2e2e6"


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def tw(text, size, weight=400):
    """Rough width of a line of DM Sans text."""
    k = 0.555 if weight >= 600 else 0.525
    narrow = sum(1 for c in text if c in "il.,:;'’|!()[] -")
    wide = sum(1 for c in text if c in "mwMW£@")
    return size * (k * (len(text) - narrow - wide) + 0.3 * narrow + 0.8 * wide)


def wrap(text, width, size, weight=400):
    words, lines, cur = text.split(" "), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if cur and tw(trial, size, weight) > width:
            lines.append(cur)
            cur = w
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


class SVG:
    def __init__(self, width):
        self.w = width
        self.parts = []
        self.labels = []  # drawn last, so their white halo sits over any line they cross

    def add(self, s):
        self.parts.append(s)

    def text(self, x, y, s, size=12, weight=400, fill=INK, anchor="start", halo=False):
        h = ' paint-order="stroke" stroke="#fff" stroke-width="4"' if halo else ""
        (self.labels if halo else self.parts).append(
            f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{esc(s)}</text>'
        )

    def lines(self, x, y, lines, size=12, weight=400, fill=BODY, anchor="start", lh=None, halo=False):
        lh = lh or round(size * 1.33, 1)
        for i, l in enumerate(lines):
            self.text(x, y + i * lh, l, size, weight, fill, anchor, halo)
        return y + (len(lines) - 1) * lh

    def rect(self, x, y, w, h, fill="#fff", rx=4, stroke=INK, sw=1.25, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}"{s}{d}/>')

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1):
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, dash=None, arrow=True, both=False):
        dd = f' stroke-dasharray="{dash}"' if dash else ""
        m = ' marker-end="url(#a)"' if arrow else ""
        m += ' marker-start="url(#b)"' if both else ""
        self.add(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="1.25"{dd}{m}/>')

    def badge(self, x, y, label):
        self.rect(x, y, 28, 20, fill=INK, rx=10, stroke=None)
        self.text(x + 14, y + 14, label, 11, 700, "#fff", "middle")

    def box(self, x, y, w, title, tech, body, fill=YELLOW, rx=4, size=12, tsize=14, minh=0):
        """A titled container box. Returns its height."""
        inner = w - 16
        tl = wrap(title, inner, tsize, 700)
        te = wrap(tech, inner, 10.5) if tech else []
        bl = []
        for para in body:
            bl += wrap(para, inner, size)
        h = 22 + (len(tl) - 1) * 17 + (len(te) * 14) + (8 + len(bl) * round(size * 1.33, 1) if bl else 0) + 14
        h = max(h, minh)
        self.rect(x, y, w, h, fill=fill, rx=rx)
        cx = x + w / 2
        yy = self.lines(cx, y + 22, tl, tsize, 700, INK, "middle", 17)
        if te:
            yy = self.lines(cx, yy + 16, te, 10.5, 400, MUTE, "middle", 14)
        if bl:
            self.lines(cx, yy + 6 + round(size * 1.33, 1), bl, size, 400, BODY, "middle")
        return h

    def render(self, top, height, title_lines, marker, title_size=13.5):
        """marker: an id unique on the page. Several versions of a diagram sit in the page at once,
        and a marker inside a hidden version would hide the arrowheads of the visible one."""
        head = (
            f'<svg viewBox="-2 {top} {self.w + 4} {height + 2}" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif">'
            f'<defs><marker id="{marker}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
            f'<path d="M0 0L10 5L0 10z" fill="{INK}"/></marker>'
            f'<marker id="{marker}b" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
            f'<path d="M10 0L0 5L10 10z" fill="{INK}"/></marker></defs>'
        )
        t = "".join(
            f'<text x="0" y="{top + 20 + i * 18}" font-size="{title_size}" font-weight="700" fill="{INK}">{esc(l)}</text>'
            for i, l in enumerate(title_lines)
        )
        body = ("".join(self.parts) + "".join(self.labels)).replace("url(#a)", f"url(#{marker})").replace("url(#b)", f"url(#{marker}b)")
        # Leave out attributes that only restate SVG defaults, to keep the inlined pages small.
        body = body.replace(' font-weight="400"', "").replace(' text-anchor="start"', "")
        return head + t + body + "</svg>"


GREEN = "#cdeec2"
LILAC = "#d7d1fb"
PEACH = "#fbd0b5"
SKY = "#c4e6f3"


def lh(size):
    return round(size * 1.33, 1)


def tbox(s, x, y, w, text, fill="#fff", minh=0, size=12, weight=500, rx=6, pad=10, dash=None):
    """A box with centred, wrapped text. Returns its height."""
    ls = []
    for part in text.split("\n"):
        ls += wrap(part, w - 2 * pad, size, weight)
    natural = 2 * pad + 6 + len(ls) * lh(size)
    h = max(minh, natural)
    s.rect(x, y, w, h, fill=fill, rx=rx, dash=dash)
    first = y + h / 2 - (len(ls) - 1) * lh(size) / 2 + size * 0.36
    s.lines(x + w / 2, first, ls, size, weight, INK, "middle", lh(size))
    return h


def tbox_h(w, text, size=12, weight=500, pad=10):
    ls = []
    for part in text.split("\n"):
        ls += wrap(part, w - 2 * pad, size, weight)
    return 2 * pad + 6 + len(ls) * lh(size)


def person(s, x, y, w, title, tech, body, tsize=14, fill="#fff"):
    """C4 person: a head and a rounded box. Returns total height from y (top of the head)."""
    s.add(f'<circle cx="{x + w / 2:.1f}" cy="{y + 13:.1f}" r="13" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
    h = s.box(x, y + 24, w, title, tech, body, fill=fill, rx=14, tsize=tsize)
    return 24 + h


def alabel(s, x, y, rows, anchor="start"):
    for i, (t, w) in enumerate(rows):
        s.text(x, y + i * 14, t, 11, 600 if w else 400, INK if w else MUTE, anchor, halo=True)


def decisions(s, y, W, heading, items, cols, badge_w=28):
    """The 'Product decisions' or 'What I owned' list under a diagram. Returns the new y."""
    s.line(0, y, W, y, stroke=RULE)
    y += 24
    s.text(0, y, heading, 12.5, 700)
    y += 22
    gap = 24
    colw = (W - (cols - 1) * gap) / cols
    row_h = 0
    for i, (d, head, body) in enumerate(items):
        c = i % cols
        if c == 0 and i:
            y += row_h + 18
            row_h = 0
        x = c * (colw + gap)
        s.rect(x, y, badge_w, 20, fill=INK, rx=10, stroke=None)
        s.text(x + badge_w / 2, y + 14, d, 11, 700, "#fff", "middle")
        hl = wrap(head, colw - badge_w - 8, 12.5, 700)
        s.lines(x + badge_w + 8, y + 14, hl, 12.5, 700, INK, lh=16)
        bl = wrap(body, colw, 11.5)
        s.lines(x, y + 14 + len(hl) * 16 + 8, bl, 11.5, 400, BODY, lh=15.5)
        row_h = max(row_h, 14 + len(hl) * 16 + 8 + (len(bl) - 1) * 15.5)
    return y + row_h + 26


def key(s, y, W, items):
    """items: (kind, label, fill). kind: box, boundary, flow, loop, both, diamond, start, end. Returns the last baseline."""
    s.line(0, y, W, y, stroke=RULE)
    y += 24
    s.text(0, y, "Key", 11.5, 700)
    x = 40
    for kind, label, fill in items:
        sw = {"box": 30, "boundary": 30, "flow": 32, "loop": 32, "both": 32, "diamond": 20, "start": 20, "end": 20}[kind]
        need = sw + tw(label, 11.5) + 22
        if x + need > W:
            x, y = 40, y + 24
        if kind == "box":
            s.rect(x, y - 12, 22, 16, fill=fill)
        elif kind == "boundary":
            s.rect(x, y - 12, 22, 16, fill="none", dash="6 4")
        elif kind == "diamond":
            s.add(f'<path d="M{x + 7} {y - 12} L{x + 14} {y - 4} L{x + 7} {y + 4} L{x} {y - 4} Z" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
        elif kind == "start":
            s.add(f'<circle cx="{x + 7}" cy="{y - 4}" r="6" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
        elif kind == "end":
            s.add(f'<circle cx="{x + 7}" cy="{y - 4}" r="6" fill="none" stroke="{INK}" stroke-width="2.5"/>')
        else:
            s.path(f"M{x} {y - 4} L{x + 24} {y - 4}", dash="5 4" if kind == "loop" else None)
        s.text(x + sw, y, label, 11.5, 400, BODY)
        x += need
    return y
