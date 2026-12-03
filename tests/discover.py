import asyncio, os
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    b=await p.chromium.launch(proxy={'server':px,'bypass':'localhost,127.0.0.1'} if px else None, args=['--ignore-certificate-errors'])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,ignore_https_errors=True)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8766/index.html'); await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/d0_home.png')
    await pg.click('nav button:has-text("Discover")'); await pg.wait_for_timeout(300)
    await pg.fill('input[name=q]','chicken'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(4000)
    await pg.screenshot(path='/tmp/d1_results.png')
    n=await pg.locator('.tile').count(); print('results',n)
    await pg.locator('.tile').first.click(); await pg.wait_for_timeout(3000)
    await pg.screenshot(path='/tmp/d2_meal.png',full_page=True)
    await pg.click('button:has-text("Cook it now")'); await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/tmp/d3_cook.png')
    print('recipes', await pg.evaluate("S.recipes.length"), await pg.evaluate("JSON.stringify(S.recipes.at(-1).safety)"), await pg.evaluate("cook.steps.length"))
    await pg.click('nav button:has-text("Vault")') if await pg.locator('nav button:visible').count() else None
    await pg.evaluate("go({tab:'find'})"); await pg.wait_for_timeout(200)
    await pg.click('button:has-text("Surprise me")'); await pg.wait_for_timeout(3000)
    print('random title:', await pg.locator('h1').first.inner_text())
    await pg.evaluate("go({tab:'find'});disc.mode='ing';render()"); await pg.wait_for_timeout(200)
    await pg.fill('input[name=q]','ground beef'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(3000)
    print('ground beef results', await pg.locator('.tile').count())
    print('ERRORS',errs)
    await b.close()
asyncio.run(main())
