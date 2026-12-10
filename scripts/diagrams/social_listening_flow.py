"""Column (576) and phone (310) versions of the social-listening data flow diagram."""
from svgkit import SVG, wrap, tw, INK, BODY, MUTE, YELLOW, GREY, RULE

TITLE = "Data flow diagram: the AI social-listening product"
SOURCES = ["Polkadot Forum", "Reddit", "Google News", "Stack Overflow", "X"]
DECISIONS = [
    ("D1", "Five sources, chosen in discovery", "Left out Quora and 4chan, where scraping breaks often and adult content would make us liable."),
    ("D2", "Privacy by design", "People can search by topic but never by author, so the product can’t follow individuals."),
    ("D3", "Costs that don’t grow with use", "Each post is labelled once, when it’s collected, with daily caps on AI and X spend."),
    ("D4", "Evaluation built into the product", "I rewrote the prompt from flagged posts and compared labels on stored posts before switching."),
]
KEY = [("yellow", "Designed and built by me"), ("grey", "External source"), ("boundary", "System boundary"), ("flow", "Data flow"), ("loop", "Feedback loop")]


def arrow_label(s, x, y, lines, anchor="start"):
    for i, (t, w, f) in enumerate(lines):
        s.text(x, y + i * 14, t, 11, w, f, anchor, halo=True)


def build_one(W, gap, lane, pills_cols, dec_cols, marker, tsize=14):
    s = SVG(W)
    title = wrap(TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    cw = (W - 2 * lane - gap) / 2
    lx, rx = lane, lane + cw + gap
    # Row 0: public sources (left) and the five teams (right)
    y = 12
    pill_w = (cw - 16 - (pills_cols - 1) * 8) / pills_cols
    rows = -(-len(SOURCES) // pills_cols)
    hs = 58 + rows * 34
    s.rect(lx, y, cw, hs, fill="#fff")
    s.text(lx + cw / 2, y + 22, "Public sources", tsize, 700, INK, "middle")
    s.text(lx + cw / 2, y + 38, "[External]", 10.5, 400, MUTE, "middle")
    for i, p in enumerate(SOURCES):
        r, c = divmod(i, pills_cols)
        px, py = lx + 8 + c * (pill_w + 8), y + 50 + r * 34
        s.rect(px, py, pill_w, 26, fill=GREY, rx=13, sw=1)
        s.text(px + pill_w / 2, py + 17.5, p, 11.5, 500, INK, "middle")
    s.badge(lx - 6, y - 10, "D1")
    ty = y + 14
    s.add(f'<circle cx="{rx + cw / 2:.1f}" cy="{ty:.1f}" r="13" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
    th = s.box(rx, ty + 11, cw, "Five teams", "[Person]", ["Including Comms, Legal, DevEx, and Chief of Staff"], fill="#fff", rx=14, tsize=tsize)
    teams_bottom = ty + 11 + th
    # System boundary
    by = max(y + hs, teams_bottom) + 56
    r1 = by + 22
    dp_h = s_h = 0
    # Row 1: data platform (a cylinder) and the search app
    dp_lines = wrap("History of posts, labels, and prompt versions", cw - 20, 12)
    dp_h = 70 + len(dp_lines) * 16 + 6
    x0, x1 = lx, lx + cw
    s.add(f'<path d="M{x0} {r1 + 8} V{r1 + dp_h} A{cw / 2:.1f} 8 0 0 0 {x1} {r1 + dp_h} V{r1 + 8}" fill="{YELLOW}" stroke="{INK}" stroke-width="1.25"/>')
    s.add(f'<ellipse cx="{x0 + cw / 2:.1f}" cy="{r1 + 8}" rx="{cw / 2:.1f}" ry="8" fill="{YELLOW}" stroke="{INK}" stroke-width="1.25"/>')
    s.text(x0 + cw / 2, r1 + 38, "Data platform", tsize, 700, INK, "middle")
    tech = wrap("[Datastore: BigQuery]", cw - 12, 10.5)
    yy = s.lines(x0 + cw / 2, r1 + 54, tech, 10.5, 400, MUTE, "middle", 14)
    s.lines(x0 + cw / 2, yy + 20, dp_lines, 12, 400, BODY, "middle", 16)
    app_w = cw
    sa_h = s.box(rx, r1 + 8, app_w, "Search app", "[Next.js on Cloud Run]", ["Behind Google sign-in. Search by topic but never by author."], tsize=tsize)
    s.badge(rx - 14, r1 - 2, "D2")
    row1_bottom = max(r1 + dp_h + 8, r1 + 8 + sa_h)
    # Arrow 1: sources to data platform
    ax = lx + 30
    s.path(f"M{ax} {y + hs} L{ax} {r1 - 2}")
    arrow_label(s, ax + 8, y + hs + 22, [("1. Collects", 600, INK), ("[spend caps on X]", 400, MUTE)])
    # Arrow 6: teams to search app
    tx = rx + cw / 2
    s.path(f"M{tx} {teams_bottom} L{tx} {r1 + 6}")
    arrow_label(s, tx + 8, teams_bottom + 30, [("6. Search", 600, INK)])
    # Arrow 5: data platform to search app
    ay5 = r1 + 30 + (row1_bottom - r1 - 30) / 2
    s.path(f"M{lx + cw} {ay5} L{rx - 2} {ay5}")
    arrow_label(s, lx + cw + gap / 2, ay5 - 22, [("5. Labelled", 600, INK), ("posts", 600, INK)], "middle")
    # Row 2: keyword rules (left), narrower to leave a lane for arrow 4
    kw = cw - 26
    r2 = row1_bottom + 46
    kr_h = s.box(lx, r2, kw, "Keyword rules", "[Boolean filters]", ["Stop obvious collisions before the model"], tsize=tsize)
    s.path(f"M{lx + 24} {r1 + dp_h + 8} L{lx + 24} {r2 - 2}")
    arrow_label(s, lx + 32, r1 + dp_h + 34, [("2. New posts", 600, INK)])
    # Row 3: labelling (left) and prompt revision (right)
    r3 = r2 + kr_h + 46
    lb_h = s.box(lx, r3, cw, "Labelling", "[Gemini on Vertex AI]", ["Labels each post once with a confidence marker and its prompt version"], tsize=tsize)
    s.badge(lx + cw - 22, r3 - 10, "D3")
    s.path(f"M{lx + 24} {r2 + kr_h} L{lx + 24} {r3 - 2}")
    arrow_label(s, lx + 32, r2 + kr_h + 30, [("3. Passes", 600, INK)])
    # Arrow 4: labelling back up to the data platform, in the lane beside keyword rules
    l4 = lx + cw - 12
    s.path(f"M{l4} {r3} L{l4} {r1 + dp_h + 6}")
    arrow_label(s, l4 + 8, r2 + kr_h / 2 + 4, [("4. Labels", 600, INK)])
    pr_w = cw - 18
    pr_y = r3 + (lb_h - 64) / 2
    pr_h = s.box(rx, pr_y, pr_w, "Prompt revision", "[done by me]", [], tsize=tsize)
    s.badge(rx - 14, pr_y - 10, "D4")
    # Arrow 8: prompt revision to labelling
    ay8 = pr_y + pr_h / 2
    s.path(f"M{rx} {ay8} L{lx + cw + 2} {ay8}", dash="5 4")
    arrow_label(s, lx + cw + gap / 2, ay8 + 22, [("8. Revised", 600, INK), ("prompt", 600, INK)], "middle")
    # Arrow 7: teams down the right lane to prompt revision
    rl = W - lane / 2
    s.path(f"M{rx + cw} {ty + 11 + th / 2} L{rl} {ty + 11 + th / 2} L{rl} {ay8} L{rx + pr_w + 2} {ay8}", dash="5 4")
    arrow_label(s, rl - 8, r2 + 20, [("7. Marks posts", 600, INK), ("irrelevant", 400, MUTE)], "end")
    # Boundary box and its label
    bb_bottom = r3 + lb_h + 20
    bl = wrap("Parity Google Cloud project: posts never leave our environment", W - 2 * lane - 24, 11.5, 600)
    bh = bb_bottom - by + 8 + len(bl) * 15
    s.rect(lane - 8, by, W - 2 * lane + 16, bh, fill="none", rx=6, sw=1, dash="6 4")
    s.lines(lane + 4, bb_bottom + 14, bl, 11.5, 600, MUTE, lh=15)
    # Product decisions
    y = by + bh + 32
    s.line(0, y, W, y, stroke=RULE)
    y += 24
    s.text(0, y, "Product decisions", 12.5, 700)
    y += 22
    colw = (W - (dec_cols - 1) * 24) / dec_cols
    row_h = 0
    for i, (d, head, body) in enumerate(DECISIONS):
        c = i % dec_cols
        if c == 0 and i:
            y += row_h + 18
            row_h = 0
        x = c * (colw + 24)
        s.badge(x, y, d)
        hl = wrap(head, colw - 36, 12.5, 700)
        s.lines(x + 36, y + 14, hl, 12.5, 700, INK, lh=16)
        bl2 = wrap(body, colw, 11.5)
        s.lines(x, y + 14 + len(hl) * 16 + 8, bl2, 11.5, 400, BODY, lh=15.5)
        row_h = max(row_h, 14 + len(hl) * 16 + 8 + (len(bl2) - 1) * 15.5)
    y += row_h + 26
    s.line(0, y, W, y, stroke=RULE)
    # Key
    y += 24
    s.text(0, y, "Key", 11.5, 700)
    x = 40
    for kind, label in KEY:
        need = 30 + 6 + tw(label, 11.5) + 22
        if x + need > W:
            x, y = 40, y + 24
        if kind in ("yellow", "grey"):
            s.rect(x, y - 12, 22, 16, fill=YELLOW if kind == "yellow" else GREY)
        elif kind == "boundary":
            s.rect(x, y - 12, 22, 16, fill="none", dash="6 4")
        else:
            s.path(f"M{x} {y - 4} L{x + 24} {y - 4}", dash="5 4" if kind == "loop" else None)
        s.text(x + 30, y, label, 11.5, 400, BODY)
        x += need
    return s.render(-top, top + y + 10, title, marker)


def build(out):
    open(f"{out}/social-listening-data-flow-col.svg", "w").write(build_one(576, 110, 14, 2, 2, "slf-col"))
    open(f"{out}/social-listening-data-flow-phone.svg", "w").write(build_one(310, 64, 12, 1, 1, "slf-phone", tsize=13))
