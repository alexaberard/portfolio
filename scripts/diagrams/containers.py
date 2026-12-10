"""Column (576) and phone (310) versions of the SES integration, portfolio review and agent architecture diagrams."""
from svgkit import *
from process_and_charts import COL, PHONE


def cyl(s, x, y, w, title, tech, body, fill=GREEN, tsize=14):
    tl = wrap(tech, w - 16, 10.5)
    bl = wrap(body, w - 20, 12)
    h = 36 + 18 + len(tl) * 14 + 8 + len(bl) * 16 + 14
    s.add(f'<path d="M{x} {y + 8} V{y + h} A{w / 2:.1f} 8 0 0 0 {x + w} {y + h} V{y + 8}" fill="{fill}" stroke="{INK}" stroke-width="1.25"/>')
    s.add(f'<ellipse cx="{x + w / 2:.1f}" cy="{y + 8}" rx="{w / 2:.1f}" ry="8" fill="{fill}" stroke="{INK}" stroke-width="1.25"/>')
    s.text(x + w / 2, y + 40, title, tsize, 700, INK, "middle")
    yy = s.lines(x + w / 2, y + 56, tl, 10.5, 400, MUTE, "middle", 14)
    s.lines(x + w / 2, yy + 20, bl, 12, 400, BODY, "middle", 16)
    return h + 8


def boundary(s, x, y, w, h, label, W):
    s.rect(x, y, w, h, fill="none", rx=6, sw=1, dash="6 4")
    ls = wrap(label, w - 24, 11.5, 600)
    s.lines(x + 12, y + h - 12 - (len(ls) - 1) * 15, ls, 11.5, 600, MUTE, lh=15)


def label_h(w, label):
    return len(wrap(label, w - 24, 11.5, 600)) * 15 + 14


def pills(s, x, y, w, items, size=11.5):
    """Rounded tags that wrap onto new rows. Returns the height used."""
    px, py, rowh = x, y, 28
    for it in items:
        pw = tw(it, size, 500) + 22
        if px + pw > x + w and px > x:
            px, py = x, py + rowh + 6
        s.rect(px, py, pw, rowh, fill="#fff", rx=14, sw=1)
        s.text(px + pw / 2, py + 18.5, it, size, 500, INK, "middle")
        px += pw + 6
    return py + rowh - y


# ---------- SES integration ----------
I_TITLE = "Container diagram: the customer portal and its integrations"
I_MODULES = [("Contracts", "Acquired services and requests"), ("Service and terminal tracking", "Real-time status"),
             ("Service performance", "Reporting by service"), ("Service tickets", "Raise and follow tickets")]
I_APIS = ["Product Catalog", "Product Ordering", "Service Inventory", "Trouble Ticket", "Service Problem Management", "Performance Management", "Customer Management"]
I_OWNED = [("1", "All 95 user stories", "Rewritten with acceptance criteria, so engineering had one consistent definition of the product."),
           ("2", "Integration architecture", "Designed as interim solution architect for two months."),
           ("3", "User acceptance testing", "Led for the MVP, with test scenarios and defect triage."),
           ("4", "Extranet retirement", "Kept it running while I planned its retirement and the customer migration.")]


def nbadge(s, x, y, n):
    s.rect(x, y, 22, 20, fill=INK, rx=10, stroke=None)
    s.text(x + 11, y + 14, n, 11, 700, "#fff", "middle")


def integration(W, marker):
    s = SVG(W)
    title = wrap(I_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    phone = W < 500
    g = 16
    cw = (W - g) / 2
    tsize = 13 if phone else 14
    y = 10
    ph = person(s, 0, y, cw, "Customer user", "[Person]", ["Cruise, aviation, and government customers"], tsize=tsize)
    eh = s.box(cw + g, y + 24, cw, "Customer extranet", "[Legacy system]", ["Kept running for current customers until migration"], fill=GREY, tsize=tsize)
    nbadge(s, cw + g - 6, y + 14, "4")
    row_bottom = max(y + ph, y + 24 + eh)
    by = row_bottom + 70
    py = by + 16
    # portal web application with its four modules
    px, pw = 12, W - 24
    inner = pw - 24
    mw = (inner - 10) / 2
    mh = max(tbox_h(mw, f"{t}\n{b}", size=12) for t, b in I_MODULES) + 6
    s_h = 22 + 16 + 14 + 2 * mh + 10 + 14
    s.rect(px, py, pw, s_h, fill="#fff")
    s.text(px + pw / 2, py + 22, "Portal web application", tsize, 700, INK, "middle")
    s.text(px + pw / 2, py + 38, "[Container: self-service portal]", 10.5, 400, MUTE, "middle")
    for i, (t, b) in enumerate(I_MODULES):
        r, c = divmod(i, 2)
        mx, my = px + 12 + c * (mw + 10), py + 52 + r * (mh + 10)
        s.rect(mx, my, mw, mh, fill=SKY, rx=4)
        tl = wrap(t, mw - 16, 12.5, 700)
        bl = wrap(b, mw - 16, 11.5)
        total = len(tl) * 16 + 4 + len(bl) * 15
        ty = my + (mh - total) / 2 + 12
        s.lines(mx + mw / 2, ty, tl, 12.5, 700, INK, "middle", 16)
        s.lines(mx + mw / 2, ty + len(tl) * 16 + 4, bl, 11.5, 400, BODY, "middle", 15)
    nbadge(s, px - 4, py - 10, "1")
    nbadge(s, px + pw - 18, py - 10, "3")
    # arrows into the portal
    ux = cw / 2
    s.path(f"M{ux} {y + ph} L{ux} {py - 2}")
    alabel(s, ux + 8, y + ph + 24, [("Uses", 1), ("[web browser]", 0)])
    ex = cw + g + cw / 2
    s.path(f"M{ex} {y + 24 + eh} L{ex} {py - 2}", dash="5 4")
    alabel(s, ex + 8, y + 24 + eh + 24, [("Customers", 1), ("migrate to", 1)])
    # integration layer
    iy = py + s_h + 64
    s.path(f"M{W / 2} {py + s_h} L{W / 2} {iy - 2}")
    alabel(s, W / 2 + 8, py + s_h + 26, [("Calls", 1), ("[REST/JSON]", 0)])
    tl = wrap("[11 TM Forum Open APIs: REST, the telecom industry’s standard]", inner, 10.5)
    bl = wrap("Each API customised to SES’s satellite services model. Specified in Swagger/OpenAPI and tested in Postman.", inner, 12)
    # measure the pills on a scratch canvas
    scratch = SVG(W)
    pill_h = pills(scratch, 0, 0, inner, I_APIS)
    ih = 22 + 16 + len(tl) * 14 + 6 + len(bl) * 16 + 10 + 20 + pill_h + 14
    s.rect(px, iy, pw, ih, fill=SKY)
    s.text(px + pw / 2, iy + 22, "Integration layer", tsize, 700, INK, "middle")
    yy = s.lines(px + pw / 2, iy + 38, tl, 10.5, 400, MUTE, "middle", 14)
    yy = s.lines(px + pw / 2, yy + 20, bl, 12, 400, BODY, "middle", 16)
    s.text(px + pw / 2, yy + 24, "Including", 11.5, 700, INK, "middle")
    pills(s, px + 12, yy + 34, inner, I_APIS)
    nbadge(s, px - 4, iy - 10, "2")
    blabel = "O3b mPOWER unified customer portal, launched as The Link"
    ix = W * 0.8
    bh = iy + ih + 8 + label_h(ix - 16, blabel) - by
    s.rect(0, by, W, bh, fill="none", rx=6, sw=1, dash="6 4")
    bl_ = wrap(blabel, ix - 40, 11.5, 600)
    s.lines(12, by + bh - 12 - (len(bl_) - 1) * 15, bl_, 11.5, 600, MUTE, lh=15)
    # back-office systems below
    sy = by + bh + 70
    s.path(f"M{ix} {iy + ih} L{ix} {sy - 2}", both=True)
    alabel(s, ix - 8, by + bh + 28, [("Integrates with", 1), ("[REST/JSON]", 0)], "end")
    bw = W if phone else W * 0.6
    sh = s.box((W - bw) / 2, sy, bw, "SES back-office systems", "[External to the portal]", ["Including ServiceNow"], fill=GREY, tsize=tsize)
    y = sy + sh + 30
    y = decisions(s, y, W, "What I owned", I_OWNED, 1 if phone else 2, badge_w=22)
    last = key(s, y, W, [("box", "Defined or designed by me", SKY), ("box", "Existing or external system", GREY), ("boundary", "System boundary", None), ("flow", "Call", None), ("loop", "Planned migration", None)])
    return s.render(-top, top + last + 10, title, marker)


# ---------- Portfolio review ----------
V_TITLE = "Process diagram: how the 115 use cases were reviewed"
V_STEPS = [("Product owner (me)", "Map each department’s processes", LILAC, None),
           ("Product owner (me)", "Audit 115 live use cases against the map", LILAC, "Almost half were dormant"),
           ("Product owner (me)", "Share adoption data with each owner", LILAC, None),
           ("Use-case owners", "Score together: value, usage, cost to maintain", "#fff", None),
           ("Product owner (me)", "Prioritise every use case", LILAC, None),
           ("AI community", "Walk through the results together", "#fff", None)]
V_ENDS = [("Archive", "dormant, with no owner or use left", "#fff"), ("Merge", "duplicates across teams", "#fff"),
          ("Revive", "valuable, but unused", "#fff"), ("Scale", "agents and tools whole teams rely on", LILAC)]


def review(W, marker):
    s = SVG(W)
    title = wrap(V_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    phone = W < 500
    lane_w = 0 if phone else 150  # on the column version, the lane sits to the left of each step
    bx = lane_w
    bw = W - lane_w
    cx = bx + bw / 2
    y = 12
    s.add(f'<circle cx="{cx}" cy="{y + 11}" r="11" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
    y += 22
    for lane, text, fill, note in V_STEPS:
        if phone:
            s.path(f"M{cx} {y} L{cx} {y + 34}")
            s.text(bx, y + 28, lane.upper(), 10.5, 700, MUTE, halo=True)
            y += 36
        else:
            s.path(f"M{cx} {y} L{cx} {y + 22}")
            y += 24
        h = tbox(s, bx, y, bw, text, fill=fill, minh=48)
        if not phone:
            ll = wrap(lane.upper(), lane_w - 16, 10.5, 700)
            s.lines(0, y + h / 2 - (len(ll) - 1) * 7 + 4, ll, 10.5, 700, MUTE, lh=14)
        y += h
        if note:
            s.text(cx, y + 18, note, 11.5, 400, MUTE, "middle")
            y += 26
    # decision
    s.path(f"M{cx} {y} L{cx} {y + 22}")
    y += 24
    s.add(f'<path d="M{cx} {y} L{cx + 26} {y + 26} L{cx} {y + 52} L{cx - 26} {y + 26} Z" fill="#fff" stroke="{INK}" stroke-width="1.25"/>')
    s.add(f'<path d="M{cx - 9} {y + 17} L{cx + 9} {y + 35} M{cx + 9} {y + 17} L{cx - 9} {y + 35}" stroke="{INK}" stroke-width="2.5"/>')
    s.text(cx + 34, y + 30, "Decision", 11.5, 700)
    y += 52
    # four end states off one line
    ex = bx + 24
    ew = bw - 24
    bus = bx + 8
    s.add(f'<path d="M{cx} {y} L{cx} {y + 14} L{bus} {y + 14}" fill="none" stroke="{INK}" stroke-width="1.25"/>')
    branch_y = y + 14
    y += 28
    mids = []
    for name, body, fill in V_ENDS:
        bl = wrap(body, ew - 44, 12)
        h = 22 + 8 + len(bl) * 16 + 12
        s.rect(ex, y, ew, h, fill=fill, rx=6)
        s.text(ex + 14, y + 24, name, 14, 700)
        s.lines(ex + 14, y + 44, bl, 12, 400, BODY, lh=16)
        s.add(f'<circle cx="{ex + ew - 18}" cy="{y + 19}" r="7" fill="none" stroke="{INK}" stroke-width="2.5"/>')
        mids.append(y + h / 2)
        s.path(f"M{bus} {y + h / 2} L{ex - 2} {y + h / 2}")
        y += h + 12
    s.add(f'<line x1="{bus}" y1="{branch_y}" x2="{bus}" y2="{mids[-1]}" stroke="{INK}" stroke-width="1.25"/>')
    y += 18
    last = key(s, y, W, [("box", "My step", LILAC), ("box", "Shared step", "#fff"), ("flow", "Sequence", None), ("diamond", "Decision per use case", None), ("start", "Start", None), ("end", "End state", None)])
    return s.render(-top, top + last + 10, title, marker)


# ---------- Agent architecture ----------
A_TITLE = "Container diagram: how Parity’s AI agents reach company data and documents"
A_DEC = [("D1", "Existing platform, not a custom build", "Agents run where the work already lives, so the People team can maintain their own."),
         ("D2", "Governance in the data layer", "An agent only receives the fields approved for it, so control doesn’t depend on the prompt."),
         ("D3", "Human review where it’s hard to undo", "A named person checks every call output, directors’ update, and hiring verdict."),
         ("D4", "Restricted files never reach the model", "The gateway skips them and redacts sensitive values from everything else.")]


def mcp_server(s, x, y, w, tsize):
    inner = w - 24
    tl = wrap("[Container: Cloud Run, remote MCP]", inner, 10.5)
    bl = wrap("Read-only. Every request runs as the person who triggered the agent.", inner, 12)
    tw_ = inner
    tab_h = 24 + 4 * 15 + 10
    ol = wrap("Open to any team’s agent.", inner, 12)
    h = 22 + 16 + len(tl) * 14 + 6 + len(bl) * 16 + 12 + tab_h + 12 + len(ol) * 16 + 12
    s.rect(x, y, w, h, fill=GREEN)
    s.text(x + w / 2, y + 22, "MCP server", tsize, 700, INK, "middle")
    yy = s.lines(x + w / 2, y + 38, tl, 10.5, 400, MUTE, "middle", 14)
    yy = s.lines(x + w / 2, yy + 20, bl, 12, 400, BODY, "middle", 16)
    ty = yy + 14
    s.rect(x + 12, ty, tw_, tab_h, fill="#fff", rx=4, sw=1)
    half = tw_ / 2
    s.line(x + 12 + half, ty + 10, x + 12 + half, ty + tab_h - 10, stroke="#d0d0d4")
    s.text(x + 24, ty + 20, "Returns", 11.5, 700)
    s.lines(x + 24, ty + 38, ["team", "manager", "location", "start date"], 11.5, 400, BODY, lh=15)
    s.text(x + 24 + half, ty + 20, "Never returns", 11.5, 700)
    s.lines(x + 24 + half, ty + 38, ["pay", "personal data"], 11.5, 400, BODY, lh=15)
    s.lines(x + w / 2, ty + tab_h + 24, ol, 12, 400, BODY, "middle", 16)
    return h


def agents(W, marker):
    s = SVG(W)
    title = wrap(A_TITLE, W, 13.5, 700)
    top = 8 + 18 * len(title)
    phone = W < 500
    tsize = 13 if phone else 14
    g = 16
    cw = (W - g) / 2
    L = 24  # boxes start here, leaving a lane on the left for the response arrow
    bw = W - 2 * L
    y = 10
    th = person(s, 0, y, cw, "Team member", "[Person]", ["Asks an agent or triggers it from a task"], tsize=tsize)
    rh = person(s, cw + g, y, cw, "Named reviewer", "[Person]", ["People Partner, process owner, or committee"], tsize=tsize)
    s.badge(cw + g - 6, y + 14, "D3")
    row = y + max(th, rh)
    # Asana boundary
    b1 = row + 70
    ay = b1 + 16
    ah = s.box(L, ay, bw, "AI Teammate", "[Agent: Asana AI Teammates]", ["Prompt, shared skills, and fixed rules. Says when it doesn’t know."], fill=GREEN, tsize=tsize)
    s.badge(L - 6, ay - 10, "D1")
    s.path(f"M{cw / 2} {y + th} L{cw / 2} {ay - 2}")
    alabel(s, cw / 2 + 8, y + th + 26, [("1. Asks or", 1), ("triggers", 0)])
    rx = cw + g + cw / 2
    s.path(f"M{rx} {ay} L{rx} {y + rh + 2}")
    alabel(s, rx - 8, row + 50, [("6. Sends output", 1), ("for review", 0)], "end")
    my = ay + ah + 60
    s.path(f"M{W / 2} {ay + ah} L{W / 2} {my - 2}")
    alabel(s, W / 2 + 8, ay + ah + 26, [("2. Calls a tool", 1), ("[MCP]", 0)])
    mh = s.box(L, my, bw, "Custom MCP app", "[Asana custom app: OAuth 2.0]", ["Each user authorises it once. Tokens are never shared."], fill=GREEN, tsize=tsize)
    lab1 = "Asana [existing platform]"
    bh1 = my + mh + 8 + label_h(W, lab1) - b1
    boundary(s, 12, b1, W - 24, bh1, lab1, W)
    # Google Cloud boundary
    b2 = b1 + bh1 + 84
    sy = b2 + 16
    a3x = W / 2 + (20 if phone else 40)
    s.path(f"M{a3x} {my + mh} L{a3x} {sy - 2}")
    alabel(s, a3x + 8, b1 + bh1 + 20, [("3. Request as the", 1), ("signed-in user", 1), ("[HTTPS, OAuth 2.0 token]", 0)])
    sh = mcp_server(s, L, sy, bw, tsize)
    s.badge(L - 6, sy - 10, "D2")
    # response: approved fields go back up the left lane to the AI Teammate
    s.path(f"M{L} {sy + 40} L4 {sy + 40} L4 {ay + ah / 2} L{L - 2} {ay + ah / 2}", dash="5 4")
    alabel(s, 14, b1 + bh1 + 34, [("5. Approved", 1), ("fields only", 0)])
    dy = sy + sh + 64
    s.path(f"M{W / 2} {sy + sh} L{W / 2} {dy - 2}")
    alabel(s, W / 2 + 8, sy + sh + 26, [("4. Reads", 1), ("[read-only]", 0)])
    cwid = W * 0.6 if phone else W * 0.45
    dh = cyl(s, (W - cwid) / 2, dy, cwid, "Data platform", "[Datastore: BigQuery]", "Org data, kept as one source of truth", tsize=tsize)
    lab2 = "Parity Google Cloud project"
    bh2 = dy + dh + 8 + label_h(W, lab2) - b2
    boundary(s, 12, b2, W - 24, bh2, lab2, W)
    # Documents path
    b3 = b2 + bh2 + 40
    cy_ = b3 + 16
    ch = s.box(L, cy_, bw, "Claude", "[External LLM]", ["Sees only text that has been through the gateway"], fill=GREY, tsize=tsize)
    gy = cy_ + ch + 64
    x_a, x_d = L + bw * 0.3, L + bw * 0.7
    s.path(f"M{x_a} {cy_ + ch} L{x_a} {gy - 2}")
    alabel(s, x_a + 8, cy_ + ch + 26, [("A. Requests a file", 1), ("[MCP]", 0)])
    s.path(f"M{x_d} {gy} L{x_d} {cy_ + ch + 2}", dash="5 4")
    alabel(s, x_d + 8, cy_ + ch + 40, [("D. Cleaned text", 1)])
    gh = s.box(L, gy, bw, "Workspace gateway", "[Container: MCP connector]", ["Skips files labelled restricted. Sends everything else through data loss prevention first."], fill=GREEN, tsize=tsize)
    s.badge(L - 6, gy - 10, "D4")
    wy = gy + gh + 56
    ww = bw * (0.58 if phone else 0.5)
    s.path(f"M{L + ww / 2} {gy + gh} L{L + ww / 2} {wy - 2}")
    alabel(s, L + ww / 2 + 8, gy + gh + 30, [("B. Reads the file", 1)])
    wh = s.box(L, wy, ww, "Google Workspace", "[External: Docs, Drive]", ["Files labelled by sensitivity"], fill=GREY, tsize=tsize)
    lab3 = "Documents path"
    bh3 = wy + wh + 8 + label_h(W, lab3) - b3
    boundary(s, 12, b3, W - 24, bh3, lab3, W)
    # DLP, outside the boundary, reached down the right side
    ly = b3 + bh3 + 36
    lx = L + bw * 0.3
    lw = W - lx - L
    lh_ = s.box(lx, ly, lw, "Google Cloud DLP", "[External service: removes sensitive values]", [], fill=GREY, tsize=tsize)
    cxr = L + bw - 30
    s.path(f"M{cxr} {gy + gh} L{cxr} {ly - 2}", both=True)
    alabel(s, cxr - 8, gy + gh + 48, [("C. Redacts", 1)], "end")
    y = ly + lh_ + 30
    y = decisions(s, y, W, "Product decisions", A_DEC, 1 if phone else 2)
    last = key(s, y, W, [("box", "Designed and built by me", GREEN), ("box", "Existing or external system", GREY), ("boundary", "System boundary", None), ("flow", "Request", None), ("loop", "Response", None)])
    return s.render(-top, top + last + 10, title, marker)


def build(out):
    for name, fn in [("ses-integration", integration), ("portfolio-review", review), ("agent-architecture", agents)]:
        short = "".join(w[0] for w in name.split("-"))
        open(f"{out}/{name}-col.svg", "w").write(fn(COL, f"{short}-col"))
        open(f"{out}/{name}-phone.svg", "w").write(fn(PHONE, f"{short}-phone"))
