from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="msedge")
    for width in [320, 390, 1440]:
        page = browser.new_page(viewport={"width": width, "height": 830}, reduced_motion="reduce")
        page.set_default_timeout(3500)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto("http://127.0.0.1:8174/", wait_until="domcontentloaded", timeout=12000)
        page.click("#hero .on .discover")
        page.get_by_role("button", name="Tea", exact=True).first.click()
        page.locator("#flavors", has_text="Fresh & green").get_by_text("Fresh & green").click()
        assert page.locator("#picks article").count() == 1
        page.click("#picks .favorite")
        page.click("#shelfLink")
        page.click(".entry .under")
        page.click("#jumpStory")
        page.click("[data-chapter='2']")
        assert "175" in page.locator(".scene article:visible").inner_text()
        page.fill("#cupNote", "Try iced <next> time")
        page.click("#noteForm button")
        page.reload(wait_until="domcontentloaded", timeout=12000)
        assert page.input_value("#cupNote") == "Try iced <next> time"
        page.click("#shelfLink")
        assert "<next>" in page.locator(".entry").inner_text()
        page.on("dialog", lambda d: d.accept())
        page.click("[data-remove]")
        assert page.locator(".entry").count() == 0
        if width == 390:
            page.route("**/peru-study.webp", lambda route: route.abort())
            page.route("**/peru-study-640.webp", lambda route: route.abort())
            page.evaluate("go('product:peru')")
            page.wait_for_function("""() => {
                let img=document.querySelector('.scene img');
                img.loading='eager';
                return img.currentSrc.endsWith('peru-study-240.webp') && img.naturalWidth>0
            }""")
        assert not errors, errors
        print(width, "OK")
        page.close()
