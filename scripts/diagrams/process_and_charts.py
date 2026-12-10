"""Column (576) and phone (310) versions of the journey, ROI chart, release plan and delivery plan."""
from svgkit import *

COL, PHONE = 576, 310


def stat_box(s, x, y, w, big, small, fill="#fff", big_size=17):
    s.rect(x, y, w, 70, fill=fill, rx=6)
    s.text(x + 14, y + 30, big, big_size, 700)
    sl = wrap(small, w - 28, 11.5)
    s.lines(x + 14, y + 50, sl, 11.5, 400, BODY, lh=14)
    return 70 + (len(sl) - 1) * 14


# ---------- People Partner journey ----------
J_TITLE = "User journey: a People Partner’s team-lead calls, before and after the agents"
J_STAGES = [
    ("New lead joins", "Sets up tracking by hand", "Lead setup agent sets up each new lead", "Reviews the setup"),
    ("Day before the call", "Prepares for the call by hand", "Briefing agent writes a brief", "Reads the brief"),
    ("The call", "Runs the call", None, "Runs the call"),
    ("After the call", "Writes up the notes", "Call-notes agent structures the notes", "Reviews the notes"),
    ("End of the week", "Compiles the weekly report", "Weekly report agent writes the report", "Reviews the report"),
]
J_KEY = [("box", "Agent I designed and built", GREEN), ("box", "Done by the People Partner", "#fff")]


def journey(W, marker):
    s = SVG(W)
    title = wrap(J_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    y = 10
    if W >= 500:
        sw, g = 112, 10
        cw = (W - sw - g - 2 * g) / 3
        xs = [sw + g + i * (cw + g) for i in range(3)]
        for x, h in zip(xs, ["Before", "Now: agent", "Now: People Partner"]):
            s.text(x, y + 12, h, 12.5, 700)
        y += 26
        for stage, before, agent, pp in J_STAGES:
            rh = max(56, tbox_h(cw, before), tbox_h(cw, agent or ""), tbox_h(cw, pp))
            s.rect(0, y, sw, rh, fill=INK, rx=6, stroke=None)
            sl = wrap(stage, sw - 20, 12.5, 700)
            s.lines(10, y + rh / 2 - (len(sl) - 1) * 8 + 4.5, sl, 12.5, 700, "#fff", lh=16)
            tbox(s, xs[0], y, cw, before, minh=rh)
            if agent:
                tbox(s, xs[1], y, cw, agent, fill=GREEN, minh=rh)
            tbox(s, xs[2], y, cw, pp, minh=rh)
            y += rh + 10
        y += 18
        bw = (W - 130) / 2
        h1 = stat_box(s, 0, y, bw, "2 hours a week", "on prep, notes, and reporting")
        stat_box(s, W - bw, y, bw, "15 minutes a week", "reviewing every output", GREEN)
        s.path(f"M{bw} {y + 35} L{W - bw - 2} {y + 35}")
        alabel(s, W / 2, y + 26, [("88% less", 1)], "middle")
        alabel(s, W / 2, y + 52, [("admin", 0)], "middle")
        y += h1 + 30
    else:
        g = 12
        cw = (W - g) / 2
        s.text(0, y + 12, "Before", 12.5, 700)
        s.text(cw + g, y + 12, "Now", 12.5, 700)
        y += 24
        for stage, before, agent, pp in J_STAGES:
            s.rect(0, y, W, 28, fill=INK, rx=6, stroke=None)
            s.text(10, y + 18.5, stage, 12.5, 700, "#fff")
            y += 36
            ah = tbox_h(cw, agent) if agent else 0
            ph = tbox_h(cw, pp)
            right = ah + (8 if agent else 0) + ph
            bh = max(tbox_h(cw, before), right)
            if bh > right:
                ph += bh - right
            tbox(s, 0, y, cw, before, minh=bh)
            ry = y
            if agent:
                tbox(s, cw + g, ry, cw, agent, fill=GREEN, minh=ah)
                ry += ah + 8
            tbox(s, cw + g, ry, cw, pp, minh=ph)
            y += bh + 16
        y += 8
        h1 = stat_box(s, 0, y, W, "2 hours a week", "on prep, notes, and reporting")
        s.path(f"M{W / 2} {y + h1} L{W / 2} {y + h1 + 50}")
        alabel(s, W / 2 + 10, y + h1 + 24, [("88% less", 1), ("admin", 0)])
        y += h1 + 52
        stat_box(s, 0, y, W, "15 minutes a week", "reviewing every output", GREEN)
        y += 70 + 30
    last = key(s, y, W, J_KEY)
    return s.render(-top, top + last + 10, title, marker)


# ---------- ROI chart ----------
R_TITLE = "Return on AI spend in 2026: value returned per £1 spent"
R_BARS = [("January", 0.8, "0.8x", "AI cost more than it gave back", "#fff"), ("Mid-year", 1.25, "1.25x", "", "#fff"), ("November", 2.2, "2.2x", "£2.20 back per £1 spent", LILAC)]
R_NOTES = [("What moved it", ["More value from team agents and tools", "Lower spend on duplicate tools"]),
           ("How it’s counted", ["Only validated savings count", "Freed-up time is discounted to 70%", "Every cost included: tools, builder time, hosting"])]


def roi(W, marker):
    s = SVG(W)
    title = wrap(R_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    ax = 38  # y axis labels
    y0 = 40  # top of the 3.0x line
    ph = 240 if W >= 500 else 220
    base = y0 + ph
    sc = ph / 3.0
    for v in [0, 1, 2, 3]:
        yy = base - v * sc
        s.text(ax - 6, yy + 4, f"{v}.0x", 11, 400, MUTE, "end")
        if v in (0, 2):
            s.line(ax, yy, W, yy, stroke=INK if v == 0 else RULE, sw=1 if v == 0 else 1)
    margin = 96 if W >= 500 else 66
    for v, lab in [(1.0, ["Break-even", "1.0x"]), (3.0, ["Target", "3.0x"])]:
        yy = base - v * sc
        s.add(f'<line x1="{ax}" y1="{yy}" x2="{W}" y2="{yy}" stroke="{INK}" stroke-width="1.25" stroke-dasharray="5 4"/>')
        s.text(W, yy - 22, lab[0], 11, 700, INK, "end", halo=True)
        s.text(W, yy - 8, lab[1], 11, 700, INK, "end", halo=True)
    n = len(R_BARS)
    slot = (W - ax - margin) / n
    bw = min(110, slot * 0.6)
    sub_lines = 0
    for i, (name, v, lab, sub, fill) in enumerate(R_BARS):
        cx = ax + slot * (i + 0.5)
        h = v * sc
        s.rect(cx - bw / 2, base - h, bw, h, fill=fill, rx=0)
        s.text(cx, base - h - 10, lab, 17 if W >= 500 else 15, 700, INK, "middle", halo=True)
        s.text(cx, base + 18, name, 12.5, 700, INK, "middle")
        if sub:
            sl = wrap(sub, slot - 6, 11)
            s.lines(cx, base + 34, sl, 11, 400, MUTE, "middle", 14)
            sub_lines = max(sub_lines, len(sl))
    y = base + 34 + sub_lines * 14 + 30
    cols = 2 if W >= 500 else 1
    colw = (W - (cols - 1) * 24) / cols
    row_y = y
    max_y = y
    for i, (head, items) in enumerate(R_NOTES):
        x = (i % cols) * (colw + 24)
        yy = row_y if cols == 2 else max_y
        s.text(x, yy, head, 12.5, 700)
        yy += 22
        for it in items:
            s.add(f'<circle cx="{x + 4}" cy="{yy - 4}" r="2.8" fill="{INK}"/>')
            ls = wrap(it, colw - 16, 12)
            s.lines(x + 16, yy, ls, 12, 400, BODY, lh=16)
            yy += len(ls) * 16 + 8
        max_y = max(max_y, yy + 16)
    return s.render(-top, top + max_y - 22, title, marker)


# ---------- Release plan ----------
P_TITLE = "Release plan: the staged rollout of the ordering portal"
P_STAGES = [("D1", "Stage 1", "Read-only MVP", "Customers check stock and track orders. Most calls to reps were stock checks and order chasing."),
            ("D2", "Stage 2", "Ordering, with a check", "Customers place orders and a person checks each one. A wrong order in a plant’s system is hard to undo."),
            (None, "Stage 3", "Self-service ordering", "Customers order on their own.")]
P_WHO = ["Three-month pilot with Amazon alone", "Other enterprise accounts", "30 enterprise customers by May 2021"]
P_GATE = "Release gate: 8 weeks of orders written back with no errors"
P_DEC = [("D1", "Release what works first", "A read-only MVP went out while the hardest integration, writing orders back, was finished."),
         ("D2", "A person on every order", "Kept a human in the loop when ordering went live, because a wrong order is hard to undo."),
         ("D3", "A gate agreed on data", "Set the threshold with the plant system’s team. Removing the check was a joint call."),
         ("D4", "Pilot with one customer", "Added Amazon’s request for order history by ship-to location before opening to others.")]


def stage_box(s, x, y, w, minh, stage, name, body):
    inner = w - 28
    nl = wrap(name, inner, 15, 700)
    bl = wrap(body, inner, 12)
    h = max(minh, 20 + 14 + 8 + len(nl) * 19 + 6 + len(bl) * 16 + 12)
    s.rect(x, y, w, h, fill=PEACH, rx=6)
    s.text(x + 14, y + 24, stage, 11, 700, MUTE)
    s.lines(x + 14, y + 46, nl, 15, 700, INK, lh=19)
    s.lines(x + 14, y + 46 + len(nl) * 19 + 4, bl, 12, 400, BODY, lh=16)
    return h


def stage_h(w, name, body):
    return 20 + 14 + 8 + len(wrap(name, w - 28, 15, 700)) * 19 + 6 + len(wrap(body, w - 28, 12)) * 16 + 12


def release(W, marker):
    s = SVG(W)
    title = wrap(P_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    g = 16 if W < 500 else 24
    lw = (W - g) * (0.6 if W >= 500 else 0.58)
    rw = W - g - lw
    rx = lw + g
    y = 12
    hl = wrap("What customers could do", lw, 11, 700)
    hr = wrap("Who could use it", rw, 11, 700)
    s.lines(0, y + 10, [t.upper() for t in hl], 11, 700, MUTE, lh=14)
    s.lines(rx, y + 10, [t.upper() for t in hr], 11, 700, MUTE, lh=14)
    y += 14 * max(len(hl), len(hr)) + 14
    gap = 40
    positions = []
    for i, (d, st, name, body) in enumerate(P_STAGES):
        h = max(stage_h(lw, name, body), tbox_h(rw, P_WHO[i]))
        positions.append((y, h))
        stage_box(s, 0, y, lw, h, st, name, body)
        tbox(s, rx, y, rw, P_WHO[i], fill=PEACH if i == 2 else "#fff", minh=h, weight=400)
        if d:
            s.badge(-4, y - 10, d)
        if i == 0:
            s.badge(rx - 4, y - 10, "D4")
        if i < 2:
            if i == 1:
                # the release gate between stages 2 and 3
                gy = y + h + 26
                cx = lw / 2 if W >= 500 else 34
                s.path(f"M{cx} {y + h} L{cx} {gy - 1}")
                s.add(f'<path d="M{cx} {gy} L{cx + 22} {gy + 22} L{cx} {gy + 44} L{cx - 22} {gy + 22} Z" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
                s.badge(cx + 16, gy - 8, "D3")
                gl = wrap(P_GATE, lw - cx - 30, 11, 600)
                s.lines(cx + 30, gy + 40, gl, 11, 600, INK, lh=14)
                gate_bottom = gy + 44
                ny = max(gate_bottom + 30, gy + 40 + len(gl) * 14 + 8)
                s.path(f"M{cx} {gate_bottom} L{cx} {ny - 2}")
                s.path(f"M{rx + rw / 2} {y + h} L{rx + rw / 2} {ny - 2}")
                y = ny
            else:
                ax_ = lw / 2 if W >= 500 else 34
                s.path(f"M{ax_} {y + h} L{ax_} {y + h + gap - 2}")
                s.path(f"M{rx + rw / 2} {y + h} L{rx + rw / 2} {y + h + gap - 2}")
                y += h + gap
        else:
            y += h
    y += 34
    y = decisions(s, y, W, "Product decisions", P_DEC, 2 if W >= 500 else 1)
    last = key(s, y, W, [("box", "Release stage", PEACH), ("flow", "Sequence", None), ("diamond", "Release gate", None)])
    return s.render(-top, top + last + 10, title, marker)


# ---------- SES delivery plan ----------
D_TITLE = "Delivery plan: three workstreams I prioritised across, October 2021 to June 2022"
D_PORTAL = ["Rewrite all 95 user stories with acceptance criteria", "Refinement and sprint demos", "Train-the-trainer sessions and user guides", "User acceptance testing of the MVP"]
D_API = "Define the integration architecture across 11 TM Forum Open APIs"
D_API_NOTE = "Interim solution architect for two months"
D_EXT = ["Keep it running for current customers", "Plan its retirement and the customer migration"]


def lane_head(s, x, y, w, text):
    s.rect(x, y, w, 26, fill=INK, rx=6, stroke=None)
    s.text(x + 10, y + 17.5, text, 12, 700, "#fff")
    return 26


def delivery(W, marker):
    s = SVG(W)
    title = wrap(D_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    y = 12
    if W >= 500:
        g = 14
        cw = (W - 2 * g) / 3
        xs = [i * (cw + g) for i in range(3)]
        for x, t in zip(xs, ["Portal backlog", "API architecture", "Customer extranet"]):
            lane_head(s, x, y, cw, t)
        y += 26 + 18
        # portal column: start, then four steps down
        cx = xs[0] + cw / 2
        s.add(f'<circle cx="{cx}" cy="{y + 11}" r="11" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
        py = y + 22
        tops = []
        for i, t in enumerate(D_PORTAL):
            s.path(f"M{cx} {py} L{cx} {py + 22}")
            py += 24
            h = tbox(s, xs[0], py, cw, t, fill=SKY)
            tops.append((py, h))
            py += h
        # API column: from the first step
        ay = tops[0][0]
        ah = tbox_h(cw, D_API)
        s.path(f"M{xs[0] + cw} {ay + tops[0][1] / 2} L{xs[1] - 2} {ay + tops[0][1] / 2}")
        tbox(s, xs[1], ay, cw, D_API, fill=SKY, minh=ah)
        s.lines(xs[1] + cw / 2, ay + ah + 18, wrap(D_API_NOTE, cw, 11), 11, 400, MUTE, "middle", 14)
        # extranet column
        ey = tops[0][0]
        h = tbox(s, xs[2], ey, cw, D_EXT[0], fill=SKY)
        s.path(f"M{xs[2] + cw / 2} {ey + h} L{xs[2] + cw / 2} {ey + h + 22}")
        tbox(s, xs[2], ey + h + 24, cw, D_EXT[1], fill=SKY)
        y = py + 26
    else:
        cx = W / 2
        lane_head(s, 16, y, W - 32, "Portal backlog")
        y += 26 + 16
        s.add(f'<circle cx="{cx}" cy="{y + 11}" r="11" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
        py = y + 22
        bw = W - 32
        first = None
        for t in D_PORTAL:
            s.path(f"M{cx} {py} L{cx} {py + 20}")
            py += 22
            h = tbox(s, 16, py, bw, t, fill=SKY)
            first = first or (py, h)
            uat = (py, h)
            py += h
        # the API work started from the rewritten stories: a line down the right edge to its lane
        lane_x = W - 6
        y = py + 26
        lane_head(s, 16, y, W - 32, "API architecture")
        y += 26 + 16
        ah = tbox_h(bw, D_API)
        s.path(f"M{16 + bw} {first[0] + first[1] / 2} L{lane_x} {first[0] + first[1] / 2} L{lane_x} {y + ah / 2} L{16 + bw + 2} {y + ah / 2}")
        tbox(s, 16, y, bw, D_API, fill=SKY)
        s.lines(cx, y + ah + 18, wrap(D_API_NOTE, bw, 11), 11, 400, MUTE, "middle", 14)
        y += ah + 46
        lane_head(s, 16, y, W - 32, "Customer extranet")
        y += 26 + 16
        h = tbox(s, 16, y, bw, D_EXT[0], fill=SKY)
        s.path(f"M{cx} {y + h} L{cx} {y + h + 20}")
        y += h + 22
        h = tbox(s, 16, y, bw, D_EXT[1], fill=SKY)
        y += h + 26
    # handover line, then the launch
    s.add(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="{INK}" stroke-width="1.25" stroke-dasharray="6 4"/>')
    s.text(W, y - 8, "Handover, June 2022", 11.5, 700, INK, "end", halo=True)
    ly = y + 30
    if W >= 500:
        lx, lw = xs[0], cw
        s.path(f"M{cx} {py} L{cx} {ly - 2}")
    else:
        lw = W - 32
        lx = 16
    h = tbox(s, lx, ly, lw, "Launched as\nThe Link", fill=GREY, weight=700, minh=56)
    if W < 500:
        # from user acceptance testing, down the left edge, past the other two workstreams
        s.path(f"M16 {uat[0] + uat[1] / 2} L6 {uat[0] + uat[1] / 2} L6 {ly + h / 2} L14 {ly + h / 2}")
    ey = ly + h + 22
    s.path(f"M{lx + lw / 2} {ly + h} L{lx + lw / 2} {ey - 9}")
    s.add(f'<circle cx="{lx + lw / 2}" cy="{ey}" r="8" fill="none" stroke="{INK}" stroke-width="2.5"/>')
    s.lines(lx + lw / 2, ey + 26, wrap("£7.5M in contracted revenue supported", lw, 11.5), 11.5, 400, BODY, "middle", 15)
    y = ey + 26 + 15 + 30
    last = key(s, y, W, [("box", "Led or done by me", SKY), ("box", "After I left", GREY), ("flow", "Sequence", None)])
    return s.render(-top, top + last + 10, title, marker)


def build(out):
    for name, fn in [("people-partner-journey", journey), ("roi-chart", roi), ("release-plan", release), ("ses-delivery-plan", delivery)]:
        short = "".join(w[0] for w in name.split("-"))
        open(f"{out}/{name}-col.svg", "w").write(fn(COL, f"{short}-col"))
        open(f"{out}/{name}-phone.svg", "w").write(fn(PHONE, f"{short}-phone"))
