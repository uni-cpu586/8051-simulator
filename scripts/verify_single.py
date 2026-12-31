#!/usr/bin/env python3
"""
Single 8051 Simulator — Automated Visual & Functional Verification Gate

Audits `src/index.html` across desktop, laptop, tablet, and mobile viewports:
  1. Multi-viewport overflow & topbar height audit (1440 / 1280 / 768 / 390)
  2. WCAG AA color contrast audit on primary interactive controls
  3. Settings popover interaction (`#selSpeed` + `#btnTheme` inside `#hwSettingsPopover`)
  4. End-to-end assembly & execution check (LEDs + PC update)
  5. Bilingual i18n switch, Guide modal & zero JS/console errors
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
    return httpd, f"http://127.0.0.1:{port}/index.html"


def launch_browser(p):
    for kwargs in (
        {"headless": True},
        {"headless": True, "channel": "chrome"},
        {"headless": True, "channel": "msedge"},
    ):
        try:
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    raise RuntimeError("No Chromium/Chrome/Edge browser found.")


class GateReport:
    def __init__(self):
        self.items = []

    def pass_(self, name: str, detail: str):
        self.items.append(("PASS", name, detail))

    def warn(self, name: str, detail: str):
        self.items.append(("WARN", name, detail))

    def fail(self, name: str, detail: str):
        self.items.append(("FAIL", name, detail))

    def print_report(self):
        print("\n" + "=" * 76)
        print(" SINGLE 8051 SIMULATOR — AUTOMATED VERIFICATION GATE")
        print("=" * 76)
        counts = {"PASS": 0, "WARN": 0, "FAIL": 0}
        for status, name, detail in self.items:
            counts[status] += 1
            print(f" [{status:<4}] {name:<36} | {detail}")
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
        context.add_init_script("localStorage.setItem('sim8051.preferredMode', 'single');")
        page = context.new_page()

        def route_filter(route):
            if any(h in route.request.url for h in THIRD_PARTY_HOSTS):
                route.fulfill(status=200, content_type="application/javascript", body="")
            else:
                route.continue_()

        page.route("**/*", route_filter)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "console",
            lambda msg: console_errors.append(msg.text)
            if msg.type == "error" and not any(h in msg.text for h in THIRD_PARTY_HOSTS)
            else None,
        )

        page.goto(target_url, wait_until="load")
        page.wait_for_selector("#segRack", timeout=10000)
        if page_errors or console_errors:
            print("EARLY ERRORS:", page_errors, console_errors)
        page.wait_for_function("() => Boolean(window.singleSim)", timeout=5000)

        page.screenshot(path=str(OUT_DIR / "single_desktop_1440.png"))

        # 1. Multi-Viewport Overflow & Topbar Height
        viewports = [
            ("desktop-1440", 1440, 900, 68),
            ("laptop-1280", 1280, 800, 68),
            ("tablet-768", 768, 1024, 110),
            ("mobile-390", 390, 844, 180),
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
                        overflowX: doc.scrollWidth - doc.clientWidth
                    };
                }"""
            )
            if metrics["overflowX"] > 2:
                report.fail(f"Overflow ({label})", f"overflowX=+{metrics['overflowX']}px")
            else:
                report.pass_(f"Overflow ({label})", f"overflowX={metrics['overflowX']}px (clean)")

            if metrics["topbarH"] > max_topbar_h:
                report.warn(f"Topbar Height ({label})", f"{metrics['topbarH']}px > budget {max_topbar_h}px")
            else:
                report.pass_(f"Topbar Height ({label})", f"{metrics['topbarH']}px <= {max_topbar_h}px")

            if label == "tablet-768":
                page.screenshot(path=str(OUT_DIR / "single_tablet_768.png"))
            elif label == "mobile-390":
                page.screenshot(path=str(OUT_DIR / "single_mobile_390.png"))

        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(100)

        # 2. WCAG Contrast Audit
        contrast = page.evaluate(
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
                    const f = v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
                    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
                }
                function ratio(c1, c2) {
                    const l1 = relLum(c1), l2 = relLum(c2);
                    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                }
                return [
                    ['#btnRun', 'RUN Button'],
                    ['#btnAssemble', 'ASSEMBLE Button'],
                    ['#btnStep', 'STEP Button'],
                    ['#btnDebugToggle', 'DEBUG Button']
                ].map(([sel, name]) => {
                    const el = document.querySelector(sel);
                    const fg = parseRgb(getComputedStyle(el).color);
                    const bg = effectiveBg(el);
                    return { name, ratio: +ratio(fg, bg).toFixed(2) };
                });
            }"""
        )
        min_r = min(c["ratio"] for c in contrast)
        if min_r >= 4.5:
            report.pass_("WCAG Contrast Audit", f"All {len(contrast)} controls >= 4.5:1 (min {min_r}:1)")
        else:
            report.fail("WCAG Contrast Audit", json.dumps(contrast))

        # 3. Settings Popover Check (Speed & LED Theme inside popover)
        page.click("#btnHwSettings")
        pop_open = page.locator("#hwSettingsPopover").evaluate("el => el.classList.contains('open')")
        speed_visible = page.locator("#selSpeed").is_visible()
        theme_visible = page.locator("#btnTheme").is_visible()
        page.keyboard.press("Escape")
        pop_closed = not page.locator("#hwSettingsPopover").evaluate("el => el.classList.contains('open')")
        if pop_open and speed_visible and theme_visible and pop_closed:
            report.pass_("Settings Popover (Speed + LED)", "Opens cleanly, Escape closes")
        else:
            report.fail("Settings Popover (Speed + LED)", f"open={pop_open}, speed={speed_visible}, theme={theme_visible}, closed={pop_closed}")

        # 4. Assemble & Run Check
        page.fill("#codeInput", "ORG 0000H\n    MOV P1, #0AAH\nLOOP: INC A\n    SJMP LOOP\nEND\n")
        page.click("#btnAssemble")
        page.click("#btnRun")
        page.wait_for_timeout(180)
        page.click("#btnRun")
        run_state = page.evaluate(
            """() => ({
                p1: window.singleSim.cpu.sfr[window.singleSim.cpu.P1],
                cycles: window.singleSim.cpu.cycles
            })"""
        )
        if run_state["p1"] == 0xAA and run_state["cycles"] > 100:
            report.pass_("Assemble & Run Execution", f"P1=AAH, cycles={run_state['cycles']}")
        else:
            report.fail("Assemble & Run Execution", json.dumps(run_state))

        # 5. i18n & Guide Modal
        page.click("#btnLang")
        page.click('.lang-opt[data-lang="en"]')
        en_lbl = page.locator("#langCurrentLabel").inner_text().strip()
        page.click("#btnGuide")
        guide_open = page.locator("#guideModal").evaluate("el => el.classList.contains('open')")
        page.keyboard.press("Escape")
        guide_closed = not page.locator("#guideModal").evaluate("el => el.classList.contains('open')")
        page.click("#btnLang")
        page.click('.lang-opt[data-lang="zh-TW"]')
        zh_lbl = page.locator("#langCurrentLabel").inner_text().strip()
        if en_lbl == "EN" and zh_lbl == "中文" and guide_open and guide_closed:
            report.pass_("i18n & Guide Modal", "EN/中文 switch & Escape close OK")
        else:
            report.fail("i18n & Guide Modal", f"en={en_lbl}, zh={zh_lbl}, open={guide_open}, closed={guide_closed}")

        # 6. Zero JS / Console Errors
        if page_errors or console_errors:
            report.fail("Zero JS / Console Errors", f"pageErrors={page_errors}, consoleErrors={console_errors}")
        else:
            report.pass_("Zero JS / Console Errors", "0 uncaught errors")

        browser.close()

    return report.print_report()


def main():
    parser = argparse.ArgumentParser(description="Verify Single 8051 Simulator UI & Functionality")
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
