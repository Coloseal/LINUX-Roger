// Check of the finished Linux app, run by the "Build Linux app" workflow under a virtual X11 screen (xvfb-run):
//   1. it starts and reaches the Roger sign-in page
//   2. holding the talk key (F8) is noticed, pressing another key meanwhile does NOT count as letting go, and releasing it does
// Usage: xvfb-run -a node linux-smoke.js <path to the built "roger" program>
const { spawn, execSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const exe = process.argv[2], PORT = 9334, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'roger-smoke-'));
const app = spawn(exe, ['--no-sandbox', `--user-data-dir=${prof}`, `--remote-debugging-port=${PORT}`], { stdio: 'inherit' });
let exited = null; app.on('exit', (c, s) => { exited = `exited early (code ${c}, signal ${s})`; });
let failed = false;
function report(ok, text) {                 // shows up at the top of the run page on GitHub
  console.log(`::${ok ? 'notice' : 'error'} title=Roger check::${ok ? 'PASSED' : 'FAILED'}: ${text}`);
  if (!ok) failed = true;
}
const finish = () => { try { app.kill(); } catch {} setTimeout(() => process.exit(failed ? 1 : 0), 800); };
(async () => {
  let page;
  for (let i = 0; i < 60 && !page && !exited; i++) {
    try { page = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === 'page'); } catch {}
    if (!page) await sleep(1000);
  }
  if (!page) { report(false, exited || 'no window appeared'); return finish(); }
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) pend[m.id](m); };
  const ev = (expr) => new Promise((res) => { const i = ++id; pend[i] = (m) => res(m.result && m.result.result ? m.result.result.value : undefined); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: expr, awaitPromise: true, returnByValue: true } })); });
  let ready = false;
  for (let i = 0; i < 120 && !ready && !exited; i++) { ready = await ev(`!!document.getElementById('loginForm')`); if (!ready) await sleep(1000); }
  report(!!ready, ready ? 'the app started and shows the Roger sign-in page' : (exited || 'the sign-in page never appeared'));
  if (!ready) return finish();

  await sleep(1500);
  const set = await ev(`window.bhr.setHotkey('talk', { code: 'F8' }).then(r => JSON.stringify({ ok: r.ok, failed: r.failed, pressOnly: r.pressOnly, error: r.error }))`);
  report(/"ok":true/.test(set || ''), `setting F8 as the global talk key: ${set}`);
  await ev(`window.__k = []; window.bhr.onHotkey((i, tracked) => window.__k.push({ e: 'press', i, tracked })); window.bhr.onHotkeyUp((i) => window.__k.push({ e: 'release', i })); 1`);
  const seen = async () => JSON.parse((await ev(`JSON.stringify(window.__k)`)) || '[]');
  const key = (a) => execSync('xdotool ' + a);
  key('keydown F8'); await sleep(700);
  let k = await seen(); const press = k.find((x) => x.e === 'press' && x.i === 'talk');
  report(!!press, press ? 'the global key press reached Roger' : 'the key press never arrived');
  report(!!press && press.tracked === true, 'Roger can watch the key until it is released (true hold-to-talk)');
  key('keydown w'); await sleep(300); key('keyup w'); await sleep(600);
  k = await seen(); report(!k.some((x) => x.e === 'release'), 'pressing another key while holding did not cut it off');
  key('keyup F8'); await sleep(500);
  k = await seen(); report(k.some((x) => x.e === 'release' && x.i === 'talk'), 'letting go of the key was noticed');
  finish();
})().catch((e) => { report(false, String((e && e.message) || e)); finish(); });
