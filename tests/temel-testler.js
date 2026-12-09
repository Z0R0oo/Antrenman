const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 14'], acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const U = 'http://localhost:8765/index.html';
  const ok = (c, m) => console.log((c ? 'GEÇTİ ' : 'HATA  ') + m);
  // Sabit tarih: Pazartesi 7 Aralık 2026
  await p.addInitScript(() => { const RD = Date; const fixed = new RD(window.__d || '2026-12-07T10:00:00').getTime();
    class D extends RD { constructor(...a){ super(...(a.length ? a : [Number(localStorage.getItem('__now') || fixed)])); } static now(){ return Number(localStorage.getItem('__now') || fixed); } }
    window.Date = D; });
  await p.goto(U); await p.waitForTimeout(400);
  ok((await p.textContent('h1')).includes('Pazartesi'), 'Pazartesi açılıyor: ' + await p.textContent('h1'));
  ok(await p.locator('.row[data-act=ex]').count() === 8, '8 fitness hareketi listelendi');
  ok(await p.locator('text=Kardiyo').count() > 0, 'Kardiyo kartı var');
  await p.screenshot({ path: 's1-bugun.png' });
  // Bench press gir
  await p.click('[data-id=bench]');
  const sets = [[30,12],[35,10],[35,8]];
  for (let i = 0; i < 3; i++) { await p.fill(`[data-in=fw][data-i="${i}"]`, String(sets[i][0])); await p.fill(`[data-in=fr][data-i="${i}"]`, String(sets[i][1])); }
  await p.fill('#exn', 'İyi hissettim');
  await p.screenshot({ path: 's2-bench.png' });
  await p.click('text=Bitti');
  ok((await p.textContent('[data-id=bench]')).includes('3 set'), 'Bench kaydı listede görünüyor');
  // Kardiyo
  await p.click('.qk button[data-n="30"]');
  ok((await p.textContent('#cst')) === 'Tamamlandı', 'Kardiyo 30 dk tamamlandı');
  // reload persistence
  await p.reload(); await p.waitForTimeout(300);
  ok((await p.textContent('[data-id=bench]')).includes('3 set'), 'Yeniden açınca veri korunuyor');
  // Çarşamba'ya geç
  await p.evaluate(() => localStorage.setItem('__now', String(new Date(2026,11,9,10).getTime()))); await p.reload(); await p.waitForTimeout(300);
  ok((await p.textContent('h1')).includes('Çarşamba'), 'Çarşamba');
  ok((await p.textContent('[data-id=bench]')).includes('35×10'), 'Son antrenman özeti gösteriliyor');
  await p.click('[data-id=bench]');
  ok(await p.inputValue('[data-in=fw][data-i="1"]') === '35', 'Ağırlık sonraki antrenmana taşındı');
  ok((await p.textContent('.last')).includes('35 kg × 10'), 'Son antrenman kutusu: 35 kg × 10');
  await p.fill('[data-in=fw][data-i="2"]', '37,5');
  await p.fill('[data-in=fr][data-i="0"]', '12'); await p.fill('[data-in=fr][data-i="1"]', '10'); await p.fill('[data-in=fr][data-i="2"]', '8');
  await p.click('[data-act=fs][data-f=r][data-i="2"][data-n="1"]');
  ok(await p.inputValue('[data-in=fr][data-i="2"]') === '9', 'Tekrar + düğmesi çalışıyor');
  await p.click('text=Bitti'); await p.waitForTimeout(200);
  const t = await p.textContent('#toast'); ok(t.includes('rekor'), 'Rekor bildirimi: ' + t);
  // Salı kalistenik - önce test
  await p.evaluate(() => localStorage.setItem('__now', String(new Date(2026,11,10,10).getTime()))); await p.reload(); await p.waitForTimeout(300);
  ok((await p.textContent('h1')).includes('Perşembe'), 'Perşembe kalistenik');
  await p.click('text=Seviye testine başla');
  await p.fill('#t-pushup', '20'); await p.fill('#t-rope', '90'); await p.fill('#t-csquat', '30'); await p.fill('#t-situp', '25');
  await p.click('text=Testi kaydet');
  await p.screenshot({ path: 's3-test.png' });
  await p.click('text=Tüm önerileri uygula'); await p.waitForTimeout(200);
  ok((await p.textContent('#cc-pushup')).includes('3 set × 12 tekrar'), 'Şınav hedefi 3×12');
  ok((await p.textContent('#cc-rope')).includes('55 sn'), 'İp atlama hedefi 55 sn');
  for (const i of [0,1,2]) await p.fill(`[data-in=cali][data-id=pushup][data-i="${i}"]`, '12');
  await p.fill('[data-in=cali][data-id=situp][data-i="0"]', '15');
  ok((await p.textContent('#p-pushup')) === '%100', 'Şınav başarı %100');
  ok((await p.textContent('#dsucc')).includes('%33'), 'Günlük başarı: ' + await p.textContent('#dsucc'));
  await p.waitForTimeout(400); ok(await p.evaluate(() => document.getElementById('b-pushup').getBoundingClientRect().width / document.getElementById('b-pushup').parentElement.getBoundingClientRect().width) > 0.99, 'Şınav çubuğu dolu'); await p.screenshot({ path: 's4-kalistenik.png', fullPage: true });
  // Hedefler sekmesi + artırma
  await p.click('#tabs [data-tab=hedefler]');
  await p.click('[data-act=inc][data-id=pushup]');
  ok((await p.textContent('#view')).includes('3 × 14'), 'Hedef kademeli artırıldı 3×14');
  await p.screenshot({ path: 's5-hedefler.png' });
  // Gelişim
  await p.click('#tabs [data-tab=gelisim]'); await p.waitForTimeout(200);
  ok(await p.locator('#pfit polyline.ln').count() === 1, 'Ağırlık grafiği çizildi');
  await p.screenshot({ path: 's6-gelisim.png', fullPage: true });
  await p.click('[data-k=gen]'); await p.fill('#bwk', '82,4'); await p.click('text=Kilo kaydet');
  await p.screenshot({ path: 's7-genel.png', fullPage: true });
  await p.click('[data-k=cali]'); await p.waitForTimeout(100); await p.screenshot({ path: 's8-calgel.png', fullPage: true });
  // Geçmiş
  await p.click('#tabs [data-tab=gecmis]');
  ok(await p.locator('.row[data-act=open]').count() === 3, 'Geçmişte 3 gün');
  await p.screenshot({ path: 's9-gecmis.png' });
  // Yedek dışa / içe
  await p.click('#tabs [data-tab=ayarlar]');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('text=Yedek dosyası oluştur')]);
  const path = await dl.path(); const txt = require('fs').readFileSync(path, 'utf8');
  ok(JSON.parse(txt).data.days['2026-12-09'].fit.bench.sets.length === 3, 'Yedek dosyası doğru: ' + dl.suggestedFilename());
  await p.click('text=Tüm verileri sil'); await p.fill('#dlgi', 'sil'); await p.click('#dlgy'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.kft_data_v1).days).length) === 0, 'Veriler silindi');
  await p.setInputFiles('#file', path); await p.click('#dlgy'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => JSON.parse(localStorage.kft_data_v1).days['2026-12-07'].fit.bench.sets[1].w) === 35, 'Yedekten geri yüklendi');
  await p.screenshot({ path: 's10-ayarlar.png' });
  // Çevrimdışı
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(500);
  await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(300);
  ok((await p.textContent('h1')).length > 0 && await p.locator('#tabs').count() === 1, 'İnternetsiz açılıyor');
  await ctx.setOffline(false);
  // 360px genişlikte taşma kontrolü
  await p.setViewportSize({ width: 360, height: 740 });
  for (const tb of ['bugun','gelisim','hedefler','ayarlar','gecmis']) { await p.click(`#tabs [data-tab=${tb}]`); const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); ok(!ov, 'Taşma yok: ' + tb); }
  console.log('Konsol hataları:', errs.length ? errs : 'yok');
  await b.close();
})();
