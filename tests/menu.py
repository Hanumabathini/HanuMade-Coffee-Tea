from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(2500)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto("http://127.0.0.1:8174/", wait_until="domcontentloaded", timeout=12000)
    for width in (1440,1081,1080,768,390,320):
        page.set_viewport_size(dict(width=width,height=820))
        mobile = width <= 1080
        trigger = "#burger" if mobile else "#shopBtn"
        panel = "#navDrawer" if mobile else "#shopMenu"
        page.click(trigger)
        if mobile:
            page.click(".mnav summary")
        assert page.locator(panel).is_visible()
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        page.keyboard.press("Escape")
        assert not page.locator(panel).is_visible()
        assert page.locator(trigger).evaluate("e=>e===document.activeElement")
        page.click(trigger)
        if mobile:
            page.locator(".mnav summary").nth(1).click()
        page.locator(panel+" [data-go='collection:teas']").click()
        assert page.evaluate("route==='collection:teas'")
        assert not page.locator(panel).is_visible()
        assert page.evaluate("document.body.style.overflow!=='hidden'")
        page.click("#searchBtn")
        page.keyboard.press("Escape")
        page.click("#cartBtn")
        page.keyboard.press("Escape")
        print(width, "OK")
    for width in (1440,390):
        page.set_viewport_size(dict(width=width,height=850))
        mobile = width==390
        panel = "#navDrawer" if mobile else "#shopMenu"
        for link in page.locator(panel+" [data-go]").all():
            page.click("#burger" if mobile else "#shopBtn")
            link.evaluate("el=>{let d=el.closest('details');if(d)d.open=true}")
            target=link.get_attribute("data-go")
            link.click()
            assert page.evaluate("route")==target, target
            assert not page.locator(panel).is_visible()
    assert not errors, errors
