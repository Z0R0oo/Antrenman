const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:3, isMobile:true, hasTouch:true });
  const p = await ctx.newPage();
  await p.addInitScript(() => { const RD = Date; const fixed = new RD('2026-12-09T10:00:00').getTime();
    class D extends RD { constructor(...a){ super(...(a.length ? a : [fixed])); } static now(){ return fixed; } } window.Date = D;
    Object.defineProperty(navigator, 'standalone', {get:() => true}); });
  await p.goto('http://localhost:8765/index.html'); await p.evaluate(() => localStorage.clear());
  // Yalnızca görsel için örnek veri (uygulamaya konmaz)
  await p.evaluate(() => {
    const S = {v:1, created:'2026-11-16', updated:1, days:{}, tests:[{d:'2026-11-17', res:{pushup:20, rope:90, csquat:30, situp:25}}], bw:[], profile:{name:'', age:30, height:180, weight:88, sex:'m', goal:'lose', exp:'mid', targetKg:82, at:'2026-11-16'}, set:{cardio:30, lastBackup:'2026-12-08T20:00:00'},
      cali:{pushup:{unit:'reps',sets:3,per:12,step:2,hist:[]},rope:{unit:'sec',sets:3,per:55,step:15,hist:[]},csquat:{unit:'reps',sets:3,per:18,step:2,hist:[]},situp:{unit:'reps',sets:3,per:15,step:2,hist:[]}}};
    const fit = ['2026-11-16','2026-11-18','2026-11-20','2026-11-23','2026-11-25','2026-11-27','2026-11-30','2026-12-02','2026-12-04','2026-12-07'];
    const base = {bench:30, pullover:12, rgpd:35, row:35, military:20, curl:15, ohte:10, squat:40};
    fit.forEach((d, i) => { const f = {}; for (const k in base) { const w = base[k] + Math.floor(i / 2) * (['curl','ohte','pullover'].includes(k) ? 2 : 2.5); f[k] = {sets:[{w, r:12},{w, r:10 + (i % 2)},{w, r:9 + (i % 3)}], note:''}; } S.days[d] = {fit:f, cali:{}, cardio:{min:i % 4 ? 30 : 25, kind:'Koşu bandı'}, note:''}; });
    ['2026-11-17','2026-11-19','2026-11-24','2026-11-26','2026-12-01','2026-12-03','2026-12-08'].forEach((d, i) => { S.days[d] = {fit:{}, cali:{pushup:{sets:[12,12,10+(i%3)],t:{sets:3,per:12}}, rope:{sets:[55,50,45+i],t:{sets:3,per:55}}, csquat:{sets:[18,18,16],t:{sets:3,per:18}}, situp:{sets:[15,13,12],t:{sets:3,per:15}}}, cardio:{min:null,kind:''}, note:''}; });
    S.days['2026-12-09'] = {fit:{bench:{sets:[{w:42.5,r:12},{w:42.5,r:10},{w:42.5,r:null}],note:''}, pullover:{sets:[{w:20,r:12},{w:20,r:11},{w:20,r:10}],note:''}}, cali:{}, cardio:{min:null,kind:''}, note:''};
    S.bw = [{d:'2026-11-16',kg:88},{d:'2026-11-23',kg:87.4},{d:'2026-11-30',kg:86.9},{d:'2026-12-07',kg:86.3}];
    localStorage.kft_data_v1 = JSON.stringify(S); localStorage.kft_prev_day = '2026-12-09';
  });
  const shots = [];
  const snap = async n => { await p.waitForTimeout(250); await p.evaluate(() => document.getElementById('toast').hidden = true); await p.screenshot({ path:`m-${n}.png` }); shots.push(`m-${n}.png`); };
  await p.reload(); await p.waitForTimeout(300);
  await p.evaluate(() => window.scrollTo(0, 0)); await snap('bugun');
  await p.click('[data-id=bench]'); await p.waitForTimeout(400); await snap('bench');
  await p.click('text=Bitti'); await p.click('#tabs [data-tab=gelisim]'); await snap('gelisim');
  await p.click('#tabs [data-tab=koc]'); await snap('koc');
  // Ana ekran
  const icon = require('fs').readFileSync('../icon-512.png').toString('base64');
  const img = n => 'data:image/png;base64,' + require('fs').readFileSync(`m-${n}.png`).toString('base64');
  const frame = (src, cap) => `<figure><div class="ph"><div class="scr"><img src="${src}"><div class="di"></div></div></div><figcaption>${cap}</figcaption></figure>`;
  const home = `<div class="home"><div class="sb"><b>9:41</b></div><div class="grid">${Array.from({length:11}).map(() => '<i></i>').join('')}<div class="app"><img src="data:image/png;base64,${icon}"><span>Antrenman</span></div></div></div>`;
  const html = `<html><head><style>body{margin:0;background:radial-gradient(circle at 30% 20%,#17331f,#050505 60%);font-family:-apple-system,Inter,Helvetica,Arial,sans-serif;color:#f5f5f7;padding:70px 60px}
  h1{font-size:54px;margin:0 0 8px;letter-spacing:-.02em}p{color:#9a9aa0;font-size:24px;margin:0 0 50px}
  .row{display:flex;gap:46px;align-items:flex-start}figure{margin:0;text-align:center}figcaption{margin-top:22px;font-size:24px;color:#c8c8cc;font-weight:600}
  .ph{width:390px;height:844px;border-radius:62px;padding:14px;background:linear-gradient(145deg,#3a3a3e,#1a1a1c);box-shadow:0 40px 80px rgba(0,0,0,.6),inset 0 0 0 2px #4a4a4e}
  .scr{position:relative;width:100%;height:100%;border-radius:50px;overflow:hidden;background:#000}.scr img{width:100%;height:100%;object-fit:cover;object-position:top}
  .di{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:110px;height:32px;border-radius:18px;background:#000}
  .home{width:100%;height:100%;background:linear-gradient(160deg,#0f2a19,#020403 70%);position:relative}.sb{padding:16px 34px;font-size:16px}
  .grid{display:grid;grid-template-columns:repeat(4,64px);justify-content:space-between;gap:30px 0;padding:40px 28px}.grid i{display:block;width:64px;height:64px;border-radius:16px;background:rgba(255,255,255,.08)}
  .app{display:flex;flex-direction:column;align-items:center;gap:6px}.app img{width:64px;height:64px;border-radius:16px;box-shadow:0 0 0 2px #30d158}.app span{font-size:12px}
  </style></head><body><h1>Antrenman Günlüğü</h1><p>iPhone 14'te ana ekrandan açılan uygulama görünümü · ekranlardaki değerler örnektir</p>
  <div class="row"><figure><div class="ph"><div class="scr">${home}<div class="di"></div></div></div><figcaption>Ana ekran simgesi</figcaption></figure>
  ${frame(img('bugun'),'Bugün')}${frame(img('bench'),'Set kaydı')}${frame(img('gelisim'),'Gelişim')}${frame(img('koc'),'Koç')}</div></body></html>`;
  const q = await b.newPage({ viewport:{width:2420,height:1200}, deviceScaleFactor:1.5 });
  await q.setContent(html); await q.waitForTimeout(300);
  await q.screenshot({ path:'../telefon-gorunumu.png', fullPage:true });
  await b.close();
})();
