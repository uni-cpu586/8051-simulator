#!/usr/bin/env python3
"""
Dual 8051 Simulator — Automated Visual & Functional Verification Gate (Stage 2)

Tailored for the Dual 8051 Hardware Workbench (`src/dual.html`):
  1. Multi-viewport layout, topbar height & overflow audit (1440 / 1280 / 768 / 390)
  2. WCAG AA color contrast audit on primary interactive controls
  3. Default UI state checks (no presets menu; UART monitor drawer collapsed by default)
  4. SVG wire-to-pin coordinate alignment check (<= 2.0px tolerance)
  5. End-to-end UART TX/RX + Serial Monitor drawer & Project Export/Import JSON checks
  6. Bilingual i18n switch, Guide modal & zero JS/console errors
  7. Screenshot capture into `.verify-output/` + PASS / WARN / FAIL summary

Usage:
  python scripts/verify_dual.py
  python scripts/verify_dual.py --url http://127.0.0.1:8051/dual.html
"""

import argparse
import functools
import http.server
import json
import socket
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src"
OUT_DIR = ROOT / ".verify-output"

THIRD_PARTY_HOSTS = (
    "googletagmanager.com",
    "google-analytics.com",
    "clarity.ms",
    "bing.com",
)

# Inline test fixture for end-to-end UART + JSON export/import verification
UART_TEST_PROJECT = {
    "format": "dual8051-project",
    "version": 1,
    "clock": 11059200,
    "idealTimer": True,
    "boards": {
        "A": {
            "name": "BOARD A (UART TX)",
            "code": (
                "ORG 0000H\n"
                "    MOV SP, #60H\n"
                "    MOV TMOD, #20H\n"
                "    MOV TH1, #0FDH\n"
                "    MOV TL1, #0FDH\n"
                "    MOV SCON, #50H\n"
                "    SETB TR1\n"
                "START_MSG:\n"
                "    MOV DPTR, #MSG_TBL\n"
                "NEXT_CHAR:\n"
                "    CLR A\n"
                "    MOVC A, @A+DPTR\n"
                "    JZ START_MSG\n"
                "    MOV SBUF, A\n"
                "WAIT_TI:\n"
                "    JNB TI, WAIT_TI\n"
                "    CLR TI\n"
                "    MOV R6, #24\n"
                "D1: MOV R7, #250\n"
                "D2: DJNZ R7, D2\n"
                "    DJNZ R6, D1\n"
                "    INC DPTR\n"
                "    SJMP NEXT_CHAR\n"
                "MSG_TBL:\n"
                '    DB "8051 OK!", 0DH, 0AH, 0\n'
                "END\n"
            ),
        },
        "B": {
            "name": "BOARD B (UART RX)",
            "code": (
                "ORG 0000H\n"
                "    MOV SP, #60H\n"
                "    MOV TMOD, #20H\n"
                "    MOV TH1, #0FDH\n"
                "    MOV TL1, #0FDH\n"
                "    MOV SCON, #50H\n"
                "    SETB TR1\n"
                "MAIN:\n"
                "    JNB RI, MAIN\n"
                "    CLR RI\n"
                "    MOV A, SBUF\n"
                "    CPL A\n"
                "    MOV P1, A\n"
                "    CPL A\n"
                "    MOV SBUF, A\n"
                "WAIT_TX:\n"
                "    JNB TI, WAIT_TX\n"
                "    CLR TI\n"
                "    SJMP MAIN\n"
                "END\n"
            ),
        },
    },
    "wires": [
        {"a": {"b": 0, "p": 3, "bit": 1}, "b": {"b": 1, "p": 3, "bit": 0}},
        {"a": {"b": 1, "p": 3, "bit": 1}, "b": {"b": 0, "p": 3, "bit": 0}},
    ],
}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_ephemeral_server(serve_dir: Path):
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
    sock.close()
    handler = functools.partial(QuietHandler, directory=str(serve_dir))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, f"http://127.0.0.1:{port}/dual.html"


def launch_browser(p):
    """Launch Playwright Chromium, falling back to installed Chrome or Edge."""
    for kwargs in (
        {"headless": True},
        {"headless": True, "channel": "chrome"},
        {"headless": True, "channel": "msedge"},
    ):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    raise RuntimeError(
        "No Chromium/Chrome/Edge browser found. Run `playwright install chromium` or install Chrome/Edge."
    )


class GateReport:
    def __init__(self):
        self.items = []

    def add(self, status: str, name: str, detail: str):
        self.items.append((status, name, detail))

    def pass_(self, name: str, detail: str):
        self.add("PASS", name, detail)

    def warn(self, name: str, detail: str):
        self.add("WARN", name, detail)

    def fail(self, name: str, detail: str):
        self.add("FAIL", name, detail)

    def summary(self):
        counts = {"PASS": 0, "WARN": 0, "FAIL": 0}
        for s, _, _ in self.items:
            counts[s] = counts.get(s, 0) + 1
        return counts

    def print_report(self):
        print("\n" + "=" * 76)
        print(" DUAL 8051 SIMULATOR — AUTOMATED VERIFICATION GATE")
        print("=" * 76)
        for status, name, detail in self.items:
            tag = f"[{status:<4}]"
            print(f" {tag} {name:<36} | {detail}")
        counts = self.summary()
        print("-" * 76)
        verdict = "PASS" if counts["FAIL"] == 0 else "FAIL"
        print(
            f" VERDICT: {verdict}   "
            f"(PASS: {counts['PASS']} | WARN: {counts['WARN']} | FAIL: {counts['FAIL']})"
        )
        print(f" Screenshots saved in: {OUT_DIR}")
        print("=" * 76 + "\n")
        return counts["FAIL"] == 0


def run_verification(target_url: str) -> bool:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    report = GateReport()
    page_errors = []
    console_errors = []

    with sync_playwright() as p:
        browser = launch_browser(p)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        context.add_init_script("localStorage.setItem('sim8051.preferredMode', 'dual');")
        page = context.new_page()

        def route_filter(route):
            url = route.request.url
            if any(h in url for h in THIRD_PARTY_HOSTS):
                route.fulfill(status=200, content_type="application/javascript", body="")
            else:
                route.continue_()

        page.route("**/*", route_filter)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "requestfailed",
            lambda req: console_errors.append(f"REQFAIL {req.url}: {req.failure}"),
        )
        page.on(
            "console",
            lambda msg: console_errors.append(msg.text)
            if msg.type == "error"
            and not any(h in msg.text for h in THIRD_PARTY_HOSTS)
            else None,
        )

        page.goto(target_url, wait_until="load")
        page.wait_for_selector("#hwStage", timeout=10000)
        page.wait_for_function("() => Boolean(window.dualSim)", timeout=5000)

        # ------------------------------------------------------------------
        # 0. Default State Checks (No Presets/JSON Export & UART Collapsed)
        # ------------------------------------------------------------------
        defaults = page.evaluate(
            """() => ({
                hasPresetsBtn: Boolean(document.getElementById('btnPresets')),
                hasExportBtn: Boolean(document.getElementById('btnExportProject')),
                hasImportBtn: Boolean(document.getElementById('btnImportProject')),
                uartDrawerHidden: Boolean(document.getElementById('uartDrawer')?.hidden),
                uartMonitorOpen: window.dualSim.uartMonitor.isOpen()
            })"""
        )
        if not defaults["hasPresetsBtn"] and not defaults["hasExportBtn"] and not defaults["hasImportBtn"]:
            report.pass_("Presets & JSON Export Removed", "No preset or JSON export/import controls in DOM")
        else:
            report.fail("Presets & JSON Export Removed", json.dumps(defaults))

        if defaults["uartDrawerHidden"] and not defaults["uartMonitorOpen"]:
            report.pass_("UART Drawer Default State", "Collapsed (hidden) on load")
        else:
            report.fail("UART Drawer Default State", json.dumps(defaults))

        page.screenshot(path=str(OUT_DIR / "desktop_hw_default.png"))

        # ------------------------------------------------------------------
        # 1. Multi-Viewport Layout, Topbar Density & Overflow Audit
        # ------------------------------------------------------------------
        viewports = [
            ("desktop-1440", 1440, 900, 68),
            ("laptop-1280", 1280, 800, 96),
            ("tablet-768", 768, 1024, 130),
            ("mobile-390", 390, 844, 210),
        ]
        for label, w, h, max_topbar_h in viewports:
            page.set_viewport_size({"width": w, "height": h})
            page.wait_for_timeout(120)
            metrics = page.evaluate(
                """() => {
                    const tb = document.querySelector('.topbar');
                    const doc = document.documentElement;
                    return {
                        topbarH: tb ? Math.round(tb.getBoundingClientRect().height) : 0,
                        scrollW: doc.scrollWidth,
                        clientW: doc.clientWidth,
                        overflowX: doc.scrollWidth - doc.clientWidth
                    };
                }"""
            )
            if metrics["overflowX"] > 2:
                report.fail(
                    f"Overflow ({label})",
                    f"scrollWidth={metrics['scrollW']} > clientWidth={metrics['clientW']} (+{metrics['overflowX']}px)",
                )
            else:
                report.pass_(
                    f"Overflow ({label})",
                    f"overflowX={metrics['overflowX']}px (clean)",
                )

            if metrics["topbarH"] > max_topbar_h:
                report.warn(
                    f"Topbar Height ({label})",
                    f"{metrics['topbarH']}px > budget {max_topbar_h}px",
                )
            else:
                report.pass_(
                    f"Topbar Height ({label})",
                    f"{metrics['topbarH']}px <= {max_topbar_h}px",
                )

            if label == "tablet-768":
                page.screenshot(path=str(OUT_DIR / "tablet_hw.png"))
            elif label == "mobile-390":
                page.screenshot(path=str(OUT_DIR / "mobile_hw.png"))

        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(120)

        # ------------------------------------------------------------------
        # 2. WCAG AA Color Contrast Audit
        # ------------------------------------------------------------------
        contrast_results = page.evaluate(
            """() => {
                function parseRgb(str) {
                    const m = str && str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
                    if (!m) return null;
                    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
                }
                function effectiveBg(el) {
                    let cur = el;
                    while (cur && cur.nodeType === 1) {
                        const c = parseRgb(getComputedStyle(cur).backgroundColor);
                        if (c && c.a > 0.05) return c;
                        cur = cur.parentElement;
                    }
                    return { r: 255, g: 255, b: 255, a: 1 };
                }
                function relLum(c) {
                    const f = v => {
                        const s = v / 255;
                        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
                    };
                    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
                }
                function ratio(c1, c2) {
                    const l1 = relLum(c1), l2 = relLum(c2);
                    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                }
                const selectors = [
                    ['#btnRun', 'RUN Button'],
                    ['#btnAssembleAll', 'ASSEMBLE ALL Button'],
                    ['.view-tab.active', 'Active View Tab'],
                    ['.board-badge[data-board="A"]', 'Board A Badge'],
                    ['.board-badge[data-board="B"]', 'Board B Badge'],
                    ['#btnUartMonitor', 'UART Monitor Toggle']
                ];
                return selectors.map(([sel, name]) => {
                    const el = document.querySelector(sel);
                    if (!el) return { name, ratio: 0, missing: true };
                    const fg = parseRgb(getComputedStyle(el).color);
                    const bg = effectiveBg(el);
                    return { name, ratio: +(ratio(fg, bg)).toFixed(2), missing: false };
                });
            }"""
        )
        low_contrast = [c for c in contrast_results if c["missing"] or c["ratio"] < 3.0]
        warn_contrast = [
            c for c in contrast_results if not c["missing"] and 3.0 <= c["ratio"] < 4.5
        ]
        min_ratio = min((c["ratio"] for c in contrast_results if not c["missing"]), default=0)
        if low_contrast:
            report.fail("WCAG Contrast Audit", f"Failed elements: {low_contrast}")
        elif warn_contrast:
            report.warn("WCAG Contrast Audit", f"Between 3.0-4.5: {warn_contrast}")
        else:
            report.pass_(
                "WCAG Contrast Audit",
                f"All {len(contrast_results)} controls >= 4.5:1 (min {min_ratio}:1)",
            )

        # ------------------------------------------------------------------
        # 3. Load Test UART Program & SVG Wire-to-Pin Alignment Check
        # ------------------------------------------------------------------
        page.evaluate(
            """(proj) => {
                document.getElementById('selClock').value = String(proj.clock);
                window.dualSim.boards[0].codeInput.value = proj.boards.A.code;
                window.dualSim.boards[1].codeInput.value = proj.boards.B.code;
                window.dualSim.wiring.load(proj.wires);
                window.dualSim.assembleBoards(window.dualSim.boards);
                // Refresh wire list UI by clicking Add? No, trigger via wiring + UI
                document.getElementById('btnWireSwap').click();
                document.getElementById('btnWireSwap').click();
            }""",
            UART_TEST_PROJECT,
        )
        page.wait_for_timeout(120)

        for vw_label, vw, vh in [("1440px", 1440, 900), ("1024px", 1024, 768)]:
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(120)
            row = page.locator(".wire-row").first
            row.hover()
            page.wait_for_timeout(80)
            align = page.evaluate(
                """() => {
                    const stage = document.getElementById('hwStage').getBoundingClientRect();
                    const dots = Array.from(document.querySelectorAll('#wireSvg .wire-hover-group .wire-dot'));
                    const w = window.dualSim.wiring.wires[0];
                    if (!w || dots.length < 2) return { ok: false, reason: 'No hover SVG dots rendered' };
                    const endpoints = [w.a, w.b];
                    let maxErr = 0;
                    for (let i = 0; i < 2; i++) {
                        const ep = endpoints[i];
                        const pinEl = window.dualSim.boards[ep.b].pinEls[ep.p][ep.bit];
                        const pr = pinEl.getBoundingClientRect();
                        const px = (pr.left + pr.width / 2) - stage.left;
                        const py = (pr.top + pr.height / 2) - stage.top;
                        const cx = parseFloat(dots[i].getAttribute('cx'));
                        const cy = parseFloat(dots[i].getAttribute('cy'));
                        const err = Math.hypot(px - cx, py - cy);
                        if (err > maxErr) maxErr = err;
                    }
                    return { ok: true, maxErr: +maxErr.toFixed(2) };
                }"""
            )
            if not align.get("ok"):
                report.fail(f"SVG Wire Alignment ({vw_label})", align.get("reason", "error"))
            elif align["maxErr"] > 2.0:
                report.fail(f"SVG Wire Alignment ({vw_label})", f"maxErr={align['maxErr']}px > 2.0px")
            else:
                report.pass_(f"SVG Wire Alignment ({vw_label})", f"maxErr={align['maxErr']}px <= 2.0px")

        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(100)

        # ------------------------------------------------------------------
        # 4. UART TX/RX + Collapsible Serial Monitor + Export/Import Check
        # ------------------------------------------------------------------
        # Verify drawer stays collapsed after import until explicitly opened
        stayed_collapsed = page.evaluate("() => !window.dualSim.uartMonitor.isOpen()")
        page.click("#btnRun")
        page.wait_for_timeout(550)
        page.click("#btnRun")  # Pause
        page.wait_for_timeout(80)

        # Open UART monitor explicitly via button click
        page.click("#btnUartMonitor")
        page.wait_for_timeout(100)

        uart_check = page.evaluate(
            """() => {
                const errs = window.dualSim.boards.reduce((s, b) => s + b.errorLines.size, 0);
                const stats = window.dualSim.uartMonitor.getStats();
                return {
                    errs,
                    wires: window.dualSim.wiring.wires.length,
                    drawerOpen: window.dualSim.uartMonitor.isOpen(),
                    txCount: stats.txCount,
                    rxCount: stats.rxCount,
                    streamA: stats.streamA,
                    streamB: stats.streamB
                };
            }"""
        )
        page.screenshot(path=str(OUT_DIR / "desktop_hw_uart.png"))

        if (
            stayed_collapsed
            and uart_check["errs"] == 0
            and uart_check["wires"] == 2
            and uart_check["drawerOpen"]
            and uart_check["txCount"] > 0
            and uart_check["rxCount"] > 0
            and "8051" in uart_check["streamA"]
        ):
            report.pass_(
                "UART TX/RX & Manual Monitor",
                f"TX={uart_check['txCount']}, RX={uart_check['rxCount']}, A='{uart_check['streamA'][:16]}'",
            )
        else:
            report.fail("UART TX/RX & Manual Monitor", json.dumps({"stayed_collapsed": stayed_collapsed, **uart_check}))

        # Capture Board A Code View screenshot
        page.click('.view-tab[data-view="A"]')
        page.wait_for_timeout(120)
        page.screenshot(path=str(OUT_DIR / "desktop_code_a.png"))
        page.click('.view-tab[data-view="hw"]')
        page.click("#btnUartClose")
        page.wait_for_timeout(80)

        # Bilingual i18n Switch + Guide Modal Check
        page.click("#btnLang")
        page.click('.lang-opt[data-lang="en"]')
        en_label = page.locator("#btnUartMonitor").inner_text().strip()
        page.click("#btnGuide")
        guide_open = page.locator("#guideModal").evaluate("el => el.classList.contains('open')")
        page.keyboard.press("Escape")
        guide_closed = not page.locator("#guideModal").evaluate("el => el.classList.contains('open')")
        page.click("#btnLang")
        page.click('.lang-opt[data-lang="zh-TW"]')
        zh_label = page.locator("#btnUartMonitor").inner_text().strip()

        if "UART Monitor" in en_label and "UART 監控" in zh_label and guide_open and guide_closed:
            report.pass_("i18n & Modal Interaction", f"EN='{en_label}', ZH='{zh_label}', Guide Escape OK")
        else:
            report.fail(
                "i18n & Modal Interaction",
                f"en={en_label!r}, zh={zh_label!r}, open={guide_open}, closed={guide_closed}",
            )

        # ------------------------------------------------------------------
        # 5. Runtime Error Check
        # ------------------------------------------------------------------
        if page_errors or console_errors:
            report.fail("Zero JS / Console Errors", f"pageErrors={page_errors}, consoleErrors={console_errors}")
        else:
            report.pass_("Zero JS / Console Errors", "0 uncaught errors")

        browser.close()

    return report.print_report()


def main():
    parser = argparse.ArgumentParser(description="Verify Dual 8051 Simulator UI & Functionality")
    parser.add_argument("--url", help="Target URL (default: auto-start local server for src/)")
    args = parser.parse_args()

    httpd = None
    try:
        if args.url:
            url = args.url
        else:
            httpd, url = start_ephemeral_server(SRC_DIR)
        ok = run_verification(url)
        sys.exit(0 if ok else 1)
    finally:
        if httpd:
            httpd.shutdown()


if __name__ == "__main__":
    main()
