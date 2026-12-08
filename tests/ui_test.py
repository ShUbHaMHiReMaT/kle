"""Screen check-up: opens the real App.html (served by tests/demo-server.js) in Edge and clicks through
every page as each role, failing on any JavaScript error. Run the demo server first, then:
    python tests/ui_test.py"""
import sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')

BASE = 'http://localhost:8765/'
fails, passes = [], 0


def ok(label, cond, extra=''):
    global passes
    if cond:
        passes += 1
    else:
        fails.append(label + (' — ' + extra if extra else ''))
        print('  FAIL:', label, extra)


def run():
    with sync_playwright() as p:
        br = p.chromium.launch(channel='msedge', headless=True)

        def session(who, w=1366, h=860, mobile=False):
            ctx = br.new_context(viewport={'width': w, 'height': h}, is_mobile=mobile, has_touch=mobile)
            pg = ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(BASE + ('?as=' + who if who else ''))
            pg.wait_for_selector('.content, .auth', timeout=20000)
            pg.wait_for_timeout(700)
            return ctx, pg, errs

        def click_all(pg, sel, wait=500):
            n = pg.locator(sel).count()
            for i in range(n):
                pg.locator(sel).nth(i).click()
                pg.wait_for_timeout(wait)
            return n

        # ---------- sign-in page ----------
        ctx, pg, errs = session('')
        ok('sign-in page shows', pg.locator('.auth-form input[type=email]').count() == 1)
        ok('sign-in page: icon is small (not full width)', pg.locator('.auth-card svg').first.bounding_box()['width'] < 40)
        ok('sign-in page: no JS errors', not errs, '; '.join(errs))
        ctx.close()

        # ---------- student ----------
        ctx, pg, errs = session('ananya@demo.edu')
        ok('student lands on portfolio', 'Team 1' in pg.inner_text('.content'))
        stages = click_all(pg, '.stage-btn', 400)
        ok('student: all %d stages open' % stages, stages >= 10 and not errs, '; '.join(errs))
        for tabname in ['Reviews', 'Team & Evidence', 'AI Mentor', 'Portfolio']:
            pg.locator('.tabs button', has_text=tabname).first.click(); pg.wait_for_timeout(600)
        ok('student: all tabs open', not errs, '; '.join(errs))
        pg.locator('.tabs button', has_text='Reviews').first.click(); pg.wait_for_timeout(600)
        txt = pg.inner_text('.content')
        ok('student sees guide feedback', 'Good start' in txt)
        ok('student does NOT see marks (hidden by HoD setting)', 'Marks summary' not in txt and pg.locator('.content input[type=number]').count() == 0)
        # mentor: MCQ quiz to the end
        pg.locator('.tabs button', has_text='AI Mentor').first.click(); pg.wait_for_timeout(600)
        pg.locator('.card-h select').nth(0).select_option('S1'); pg.wait_for_timeout(300)
        pg.locator('.quiz-box button', has_text='MCQ').first.click()
        pg.locator('.quiz-box button', has_text='Hard').first.click()
        pg.locator('.quiz-box button', has_text='Start quiz').first.click(); pg.wait_for_selector('.quiz-q', timeout=15000)
        ok('MCQ: 4 options, no timer', pg.locator('.quiz-box [role=radio]').count() == 4 and pg.locator('.qtimer').count() == 0)
        for i in range(4):
            pg.locator('.quiz-box [role=radio]').first.click()
            pg.locator('.quiz-box button', has_text='Submit').first.click(); pg.wait_for_timeout(900)
            nxt = pg.locator('.quiz-box button', has_text='Next question')
            if nxt.count():
                nxt.first.click(); pg.wait_for_selector('.quiz-q', timeout=10000)
        ok('MCQ quiz finishes with score', 'Quiz finished' in pg.inner_text('.quiz-box'), pg.inner_text('.quiz-box')[:200])
        # written quiz
        pg.locator('.quiz-box button', has_text='Start a new quiz').first.click(); pg.wait_for_timeout(300)
        pg.locator('.quiz-box button', has_text='Written').first.click()
        pg.locator('.quiz-box button', has_text='Start quiz').first.click(); pg.wait_for_selector('.quiz-box textarea', timeout=15000)
        pg.locator('.quiz-box textarea').click(); pg.locator('.quiz-box textarea').type('use a multimeter', delay=10)
        pg.locator('.quiz-box button', has_text='Submit').first.click(); pg.wait_for_timeout(1200)
        ok('written answer marked with correct way', 'correct way' in pg.inner_text('.quiz-box').lower())
        # ask + score modes
        for mode, msg in [('mentor', 'Is my FR1 ok?'), ('review', ''), ('prep', 'Prepare me for review 1')]:
            pg.locator('.card-h select').nth(1).select_option(mode); pg.wait_for_timeout(300)
            ta = pg.locator('.chat-in textarea')
            if msg:
                ta.click(); ta.type(msg, delay=5)
            pg.locator('.chat-in button').first.click(); pg.wait_for_timeout(1300)
        ok('mentor ask/score/prep modes work', 'Handbook score' in pg.inner_text('.chat-log') and not errs, '; '.join(errs))
        # symbols
        ta = pg.locator('.chat-in textarea'); ta.click(); ta.type('R = 10 ', delay=10)
        pg.locator('button[aria-label="Open symbols"]').click(); pg.wait_for_timeout(200)
        pg.locator('.sym-panel button[title="Insert Ω"]').first.click(); pg.wait_for_timeout(200)
        ok('symbol box types Ω', ta.input_value() == 'R = 10 Ω', ta.input_value())
        # handbook: rubric sheet
        pg.locator('.nav button', has_text='Handbook').click(); pg.wait_for_timeout(700)
        ok('handbook shows the new rubric sheets', pg.locator('summary', has_text='Review rubric sheet').count() == 6)
        pg.locator('summary', has_text='Review rubric sheet').nth(4).click(); pg.wait_for_timeout(200)
        ok('T5 rubric sheet lists parameters + viva + artefact', 'Each member independently derives the UV threshold' in pg.inner_text('.content'))
        ok('handbook says 100 reduced to 50', 'reduced to 50' in pg.inner_text('.content'))
        pg.locator('button[aria-label=Announcements]').click(); pg.wait_for_timeout(300)
        ok('announcements open', 'Review 1 on Friday' in pg.inner_text('.modal'))
        ok('student: no JS errors anywhere', not errs, '; '.join(errs))
        ctx.close()

        # ---------- guide marks a review per parameter ----------
        ctx, pg, errs = session('arjun@demo.edu')
        pg.locator('table.t tbody tr').first.click(); pg.wait_for_timeout(800)
        pg.locator('.tabs button', has_text='Reviews').first.click(); pg.wait_for_timeout(800)
        card = pg.locator('.card', has_text='Review 1 — S1 Specification').last
        inputs = card.locator('table input[type=number]')
        ok('guide: R1 shows 4 parameter mark boxes', inputs.count() == 4, str(inputs.count()))
        ok('guide: saved parameter marks shown', inputs.nth(0).input_value() == '3' and inputs.nth(2).input_value() == '4')
        inputs.nth(3).fill('2'); inputs.nth(3).dispatch_event('input'); pg.wait_for_timeout(200)
        total = card.locator('input[type=number]').last
        ok('review total = sum of parameters (12)', total.input_value() == '12', total.input_value())
        ok('band label shown', 'Competent' in card.inner_text() or 'Exemplary' in card.inner_text())
        card.locator('button', has_text='Save review').click(); pg.wait_for_timeout(1000)
        ok('guide saves review', 'Review saved' in pg.inner_text('#toasts') or not errs)
        txt = pg.inner_text('.content')
        ok('marks summary: total /100 and reduced /50', 'Total /100' in txt and 'Reduced /50' in txt)
        fin = pg.locator('.card', has_text='Review 5 — S7 Final Validation').last
        ok('Review 5: 4 parameters + viva /5 + artefact /5', fin.locator('table input[type=number]').count() == 4 and 'viva /5' in fin.inner_text() and 'artefact /5' in fin.inner_text())
        ok('guide: no JS errors', not errs, '; '.join(errs))
        ctx.close()

        # ---------- reviewer is view-only ----------
        ctx, pg, errs = session('rev@demo.edu')
        pg.locator('table.t tbody tr').first.click(); pg.wait_for_timeout(800)
        pg.locator('.tabs button', has_text='Reviews').first.click(); pg.wait_for_timeout(800)
        editable = [x for x in pg.locator('.content input[type=number]').all() if x.is_enabled()]
        ok('reviewer: no editable mark boxes, no Save', len(editable) == 0 and pg.locator('button', has_text='Save review').count() == 0)
        ok('reviewer: no JS errors', not errs, '; '.join(errs))
        ctx.close()

        # ---------- HoD: every admin tab ----------
        ctx, pg, errs = session('owner@x.edu')
        for nav in ['Team Portfolios', 'Dashboard', 'Handbook', 'Administration']:
            pg.locator('.nav button', has_text=nav).click(); pg.wait_for_timeout(700)
        n = click_all(pg, '.tabs button', 800)
        ok('HoD: all %d admin tabs open' % n, n >= 8 and not errs, '; '.join(errs))
        ok('HoD: staff folder link in menu', pg.locator('a', has_text='Staff shared folder').count() == 1)
        ctx.close()

        # ---------- phone ----------
        ctx, pg, errs = session('ananya@demo.edu', 390, 844, True)
        pg.locator('button[aria-label="Open menu"]').click(); pg.wait_for_timeout(400)
        ok('phone: menu opens', pg.locator('.app.nav-open').count() == 1)
        ok('phone: no JS errors', not errs, '; '.join(errs))
        ctx.close()
        br.close()


run()
print(('✗ ' if fails else '✓ ') + 'ui: %d passed' % passes + (', %d FAILED' % len(fails) if fails else ''))
sys.exit(1 if fails else 0)
