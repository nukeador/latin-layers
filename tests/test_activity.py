"""Local mobile smoke/e2e, requires Python Playwright and installed Chromium."""
import contextlib
import functools
import http.server
from pathlib import Path
import threading
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            pass  # The browser may cancel a preload when switching songs.


@contextlib.contextmanager
def server():
    handler = functools.partial(Handler, directory=ROOT)
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{httpd.server_port}"
    finally:
        httpd.shutdown()
        httpd.server_close()


def run():
    with server() as base, sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        for width, height, song, count in [(390, 844, "toda", 10), (320, 768, "conteo", 9)]:
            page = browser.new_page(viewport={"width": width, "height": height},
                                    device_scale_factor=2, is_mobile=True, has_touch=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
            page.goto(base + "/?cancion=" + song)
            page.wait_for_function(f"rows.length==={count} && rows.filter(r=>r.enabled.checked).every(r=>r.buffer)", timeout=90000)
            # Use All to verify deterministic first tap from all.
            page.locator("#tab-activity").tap()
            page.wait_for_function(f"activityRows.children.length==={count}")
            page.locator("#activity-all").tap()
            buttons = page.locator(".activity-instrument")
            active = lambda: page.locator(".activity-instrument[aria-pressed=true]").count()
            assert active() == count
            gain_before = page.evaluate("rows.map(r=>r.volume.value)")
            page.locator("#play").tap()
            page.wait_for_function("playing && rows.filter(r=>r.enabled.checked).every(r=>r.source)", timeout=90000)
            page.evaluate("window.originalSources=rows.map(r=>r.source)")
            start = page.evaluate("position()")
            buttons.nth(1).tap(); assert active() == 1
            buttons.nth(0).tap(); assert active() == 2
            assert page.evaluate("rows.map(r=>r.volume.value)") == gain_before
            assert page.evaluate("rows.every((r,i)=>r.source===window.originalSources[i])")
            assert page.evaluate("rows.every(r=>(r.gain.gain.value>0)===audible(r))")
            assert page.evaluate("position()>= " + str(start))
            buttons.nth(1).tap(); assert active() == 1
            buttons.nth(0).tap(); assert active() == count
            assert page.evaluate("playing && rows.every((r,i)=>r.source===window.originalSources[i])")
            buttons.nth(0).tap(); assert active() == 1
            buttons.nth(0).tap(); assert active() == count
            # A normal mute in Mix keeps its existing behavior; Activity All intentionally restores all non-reference tracks.
            page.locator("#tab-mix").tap()
            page.locator(".pista:not([hidden]) .mute").first.tap()
            assert page.evaluate("rows.filter(audible).length") == count-1
            page.locator("#tab-activity").tap()
            assert active() == count-1
            page.locator("#activity-all").tap(); assert active() == count
            page.wait_for_function("rows.filter(audible).every(r=>r.source)")
            page.evaluate("window.originalSources=rows.map(r=>r.source)")
            buttons.nth(0).tap(); buttons.nth(1).tap(); assert active() == 2
            page.locator("#tab-mix").tap()
            assert page.evaluate("rows.filter(audible).length") == 2
            page.locator("#tab-activity").tap(); assert active() == 2
            assert page.evaluate("playing && rows.every((r,i)=>r.source===window.originalSources[i])")
            page.locator("#pause").tap()
            paused = page.evaluate("offset")
            page.wait_for_timeout(200)
            assert page.evaluate("offset") == paused
            page.locator("#posicion").evaluate("(e)=>{e.value=90;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
            page.wait_for_function("Math.abs(offset-90)<.01")
            page.wait_for_timeout(100)
            wave=page.locator(".activity-wave").first
            window_start,_,span,_=map(float,wave.get_attribute("viewBox").split())
            assert span==60 and window_start<=90<=window_start+span
            assert abs(float(page.locator("#activity-tracks").evaluate("(e)=>parseFloat(e.style.getPropertyValue('--progress'))")) - (90-window_start)/span*100)<.1
            page.locator("#activity-zoom-out").tap();page.locator("#activity-zoom-out").tap()
            assert float(wave.get_attribute("viewBox").split()[2])==page.evaluate("duration")
            assert abs(float(page.locator("#activity-tracks").evaluate("(e)=>parseFloat(e.style.getPropertyValue('--progress'))")) - 90/page.evaluate("duration")*100)<.1
            page.locator("#activity-zoom-in").tap();page.locator("#activity-zoom-in").tap()
            assert float(wave.get_attribute("viewBox").split()[2])==60
            page.locator("#activity-zoom-in").tap()
            assert float(wave.get_attribute("viewBox").split()[2])==30 and page.locator("#activity-zoom-in").is_disabled()
            page.locator("#activity-zoom-out").tap()
            assert float(wave.get_attribute("viewBox").split()[2])==60
            # Click position inside zoomed graph; it must seek to absolute song time.
            rect=wave.bounding_box();start=float(wave.get_attribute("viewBox").split()[0])
            wave.click(position={"x":rect["width"]*.25,"y":rect["height"]/2})
            assert abs(page.evaluate("offset")-(start+15))<1
            page.locator("#posicion").evaluate("(e)=>{e.value=90;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
            page.wait_for_function("Math.abs(offset-90)<.01")
            page.wait_for_timeout(100)
            page.locator("#play").tap(); page.wait_for_function("playing")
            sources_before_zoom=page.evaluate("window.zoomSources=rows.map(r=>r.source); true")
            before_zoom=page.evaluate("position()")
            page.locator("#activity-zoom-in").tap();page.locator("#activity-zoom-out").tap()
            assert page.evaluate("playing&&rows.every((r,i)=>r.source===window.zoomSources[i])")
            assert abs(page.evaluate("position()")-before_zoom)<2
            # Follow at the right edge without seeking or restarting.
            page.evaluate("activityWindowStart=position()-45;activityPaintedWindow=null")
            page.wait_for_timeout(200)
            first=page.evaluate("activityWindowStart")
            page.wait_for_timeout(700)
            assert page.evaluate("activityWindowStart")>first
            assert page.evaluate("playing&&rows.every((r,i)=>r.source===window.zoomSources[i])")
            page.locator("#loop").check()
            page.wait_for_function("playing && currentLoop")
            page.locator("#posicion").evaluate("(e)=>{e.value=Number(e.max)-.2;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
            page.wait_for_function("playing && currentLoop && position()<5",timeout=10000)
            page.locator("#pause").tap()
            page.locator("#posicion").evaluate("(e)=>{e.value=90;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
            assert active() == 2
            assert not errors, errors
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if os.environ.get("ACTIVITY_SCREENSHOT_DIR"):
                page.evaluate("window.scrollTo(0,0); document.activeElement?.blur()")
                page.wait_for_timeout(200)
                page.screenshot(path=str(Path(os.environ["ACTIVITY_SCREENSHOT_DIR"])/f"activity-zoom-{width}.png"),full_page=True)
                page.locator("#activity-zoom-out").tap();page.locator("#activity-zoom-out").tap();page.evaluate("window.scrollTo(0,0); document.activeElement?.blur()")
                page.wait_for_timeout(100)
                page.screenshot(path=str(Path(os.environ["ACTIVITY_SCREENSHOT_DIR"])/f"activity-full-{width}.png"),full_page=True)
            # Song picker loads another manifest and new independent audio state.
            other="conteo" if song=="toda" else "toda"
            page.locator("#cancion").select_option(other)
            page.wait_for_function(f"activityManifest && activityManifest.id.startsWith('{ 'conteo' if other=='conteo' else 'toda'}')")
            assert page.evaluate("!playing && offset===0 && !activityMode")
            page.close()
            print(f"{song} {width}x{height}: OK",flush=True)
        browser.close()


if __name__ == "__main__":
    run()
