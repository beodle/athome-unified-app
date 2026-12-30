/* 콘텐츠 캘린더 시트 읽기와 앱 사본(Firestore calendarEvents) 맞추기.
   셸(index.html)과 calendar.html이 함께 쓴다. 맞추기는 셸에서 돈다. 메뉴를 옮기면 캘린더 iframe의 작업은
   중간에 끊기고, Firestore는 다른 창에서 만든 객체를 받지 않기 때문이다. 그래서 밖에서는 문자열과 숫자만 받는다.
   사본의 문서 이름은 시트 행 번호라서, 행이 하나 지워지면 아래 일정이 모두 한 칸씩 어긋난다. */
window.athomeSheet = (() => {
  'use strict';
  const KEYS = ['date', 'title', 'channel', 'note', 'url'];
  const same = (a, b) => KEYS.every(k => String(a[k] || '').trim() === String(b[k] || '').trim());
  const sameAll = (a, b) => a.length === b.length && a.every((ev, i) => same(ev, b[i]));

  async function read(url, token) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(json.error?.message || `HTTP ${res.status}`), { status: res.status });
    const [head = [], ...rows] = json.values || [];
    const header = head.map(h => String(h).trim());
    if (!header.includes('시기') || !header.includes('주요 주제')) throw new Error('시트의 제목 줄을 확인하지 못해 저장하지 않았어요.');
    const cell = (row, name) => { const i = header.indexOf(name); return i < 0 ? '' : String(row[i] ?? '').trim(); };
    return { header, events: rows.map((row, i) => ({
      _rowIndex: i + 2, // calendar_sync.py와 같은 규칙
      date: cell(row, '시기'), title: cell(row, '주요 주제'), channel: cell(row, '채널'), note: cell(row, '비고'),
      url: cell(row, 'URL') || cell(row, 'url') || cell(row, '링크'),
    })) };
  }

  // 시트와 다른 문서만 바꾼다
  async function write(events) {
    if (!events.length) throw new Error('시트가 비어 있어 사본을 바꾸지 않음'); // calendar_sync.py처럼 사본을 보호한다
    const db = window.__athomeDb__, col = db.collection('calendarEvents'), jobs = [];
    const old = new Map((await limit(col.get())).docs.map(doc => [doc.id, doc.data()]));
    for (const ev of events) {
      const id = String(ev._rowIndex), before = old.get(id);
      old.delete(id);
      if (!before || !same(before, ev)) jobs.push(b => b.set(col.doc(id), Object.fromEntries(KEYS.map(k => [k, ev[k]])), { merge: true }));
    }
    for (const id of old.keys()) jobs.push(b => b.delete(col.doc(id)));
    for (let i = 0; i < jobs.length; i += 400) {
      const batch = db.batch();
      jobs.slice(i, i + 400).forEach(job => job(batch));
      const sent = batch.commit();
      try { await limit(sent); }
      catch (err) { sent.then(() => mirror(last.url, last.token), () => {}); throw err; } // 포기한 쓰기가 늦게 도착하면 그 사이 바뀐 내용을 덮었을 수 있어 다시 맞춘다
    }
  }

  // 응답이 없는 요청을 끝없이 기다리면 뒤의 맞추기까지 모두 멈춘다. 단계마다 끊고 다음 요청에서 새로 시작한다
  const limit = work => {
    let timer;
    return Promise.race([work, new Promise((_, no) => { timer = setTimeout(no, api.timeout, new Error('응답이 없어 중단')); })]).finally(() => clearTimeout(timer));
  };

  let asked = 0, last = null, work = null;
  async function once({ url, token, delay }) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    let { events } = await limit(read(url, token));
    for (let round = 0; ; round++) {
      await write(events);
      // 쓰는 사이 누가 시트를 고쳤으면 방금 쓴 사본이 옛 내용일 수 있다. 다시 읽어 확인한다
      const now = (await limit(read(url, token))).events;
      if (sameAll(events, now)) return events;
      if (round === 3) throw new Error('시트가 계속 바뀌고 있음');
      events = now;
    }
  }
  async function run() {
    let done, events;
    do {
      done = asked;
      try { events = await once(last); }
      catch (err) { events = null; console.warn('[calendar] 앱 사본을 시트와 맞추지 못함 (다음 자동 동기화에서 따라잡음):', err); }
    } while (done !== asked);
    work = null; // 끝난 것을 확인한 바로 그 자리에서 비워야 다음 요청을 놓치지 않는다
    return events;
  }
  // 맞춘 시트 내용으로 끝난다. 실패하면 null. 도는 중에 또 부르면 끝난 뒤 한 번 더 맞춘다
  function mirror(url, token, delay = 0) {
    asked += 1;
    last = { url, token, delay };
    return work || (work = run());
  }
  // 도는 중이면 끝날 때까지, 길어도 ms까지만 기다린다. 사본을 읽기 전에 불러 옛 행 번호를 쓰지 않게 한다
  const settled = (ms = 4000) => work ? Promise.race([work, new Promise(resolve => setTimeout(resolve, ms))]) : Promise.resolve();
  const api = { same, read, mirror, settled, pending: () => work, timeout: 15000 };
  return api;
})();
