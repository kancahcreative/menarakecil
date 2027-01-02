// Online: tiap pemain menyiarkan posisinya lewat Supabase Realtime (tanpa database).
$('go').addEventListener('click', () => {
  const net = $('net'), cfg = window.SUPA || {};
  if (!cfg.url || !cfg.key || !window.supabase) { net.textContent = 'Mode sendiri'; return; }
  const id = Math.random().toString(36).slice(2), peers = new Map();
  const room = (new URLSearchParams(location.search).get('rumah') || 'umum').replace(/[^a-z0-9-]/gi, '').slice(0, 20);
  const ch = window.supabase.createClient(cfg.url, cfg.key).channel('rumah-' + room);
  const name = $('tag').textContent.slice(0, 14);
  const num = (v, a, b) => Math.min(b, Math.max(a, Number(v) || 0));
  const drop = key => { const p = peers.get(key); if (!p) return; S.remove(p.g); p.el.remove(); peers.delete(key); };
  ch.on('broadcast', { event: 'p' }, ({ payload: d }) => {
    if (!d || typeof d.id !== 'string') return;
    let p = peers.get(d.id);
    if (!p) {
      if (peers.size >= 15) return;
      const g = make({ h: chars[num(d.c, 0, chars.length - 1) | 0].h, s: shirts[num(d.b, 0, shirts.length - 1) | 0], p: '#2f3554' }, skins[num(d.s, 0, skins.length - 1) | 0]);
      const el = document.createElement('div');
      el.style.cssText = 'position:fixed;transform:translate(-50%,-100%);background:#fff;border-radius:8px;padding:1px 8px;pointer-events:none';
      el.textContent = String(d.n || 'Tamu').slice(0, 14);
      document.body.append(el);
      p = { g, el }; peers.set(d.id, p); g.position.set(num(d.x, -5.5, 5.5), 0, num(d.z, -4.4, 4.5));
    }
    Object.assign(p, { x: num(d.x, -5.5, 5.5), z: num(d.z, -4.4, 4.5), r: num(d.r, -99, 99), m: !!d.m, seen: Date.now() });
  });
  ch.on('broadcast', { event: 'bye' }, ({ payload }) => drop(payload.id));
  let ready = false;
  ch.subscribe(status => { ready = status === 'SUBSCRIBED'; if (!ready) net.textContent = 'Menyambungkan…'; });
  let prev = '', at = 0;
  setInterval(() => {
    if (!ready) return;
    peers.forEach((p, key) => { if (Date.now() - p.seen > 7000) drop(key); });
    net.textContent = (peers.size + 1) + ' tamu di rumah';
    const d = { id, n: name, c: ci, s: si, b: bi, x: +me.position.x.toFixed(2), z: +me.position.z.toFixed(2), r: +me.rotation.y.toFixed(2), m: t > 0 };
    const now = JSON.stringify(d);
    if (now === prev && Date.now() - at < 2000) return;
    prev = now; at = Date.now();
    ch.send({ type: 'broadcast', event: 'p', payload: d });
  }, 150);
  addEventListener('pagehide', () => ch.send({ type: 'broadcast', event: 'bye', payload: { id } }));
  const v3 = new T.Vector3();
  (function draw() {
    requestAnimationFrame(draw);
    peers.forEach(p => {
      const g = p.g;
      g.position.x += (p.x - g.position.x) * .2; g.position.z += (p.z - g.position.z) * .2; g.rotation.y = p.r;
      const w = p.m ? Math.sin(Date.now() / 110) * .55 : 0, { legs, arms } = g.userData;
      legs[0].rotation.x = arms[1].rotation.x = w; legs[1].rotation.x = arms[0].rotation.x = -w;
      v3.set(g.position.x, 3.35, g.position.z).project(C);
      p.el.style.left = (v3.x + 1) / 2 * innerWidth + 'px'; p.el.style.top = (1 - v3.y) / 2 * innerHeight + 'px';
    });
  })();
}, { once: true });
