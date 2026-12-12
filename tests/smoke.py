"""Exercise the production build with a temporary loopback server and Chrome."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from time import sleep
from urllib.request import urlopen

from selenium import webdriver
from selenium.webdriver import ActionChains, Keys
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
OUT = ROOT / 'test-results'
OUT.mkdir(exist_ok=True)
assert (DIST / 'index.html').exists(), 'Run npm run build first'


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0] in ('/projects', '/experience', '/contact', '/writing'):
            self.path = '/index.html'
        super().do_GET()

    def log_message(self, *args):
        pass


def smoke(browser, url):
    wait = WebDriverWait(browser, 12)
    js = browser.execute_script

    def visible(selector):
        return next((item for item in browser.find_elements(By.CSS_SELECTOR, selector)
                     if item.is_displayed()), None)

    def find(selector):
        return wait.until(lambda _: visible(selector), selector)

    def button(text):
        return browser.find_element(By.XPATH, f'//button[normalize-space()="{text}"]')

    def click(element):
        js("arguments[0].scrollIntoView({block:'center',behavior:'instant'})", element)
        sleep(.45)
        element.click()

    def screenshot(name):
        sleep(.85)
        browser.save_screenshot(str(OUT / (name + '.png')))

    def width():
        return js('return [document.documentElement.scrollWidth,document.documentElement.clientWidth]')

    def check_avatar_cycle(size):
        # On touch screens the switch icon is hidden, so tap the avatar itself.
        control = ('[title="Click to change profile image"]' if size == 'mobile'
                   else '[aria-label="Switch profile image"]')
        for src in ('/steve-jobs.webp', '/sujal.jpg'):
            find(control).click()
            avatar = find(f'img[src="{src}"]')
            wait.until(lambda _: avatar.get_property('complete') and avatar.get_property('naturalWidth'))
            if src == '/steve-jobs.webp':
                assert 'Steve Jobs' in avatar.get_attribute('alt')
                screenshot(size + '-alternate')

    def viewport(w, h, mobile):
        browser.execute_cdp_cmd('Emulation.setDeviceMetricsOverride',
                                dict(width=w, height=h, deviceScaleFactor=1, mobile=mobile))

    viewport(1440, 960, False)
    browser.get(url)
    assert find('h1').text == 'Sujal Kamble'
    js("localStorage.setItem('theme','dark')")
    browser.refresh()
    find('#about')
    wait.until(lambda _: js('return [...document.images].every(i=>i.complete&&i.naturalWidth>0)'))
    sleep(1)
    screenshot('desktop')
    assert width()[0] == width()[1], width()
    print('Activity:', js('return document.getElementById("github").innerText').splitlines()[-3:])
    print('Counter:', js("return document.querySelector('h1').parentElement.innerText").splitlines()[-1])
    assert 'Anurag' not in js('return document.body.innerText')
    assert find('img[alt="Sujal Kamble"]').get_attribute('src').endswith('/sujal.jpg')
    favicon = js('return document.querySelector("link[rel=icon]").href')
    assert favicon.endswith('/steve-jobs.webp')
    assert 'First Class with Distinction' in find('#about').get_attribute('textContent')
    assert 'Open Source' not in js('return document.body.innerText')
    assert not browser.find_elements(By.CSS_SELECTOR, '#opensource')
    assert 'Writing will be available soon.' in find('#writing').text
    assert not browser.find_elements(By.CSS_SELECTOR, '#writing a')
    assert len(browser.find_elements(By.CSS_SELECTOR, '#projects img')) == 6
    assert js("return [...document.querySelectorAll('#projects h3')].map(h=>h.innerText)") == [
        'EcoRecycle Platform', 'BlogNest', 'DoubtSolver', 'DeepRAG Document Intelligence',
        'Employee Management System', 'Multi-Agent AI Router']
    assert js("""return [...document.querySelectorAll('#projects h3')].map(h=>
        !!h.parentElement.parentElement.parentElement.querySelector('a[aria-label$="live demo"]'))""") == [True]*4 + [False]*2
    for profile, value in [
        ('https://leetcode.com/u/kamblesujal000/', '1533'),
        ('https://leetcode.com/u/kamblesujal000/', '657'),
        ('https://www.codechef.com/users/kamblesujal00', '1131'),
        ('https://codeforces.com/profile/kamblesujal0000', '363'),
    ]:
        cells = browser.find_elements(By.CSS_SELECTOR, f'#achievements a[href="{profile}"]')
        assert any(value in cell.text and cell.find_elements(By.TAG_NAME, 'svg') for cell in cells)
    href = find('#contact a[href$=".pdf"]').get_attribute('href')
    with urlopen(href) as pdf:
        assert pdf.read(5) == b'%PDF-'
    check_avatar_cycle('desktop')
    assert js('return document.querySelector("link[rel=icon]").href') == favicon
    click(find('aside a[href="/#achievements"]'))
    wait.until(lambda _: abs(find('#achievements').rect['y'] - js('return scrollY')) < 100)
    screenshot('achievements')
    find('[aria-label="Toggle theme"]').click()
    browser.refresh()
    wait.until(lambda _: js('return document.documentElement.classList.contains("light")'))
    print('PASS desktop, images, links, PDF, avatar, theme', flush=True)
    def check_stack(size):
        stack = find('#skills')
        js("arguments[0].scrollIntoView({behavior:'instant'})", stack)
        screenshot(size + '-tech-stack')
        assert [b.text for b in stack.find_elements(By.TAG_NAME, 'button')] == [
            'All', 'Languages', 'Frontend', 'Backend', 'Databases', 'DevOps & Tools']
        assert 'LangGraph' not in stack.text and 'PyTorch' not in stack.text

    check_stack('desktop')
    click(button('Databases'))
    wait.until(lambda _: 'PostgreSQL' in find('#skills').text and 'JavaScript' not in find('#skills').text)
    click(button('Languages'))
    wait.until(lambda _: 'JavaScript' in find('#skills').text and 'PostgreSQL' not in find('#skills').text)
    assert '@sujalkamble007' in find('#github').text
    ActionChains(browser).key_down(Keys.CONTROL).send_keys('k').key_up(Keys.CONTROL).perform()
    search = find('input[placeholder^="Search pages"]')
    sleep(.4)
    search.send_keys('Go to Projects', Keys.ENTER)
    wait.until(lambda _: browser.current_url.endswith('/projects'))
    find('input[placeholder^="Search projects"]')
    screenshot('projects')
    assert 'Streamlit may ask' in find('#projects').text
    js('document.querySelectorAll("#projects h3")[2].scrollIntoView({block:"center",behavior:"instant"})')
    screenshot('projects-demos')
    js('window.scrollTo({top:0,behavior:"instant"})')
    for category, count, title in [('Fullstack', 5, 'Employee Management System'), ('GenAI', 3, 'DeepRAG Document Intelligence'), ('Backend', 3, 'Multi-Agent AI Router')]:
        button(category).click()
        wait.until(lambda _: len(browser.find_elements(By.CSS_SELECTOR,'#projects img')) == count and title in find('#projects').text)
    search = find('input[placeholder^="Search projects"]')
    search.send_keys('fastapi')
    wait.until(lambda _: len(browser.find_elements(By.CSS_SELECTOR,'#projects img')) == 1)
    click(button('Show engineering details'))
    wait.until(lambda _: 'Model Context Protocol' in find('#projects').text)
    search.send_keys('zzzz')
    wait.until(lambda _: 'No projects match' in find('#projects').text)
    search.send_keys(Keys.HOME, Keys.SHIFT, Keys.END, Keys.NULL, Keys.BACKSPACE)
    wait.until(lambda _: len(browser.find_elements(By.CSS_SELECTOR,'#projects img')) == 3)
    ActionChains(browser).key_down(Keys.CONTROL).send_keys('k').key_up(Keys.CONTROL).perform()
    search = find('input[placeholder^="Search pages"]')
    sleep(.4)
    search.send_keys('View BlogNest', Keys.ENTER)
    wait.until(lambda _: len(browser.find_elements(By.CSS_SELECTOR,'#projects img')) == 1 and find('#projects h3').text == 'BlogNest')
    print('PASS skills, GitHub handle, palette, projects, search, details and reset', flush=True)
    browser.get(url + '/experience')
    assert 'Americas Business Unit' in find('#capgemini').text
    assert 'Ansible' in find('#knorr-bremse').text and 'Express.js' in find('#knorr-bremse').text
    assert 'Remote' in find('#persistent').text
    screenshot('experience')
    assert 'Knorr-Bremse' in js('return document.body.innerText')
    assert 'LangGraph' in js('return document.body.innerText')
    assert 'BlueBit' in js('return document.body.innerText')
    js('document.getElementById("recognition").scrollIntoView({behavior:"instant"})')
    assert 'Amazon ML Summer School' in find('#recognition').text
    assert 'AWS Academy Cloud Foundations' in find('#recognition').text
    screenshot('recognition')
    browser.get(url + '/writing')
    assert 'Writing' in find('h1').text
    assert 'Writing will be available soon.' in find('#writing').text
    browser.get(url + '/contact')
    find('#contact')
    screenshot('contact')
    # Isolate the clipboard from the machine running Chrome.
    js("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}})")
    click(button('Copy email'))
    wait.until(lambda _: js('return window.copied') == 'kamblesujal.work@gmail.com')
    assert 'Copied' in find('#contact').text
    find('[aria-label="Toggle theme"]').click()
    browser.execute_cdp_cmd('Emulation.setEmulatedMedia', {'features': [{'name': 'prefers-reduced-motion', 'value': 'reduce'}]})
    viewport(390,844,True)
    browser.get(url)
    find('h1')
    find('img[src="/sujal.jpg"]')
    screenshot('mobile')
    check_avatar_cycle('mobile')
    check_stack('mobile')
    print('Mobile widths', width(), flush=True)
    assert width()[0] == width()[1], width()
    click(browser.find_element(By.CSS_SELECTOR, 'a[href="/experience#recognition"]'))
    wait.until(lambda _: browser.current_url.endswith('/experience#recognition'))
    wait.until(lambda _: 0 <= find('#recognition').rect['y'] - js('return scrollY') < 200)
    assert width()[0] == width()[1], width()
    screenshot('mobile-recognition')
    browser.get(url)
    find('h1')
    find('[aria-label="Toggle Mobile Menu"]').click()
    sleep(.35)
    find('header a[href="/contact"]').click()
    wait.until(lambda _: browser.current_url.endswith('/contact'))
    assert find('#contact a[href^="mailto:"]').get_attribute('href') == 'mailto:kamblesujal.work@gmail.com'
    assert find('#contact a[href*="linkedin.com"]').get_attribute('href').endswith('/sujalkamble007/')
    screenshot('mobile-contact')
    assert width()[0] == width()[1], width()
    browser.get(url + '/projects')
    find('#projects img')
    screenshot('mobile-projects')
    assert width()[0] == width()[1], width()
    click(button('GenAI'))
    wait.until(lambda _: len(browser.find_elements(By.CSS_SELECTOR,'#projects img')) == 3)
    click(button('Show engineering details'))
    wait.until(lambda _: '80%' in find('#projects').text)
    assert width()[0] == width()[1], width()
    print('PASS experience, writing, mobile menu, contact and project layout', flush=True)


if __name__ == '__main__':
    options = webdriver.ChromeOptions()
    options.add_argument('--headless=new')
    options.page_load_strategy = 'eager'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with webdriver.Chrome(options=options) as driver:
                try:
                    smoke(driver, 'http://127.0.0.1:' + str(server.server_port))
                except Exception:
                    driver.save_screenshot(str(OUT / 'failure.png'))
                    raise
        finally:
            server.shutdown()
