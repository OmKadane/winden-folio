/* Winden Folio · Om Kadane: all page behaviour. Loaded with <script src="script.js" defer>. */

        // ==========================================================================
// Setup, helpers and sticker art
// ==========================================================================
const $ = s => document.querySelector(s)
            , NS = 'http://www.w3.org/2000/svg'
            , things = $('#things')
            , draw = $('#draw')
            , still = matchMedia('(prefers-reduced-motion:reduce)').matches;
        const O = 'stroke="#2c2a2e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
        const face = '<path d="M19 24v1M29 24v1M20 30q4 3 8 0" fill="none" ' + O + '/>';
        const art = {
            Tree: `<path d="M21 36h6v8h-6z" fill="#a8744a" ${O}/><path d="M24 4l9 13h-5l8 11h-5l8 10H9l8-10h-5l8-11h-5z" fill="#5bae7a" ${O}/><g fill="#fbdc7a"><circle cx="22" cy="17" r="2"/><circle cx="28" cy="26" r="2"/><circle cx="19" cy="32" r="2"/></g>`,
            Gift: `<path d="M8 20h32v22H8zM5 14h38v8H5z" fill="#e8706a" ${O}/><path d="M24 14v28" stroke="#fbdc7a" stroke-width="5"/><path d="M24 14C10 14 14 2 24 14zM24 14C38 14 34 2 24 14z" fill="#fbdc7a" ${O}/>`,
            Snowman: `<circle cx="24" cy="34" r="11" fill="#fff" ${O}/><circle cx="24" cy="17" r="8" fill="#fff" ${O}/><path d="M16 9h16M19 9V3h10v6" fill="#2c2a2e" ${O}/><path d="M24 18l7 1.500-7 1z" fill="#f0913e" stroke="#f0913e"/><path d="M17 25q7 4 14 0" fill="none" stroke="#d8404a" stroke-width="4" stroke-linecap="round"/><g fill="#2c2a2e"><circle cx="21" cy="15" r="1.300"/><circle cx="27" cy="15" r="1.300"/><circle cx="24" cy="32" r="1.400"/><circle cx="24" cy="37" r="1.400"/></g>`,
            Cane: `<path d="M17 43V17c0-14 17-14 17 0v3" fill="none" stroke="#2c2a2e" stroke-width="11" stroke-linecap="round"/><path d="M17 43V17c0-14 17-14 17 0v3" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M17 43V17c0-14 17-14 17 0v3" fill="none" stroke="#d8404a" stroke-width="7" stroke-dasharray="6 6"/>`,
            Star: `<path d="M24 4l6 12 13 2-10 9 3 14-12-7-12 7 3-14L5 18l13-2z" fill="#fbdc7a" ${O}/>${face}`,
            Heart: `<path d="M24 42C4 28 4 12 14 9q7-2 10 6 3-8 10-6c10 3 10 19-10 33z" fill="#f4a9bd" ${O}/>`,
            Raincoat: `<path d="M12 42l3-19 5-4c-2-8 2-13 4-13s6 5 4 13l5 4 3 19z" fill="#f0b429" ${O}/><ellipse cx="24" cy="14" rx="5" ry="6" fill="#2c2a2e"/><path d="M24 20v22M17 30h4M27 30h4" fill="none" ${O}/>`,
            Triquetra: `<circle cx="24" cy="24" r="19" fill="#172a31" ${O}/><g fill="none" stroke="#ffc247" stroke-width="2.4" stroke-linejoin="round"><circle cx="24" cy="24" r="10"/><path d="M24 9a13 13 0 0111 20 13 13 0 01-22 0A13 13 0 0124 9z"/></g>`,
            Lantern: `<path d="M18 39h12v4H18zM16 14q8-9 16 0" fill="none" ${O}/><circle cx="24" cy="25" r="11" fill="#ffdc7a" ${O}/><circle cx="24" cy="25" r="5" fill="#fff7d6"/><path d="M24 14v-3" ${O}/>`,
            Hourglass: `<path d="M13 6h22M13 42h22" ${O}/><path d="M16 6c0 10 8 14 8 18s-8 8-8 18h16c0-10-8-14-8-18s8-8 8-18z" fill="#fdf0c4" ${O}/><path d="M18 39h12c-1-5-4-8-6-10-2 2-5 5-6 10z" fill="#e8ae1c"/>`,
            Barrel: `<rect x="12" y="7" width="24" height="34" rx="4" fill="#f2c12e" ${O}/><path d="M12 16h24M12 32h24" ${O}/><circle cx="24" cy="24" r="4.5" fill="#2c2a2e"/><circle cx="24" cy="24" r="1.5" fill="#f2c12e"/>`,
            Cave: `<path d="M6 40L13 18l11-8 11 8 7 22z" fill="#6f8b99" ${O}/><path d="M16 40V27c0-6 4-10 8-10s8 4 8 10v13z" fill="#0d191e" ${O}/><circle cx="24" cy="30" r="5" fill="#ffc247" opacity=".85"/>`
        };
        const svg = (n, s = 56) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}">${art[n]}</svg>`;

        // ==========================================================================
// Page layout: placing things and fitting each page to the window
// ==========================================================================
let view = 'home';
        function add(x, y, html) {
            const d = document.createElement('div');
            d.className = 'thing';
            d.dataset.v = view;
            d.style.left = x + 'px';
            d.style.top = y + 'px';
            d.innerHTML = html;
            things.append(d);
            return d
        }
        function path(d, color) {
            const p = document.createElementNS(NS, 'path');
            p.setAttribute('d', d);
            p.dataset.v = view;
            for (const [k, v] of [['fill', 'none'], ['stroke', color], ['stroke-width', 4], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']])
                p.setAttribute(k, v);
            draw.append(p);
            return p
        }
        function size() {
            draw.style.width = innerWidth + 'px';
            draw.style.height = innerHeight + 'px'
        }
        function fit() {
            const s = $('#' + view)
                , small = innerWidth <= 600
                , home = view == 'home'
                , aw = innerWidth - (innerWidth > 1000 ? 220 : home ? 90 : view == 'about' ? 76 : 24)
                , ah = innerHeight - (small ? 190 : 150);
            let best = null;
            for (const w of small ? [innerWidth - 24] : ({
                home: [660],
                work: [960],
                hi: [620],
                ny2027: [880],
                notfound: [620]
            })[view] || [560, 680, 800, 900, 1000, 1100, 1200, 1300]) {
                s.style.width = w + 'px';
                s.style.height = '';
                const k = small ? 1 : Math.min(home || view == 'hi' ? 1.25 : 1.15, aw / w, ah / s.offsetHeight);
                if (!best || k > best.k)
                    best = {
                        w,
                        k
                    }
            }
            s.style.width = best.w + 'px';
            if (small && s.offsetHeight > ah)
                s.style.height = ah + 'px';
            s.style.transform = `translate(-50%,-50%) scale(${best.k})`;
            s.style.marginTop = small ? '12px' : '-10px'
        }
        // ==========================================================================
// Navigation hash, bottom toolbar, stickers, drawing pen and text tool
// ==========================================================================
let tool = 'move'
            , sticker = 'Tree'
            , line = null
            , noteIdx = 0;
        const noteYears = ['1953', '1986', '2019', '2052'];
        Object.keys(art).forEach(n => {
            const b = document.createElement('button');
            b.innerHTML = svg(n, 36);
            b.setAttribute('aria-label', n);
            if (n == sticker)
                b.className = 'on';
            b.onclick = () => {
                sticker = n;
                document.querySelectorAll('#tray button').forEach(x => x.classList.toggle('on', x == b));
                sfx.tap()
            }
                ;
            $('#tray').append(b)
        }
        );
        document.querySelectorAll('#bar [data-t]').forEach(b => b.onclick = () => {
            tool = b.dataset.t;
            document.querySelectorAll('#bar [data-t]').forEach(x => x.classList.toggle('on', x == b));
            $('#tray').classList.toggle('open', tool == 'sticker');
            document.body.classList.toggle('tooling', tool != 'move');
            sfx.tap()
        }
        );
        draw.addEventListener('pointerdown', e => {
            e.preventDefault();
            const x = e.clientX
                , y = e.clientY;
            if (tool == 'sticker') {
                add(x, y, svg(sticker));
                sfx.pop()
            }
            if (tool == 'frame') {
                const yr = noteYears[noteIdx++ % noteYears.length]
                    , d = add(x, y, `<div class="winden-note"><span class="note-year">${yr}</span><div class="note-body" contenteditable="true" data-placeholder="Leave a note in time..."></div></div>`);
                const body = d.querySelector('.note-body');
                setTimeout(() => body.focus(), 0);
                sfx.pop()
            }
            if (tool == 'text') {
                const d = add(x, y, '');
                d.classList.add('typed');
                d.contentEditable = true;
                d.onblur = () => {
                    if (!d.textContent.trim())
                        d.remove()
                }
                    ;
                setTimeout(() => d.focus(), 0);
                sfx.tap()
            }
            if (tool == 'draw') {
                draw.setPointerCapture(e.pointerId);
                line = path(`M${x} ${y}l.1 .1`, '#e8706a');
                sfx.brush()
            }
        }
        );
        draw.addEventListener('pointermove', e => {
            if (line) {
                line.setAttribute('d', line.getAttribute('d') + ` L${e.clientX} ${e.clientY}`);
                sfx.brush()
            }
        }
        );
        addEventListener('pointerup', () => line = null);
        addEventListener('pointercancel', () => line = null);
        $('#dark').onclick = () => {
            const isDark = document.body.classList.toggle('dark');
            sfx.theme(isDark);
            triggerFlicker()
        };
        $('#clear').onclick = () => {
            things.innerHTML = '';
            draw.innerHTML = '';
            sfx.clear()
        }
            ;
        // ==========================================================================
// Contact: email and copy buttons
// ==========================================================================
// The Email button opens the visitor's own email app. Copy is for people without one.
        $('#copy').onclick = () => {
            const b = $('#copy')
                , done = t => {
                    b.textContent = t;
                    clearTimeout(b.t);
                    b.t = setTimeout(() => b.textContent = 'Copy email', 2200)
                }
                , no = () => done('Copy it below');
            sfx.copy();
            try {
                navigator.clipboard.writeText('omkadane5@gmail.com').then(() => done('Copied!'), no)
            } catch {
                no()
            }
        }
            ;

        // On a phone, tap a letter to hear from them
        document.querySelectorAll('#crew button').forEach((b, i) => b.onclick = () => {
            document.querySelectorAll('#crew .say').forEach(x => x.classList.remove('say'));
            b.classList.add('say');
            clearTimeout(b.t);
            b.t = setTimeout(() => b.classList.remove('say'), 2200);
            sfx.badge(i)
        }
        );

        // ==========================================================================
// Visitor pointer and glitter
// ==========================================================================
const arrow = c => `<svg viewBox="0 0 22 22"><path d="M3 3l16 7-7 2-3 7z" fill="${c}" stroke="#2c2a2e" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
        $('#visitor').style.setProperty('--c', '#cfc77e');
        $('#visitor').innerHTML = arrow('#cfc77e') + '<span>Visitor</span>';
        const setVisitorName = n => $('#visitor span').textContent = n || 'Visitor';
        addEventListener('pointermove', e => {
            if (e.pointerType != 'mouse')
                return;
            document.body.classList.add('mouse');
            const v = $('#visitor');
            v.style.display = 'block';
            v.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 3}px)`
        }
        );
        // Glitter falls out of the visitor's own pointer (or finger)
        let gx = 0
            , gy = 0
            , gt = 0;
        const pick = a => a[Math.random() * a.length | 0]
            , rnd = (a, b) => a + Math.random() * (b - a);
        function glitter(n, colors = ['#ffc247', '#ffdc7a', '#b8323f', '#ffffff']) {
            if (still || document.hidden)
                return;
            for (let i = 0; i < n; i++) {
                const g = document.createElement('span')
                    , x = gx + rnd(-6, 10)
                    , y = gy + rnd(-4, 12);
                g.className = 'glit';
                g.textContent = pick(['✦', '❄', '•', '★']);
                g.style.color = pick(colors);
                g.style.fontSize = rnd(10, 22) + 'px';
                document.body.append(g);
                g.animate([{
                    transform: `translate(${x}px,${y}px) scale(.4)`,
                    opacity: 1
                }, {
                    transform: `translate(${x + rnd(-45, 45)}px,${y + rnd(15, 75)}px) rotate(180deg) scale(1.1)`,
                    opacity: 0
                }], rnd(700, 1300)).onfinish = () => g.remove()
            }
        }
        addEventListener('pointermove', e => {
            gx = e.clientX;
            gy = e.clientY;
            if (e.timeStamp - gt > 45) {
                gt = e.timeStamp;
                glitter(2)
            }
        }
        );
        addEventListener('pointerdown', e => {
            gx = e.clientX;
            gy = e.clientY;
            glitter(12)
        }
        );
        setInterval(() => {
            if ($('#visitor').style.display == 'block')
                glitter(1)
        }
            , 300);
        document.documentElement.addEventListener('mouseleave', () => $('#visitor').style.display = 'none');

        // ==========================================================================
// Builder cursors (Jonas / Claudia / Tannhaus): typing and selecting
// ==========================================================================
// The named pointers are the builders: they draw each card, type it, and delete it when you change tab
        const bots = [['Jonas','#f0b429'],['Claudia','#d9606c'],['Tannhaus','#8fc3b8']].map(([name, c]) => {
            const mk = (cls, html) => {
                const e = document.createElement('div');
                e.className = cls;
                e.style.setProperty('--c', c);
                e.innerHTML = html;
                e.setAttribute('aria-hidden', 'true');
                document.body.append(e);
                return e
            }
                ;
            const el = mk('cur', arrow(c) + `<span>${name}</span><b></b>`)
                , sel = mk('sel', '<i></i><i></i><i></i><i></i>')
                , caret = mk('caret', '');
            return {
                el,
                sel,
                caret,
                go(x, y, ms = 600, edge = 90) {
                    el.style.opacity = 1;
                    el.style.transitionDuration = ms + 'ms,.4s';
                    el.style.transform = `translate(${Math.max(4, Math.min(x, innerWidth - edge))}px,${Math.max(4, Math.min(y, innerHeight - 60))}px)`
                },
                hold(t) {
                    el.classList.toggle('idle', !t);
                    if (t)
                        el.dataset.tool = t;
                    else
                        delete el.dataset.tool;
                    el.querySelector('b').textContent = t || ''
                },
                drop() {
                    sel.style.opacity = 0;
                    caret.style.opacity = 0
                }
            }
        }
        );
        const [jonas, claudia, tannhaus] = bots
            , ease = 'cubic-bezier(.4,0,.2,1)';
        let run = 0;
        const nap = (ms, r) => new Promise((ok, no) => setTimeout(() => r == run ? ok() : no('stop'), ms));
        const kids = (root, q) => [...root.querySelectorAll(q)]
            , TEXT = 'h1,h2,h3,p,li,label,.t'
            , PARTS = '.frame,.me,.full,.cap,button,.mail a,.smile,.doodle,.banner,.pills a,.nf-actions a,.unit';
        const see = (e, on) => e.style.visibility = on ? 'visible' : 'hidden';

        // Text is split into a shown half and a hidden half, so nothing jumps while it is typed
        function openText(el) {
            if (el._t)
                return el._t;
            const w = document.createTreeWalker(el, 4)
                , ns = [];
            while (w.nextNode())
                ns.push(w.currentNode);
            const t = {
                len: 0,
                k: 0,
                parts: ns.map(n => {
                    const s = document.createElement('span')
                        , a = document.createElement('span')
                        , b = document.createElement('span');
                    b.style.visibility = 'hidden';
                    s.append(a, b);
                    n.replaceWith(s);
                    return {
                        s,
                        a,
                        b,
                        full: n.data
                    }
                }
                )
            };
            t.parts.forEach(p => t.len += p.full.length);
            el._t = t;
            setText(t, 0);
            return t
        }
        function setText(t, k) {
            t.k = k = Math.max(0, Math.min(k, t.len));
            for (const p of t.parts) {
                const n = Math.min(k, p.full.length);
                p.a.textContent = p.full.slice(0, n);
                p.b.textContent = p.full.slice(n);
                if (n)
                    t.last = p;
                k -= n
            }
        }
        function closeText(el) {
            const t = el._t;
            if (!t)
                return;
            t.parts.forEach(p => p.s.replaceWith(p.full));
            el.normalize();
            delete el._t
        }

        async function type(b, el, r, step = 1) {
            b.hold('T');
            const t = openText(el);
            see(el, 1);
            let first = true;
            while (t.k < t.len) {
                setText(t, t.k + step);
                sfx.key();
                const q = [...t.last.a.getClientRects()].pop();
                if (q) {
                    Object.assign(b.caret.style, {
                        left: q.right + 1 + 'px',
                        top: q.top + 'px',
                        height: q.height + 'px',
                        opacity: q.top < innerHeight - 90 ? 1 : 0
                    });
                    b.go(q.right + 8, q.bottom - 4, first ? 300 : 70)
                }
                await nap(first ? 320 : 30, r);
                first = false
            }
            b.caret.style.opacity = 0;
            closeText(el)
        }
        function select(b, el) {
            const q = el.getBoundingClientRect()
                , s = b.sel;
            s.getAnimations().forEach(a => a.cancel());
            Object.assign(s.style, {
                left: q.left - 6 + 'px',
                top: q.top - 6 + 'px',
                width: q.width + 12 + 'px',
                height: q.height + 12 + 'px',
                opacity: 1
            });
            return q
        }
        async function frame(b, el, r) {
            b.hold('▢');
            let q = el.getBoundingClientRect();
            b.go(q.left, q.top, 650);
            await nap(680, r);
            q = select(b, el);
            see(el, 1);
            const o = {
                duration: 800,
                easing: ease
            };
            b.sel.animate([{
                width: '0px',
                height: '0px'
            }, {
                width: q.width + 12 + 'px',
                height: q.height + 12 + 'px'
            }], o);
            el.animate([{
                clipPath: 'inset(0 100% 100% 0 round 26px)'
            }, {
                clipPath: 'inset(0 0 0 0 round 26px)'
            }], o);
            b.go(q.right, q.bottom, 800);
            await nap(820, r)
        }
        async function place(b, el, r, m = 550) {
            b.hold('+');
            const q = el.getBoundingClientRect();
            b.go(q.left + q.width * .6, q.top + q.height * .7, m);
            await nap(m + 10, r);
            see(el, 1);
            el.animate([{
                scale: .2,
                opacity: 0
            }, {
                scale: 1.1,
                opacity: 1,
                offset: .7
            }, {
                scale: 1
            }], {
                duration: 420,
                easing: 'ease-out'
            });
            await nap(m * .7, r)
        }
        async function placeAll(list, b, r) {
            for (const e of list)
                await place(b, e, r, 260);
            b.hold('')
        }
        // ==========================================================================
// Builder drawing: sketching svg doodles line by line
// ==========================================================================
// Draw an svg line by line, with the pointer holding the pen
        const lines = g => kids(g, 'path').filter(p => getComputedStyle(p).display != 'none')
            , clean = g => kids(g, 'path').forEach(p => {
                p.style.strokeDasharray = p.style.strokeDashoffset = p.style.fillOpacity = p.style.opacity = ''
            }
            );
        async function sketch(b, g, r) {
            b.hold('✎');
            const ps = lines(g);
            ps.forEach(p => {
                p.style.opacity = 0
            }
            );
            see(g, 1);
            for (const p of ps) {
                const L = p.getTotalLength()
                    , n = Math.max(5, L / 9 | 0)
                    , at = d => {
                        const q = p.getPointAtLength(d).matrixTransform(p.getScreenCTM());
                        return [q.x, q.y]
                    }
                    ;
                b.go(...at(0), 260, 20);
                await nap(270, r);
                p.style.strokeDasharray = L;
                p.style.fillOpacity = 0;
                p.style.opacity = 1;
                for (let i = 1; i <= n; i++) {
                    p.style.strokeDashoffset = L * (1 - i / n);
                    b.go(...at(L * i / n), 45, 20);
                    sfx.scratch();
                    await nap(28, r)
                }
                p.style.fillOpacity = ''
            }
            clean(g);
            b.hold('')
        }
        // The audio dock is revealed once, on the first visit to Home, and stays on every page
        const dock = $('#audio-dock');
        let spoken = still;
        if (!still)
            see(dock, 0);
        async function speaker(b, r) {
            if (spoken)
                return;
            const g = dock.querySelector('#music-btn svg')
                , q = dock.getBoundingClientRect();
            see(g, 0);
            b.hold('+');
            b.go(q.left + 24, q.top + 20, 700, 20);
            await nap(710, r);
            see(dock, 1);
            dock.animate([{
                scale: .2,
                opacity: 0
            }, {
                scale: 1.1,
                opacity: 1,
                offset: .7
            }, {
                scale: 1
            }], {
                duration: 350
            });
            await nap(360, r);
            await sketch(b, g, r);
            spoken = true
        }
        function keepSpeaker() {
            if (spoken)
                return;
            spoken = true;
            const g = dock.querySelector('#music-btn svg');
            clean(g);
            see(g, 1);
            see(dock, 1)
        }
        async function typeAll(list, crew, r) {
            const q = [...list]
                , step = Math.max(1, Math.ceil(q.reduce((n, e) => n + e.textContent.length, 0) / crew.length / 190));
            await Promise.all(crew.map(async (b, i) => {
                await nap(i * 250, r);
                while (q.length)
                    await type(b, q.shift(), r, step);
                b.drop();
                b.hold('')
            }
            ))
        }

        // ==========================================================================
// Build plans: what each builder makes on each page
// ==========================================================================
const plans = {
            async home(s, r) {
                const f = s.querySelector('.frame');
                const talk = speaker(tannhaus, r);
                talk.catch(() => { }
                );
                await Promise.all([frame(jonas, f, r), nap(500, r).then(() => place(claudia, s.querySelector('.me'), r)).then(() => placeAll(kids(s, '.pills a'), claudia, r))]);
                await typeAll(kids(f, TEXT), [jonas], r);
                await talk
            },
            async about(s, r) {
                const f = s.querySelector('.frame')
                    , cap = s.querySelector('.cap');
                await Promise.all([frame(jonas, f, r), type(tannhaus, s.querySelector('.quote'), r), place(claudia, s.querySelector('.full'), r).then(() => place(claudia, cap, r)).then(() => type(claudia, cap.firstChild, r)).then(() => sketch(claudia, s.querySelector('.smile'), r))]);
                await typeAll(kids(f, TEXT), bots, r)
            },
            async work(s, r) {
  const f = kids(s, '.board .frame');
  await type(jonas, s.querySelector('h2'), r);
  await Promise.all(bots.map(async (b, i) => {
    for (let j = i; j < f.length; j += 3) {
      await frame(b, f[j], r);
      b.drop();
      await sketch(b, f[j].querySelector('.doodle'), r);
      for (const t of kids(f[j], TEXT)) await type(b, t, r, 2);
    }
    b.drop(); b.hold('');
  }));
},
async hi(s, r) {
                const f = s.querySelector('.frame');
                await frame(jonas, f, r);
                const t = kids(f, TEXT);
                await Promise.all([typeAll(t.slice(0, -1), [jonas], r), placeAll(kids(f, '.mail>*'), claudia, r)]);
                await type(tannhaus, t.at(-1), r);
                tannhaus.hold('')
            },
            async ny2027(s, r) {
                const clockCard = s.querySelector('#ny-clock-card')
                    , wishCard = s.querySelector('#ny-wish');
                await Promise.all([frame(jonas, clockCard, r), frame(claudia, wishCard, r)]);
                await Promise.all([
                    typeAll(kids(clockCard, TEXT), [jonas], r),
                    typeAll(kids(wishCard, TEXT), [claudia], r),
                    placeAll([...kids(clockCard, '.unit'), ...kids(wishCard, 'button')], tannhaus, r)
                ])
            },
            async notfound(s, r) {
                const f = s.querySelector('.frame');
                await frame(jonas, f, r);
                const t = kids(f, TEXT);
                await Promise.all([
                    typeAll(t, [jonas, tannhaus], r),
                    placeAll(kids(f, '.nf-actions a'), claudia, r)
                ])
            }
        };

        function reset(s, on) {
            [s, ...kids(s, '*')].forEach(e => e.getAnimations().forEach(a => a instanceof CSSTransition || a.cancel()));
            kids(s, TEXT).forEach(e => {
                closeText(e);
                see(e, on)
            }
            );
            kids(s, '.smile,.doodle').forEach(clean);
            kids(s, PARTS).forEach(e => see(e, on));
            bots.forEach(b => b.drop());
        }
        function park() {
            const s = $('#' + view)
                , q = kids(s, PARTS + ',.quote').map(e => e.getBoundingClientRect()).filter(e => e.width)
                , l = Math.min(...q.map(e => e.left))
                , r = Math.max(...q.map(e => e.right))
                , y = Math.max(...q.map(e => e.bottom))
                , W = innerWidth
                , H = innerHeight;
            bots.forEach((b, i) => {
                b.drop();
                b.hold('');
                if (l > 120 && W - r > 110)
                    b.go(...[[l - 112, H * .32], [r + 14, H * .42], [l - 118, H * .66]][i], 900);
                else if (H - 90 - y > 75)
                    b.go(W * [.08, .4, .68][i], y + 22, 900);
                else
                    b.el.style.opacity = 0
            }
            )
        }
        async function unmake(s, r) {
            const made = kids(s, PARTS).filter(e => e.style.visibility == 'visible')
                , big = made.filter(e => e.matches('.frame,.full,.me'));
            if (!made.length)
                return;
            bots.forEach(b => {
                b.drop();
                b.hold('')
            }
            );
            big.slice(0, 3).forEach((e, i) => {
                const b = bots[i]
                    , q = select(b, e);
                b.hold('×');
                b.go(q.right - 12, q.bottom - 12, 350)
            }
            );
            await nap(370, r);
            const ts = kids(s, TEXT).filter(e => e.style.visibility == 'visible').map(e => {
                const had = e._t
                    , t = openText(e);
                if (!had)
                    setText(t, t.len);
                return [t, t.k]
            }
            );
            for (let i = 9; i >= 0; i--) {
                ts.forEach(([t, k]) => setText(t, k * i / 9 | 0));
                await nap(35, r)
            }
            const o = {
                duration: 380,
                easing: ease,
                fill: 'forwards'
            };
            big.forEach((e, i) => {
                const b = bots[i]
                    , q = e.getBoundingClientRect();
                if (e.matches('.frame'))
                    e.animate([{
                        clipPath: 'inset(0 0 0 0 round 26px)'
                    }, {
                        clipPath: 'inset(0 100% 100% 0 round 26px)'
                    }], o);
                else
                    e.animate([{
                        scale: 1
                    }, {
                        scale: 0
                    }], o);
                if (b) {
                    b.sel.animate([{}, {
                        width: '0px',
                        height: '0px'
                    }], o);
                    b.go(q.left, q.top, 380)
                }
            }
            );
            made.filter(e => !big.includes(e)).forEach(e => e.animate([{
                scale: 1
            }, {
                scale: 0
            }], o));
            await nap(400, r)
        }

        // ==========================================================================
// Page switching & Clean Path Router (/, /about, /work, /hi, /2027, 404)
// ==========================================================================
const ROUTES = {
            '/': 'home',
            '/home': 'home',
            '/index.html': 'home',
            '/about': 'about',
            '/work': 'work',
            '/hi': 'hi',
            '/say-hi': 'hi',
            '/2027': 'ny2027',
            '/ny2027': 'ny2027'
        }
            , VIEW_PATH = {
                home: '/',
                about: '/about',
                work: '/work',
                hi: '/hi',
                ny2027: '/2027'
            }
            , VIEW_TITLE = {
                home: 'Winden Christmas · OmWho',
                about: 'About · Winden Christmas',
                work: 'Work · Winden Christmas',
                hi: 'Say hi · Winden Christmas',
                ny2027: '2027 · Winden Christmas',
                notfound: '404 · Wrong Timeline · Winden Christmas'
            }
            , BASE_URL = 'https://winden-christmas.omwhocode.com'
            , VIEW_META = {
                home: {
                    desc: 'Portfolio of Om Kadane, a full-stack software engineer building scalable web apps and Generative AI integrations with Python, React and Next.js.',
                    ogTitle: 'Winden Christmas · OmWho',
                    ogDesc: 'A snowy Winden-themed portfolio: Python, React, Next.js and Generative AI projects by Om Kadane.',
                    img: `${BASE_URL}/assets/jonas.jpg`,
                    alt: "Illustration of two characters in a misty forest, from Om Kadane's portfolio"
                },
                about: {
                    desc: 'About Om Kadane: Software Engineer I at Elescript Technologies, full-stack Python/React/Next.js, DevOps, and AI & computer vision.',
                    ogTitle: 'About Om Kadane · Winden Christmas',
                    ogDesc: 'Timeline, core stack, and engineering background of Om Kadane — Python, FastAPI, React, Next.js, Docker, AWS, and AI.',
                    img: `${BASE_URL}/assets/og-about.jpg`,
                    alt: "Dark-themed Winden scene representing Om Kadane's timeline and engineering stack"
                },
                work: {
                    desc: 'Selected projects by Om Kadane: Juneshift, Live Interview Plugin, LabLens, ReadGrid, TaskGrid, and 2D Spacifolio.',
                    ogTitle: 'Work & Projects · Winden Christmas',
                    ogDesc: 'Explore 6 full-stack and Generative AI projects by Om Kadane, from EdTech SaaS and AI mock interviews to computer vision.',
                    img: `${BASE_URL}/assets/og-work.jpg`,
                    alt: "Dark cinematography scene representing Om Kadane's full-stack and AI projects"
                },
                hi: {
                    desc: 'Get in touch with Om Kadane for full-stack software engineering, Generative AI integrations, and web app collaborations.',
                    ogTitle: 'Say Hi to Om Kadane · Winden Christmas',
                    ogDesc: 'Open to conversations about full-stack and AI work. Reach out via email, GitHub, LinkedIn, or X.',
                    img: `${BASE_URL}/assets/og-hi.jpg`,
                    alt: 'Winden forest scene for getting in touch with Om Kadane'
                },
                ny2027: {
                    desc: 'Live countdown to 1 January 2027 in Winden. Leave a wish in the time capsule, download a Jan 1 calendar reminder, and save your wish card.',
                    ogTitle: 'Countdown to 2027 · Winden Christmas',
                    ogDesc: 'Live New Year 2027 countdown, Winden wish time capsule, .ics calendar reminder, and custom downloadable wish card.',
                    img: `${BASE_URL}/assets/og-2027.jpg`,
                    alt: 'Dark series clocks and time travel aesthetic for the 2027 countdown'
                },
                notfound: {
                    desc: "That path doesn't exist in Winden. Step back through the passage to return home.",
                    ogTitle: '404 · Wrong Timeline · Winden Christmas',
                    ogDesc: "The question isn't where this page is, but when. Step back through the passage to return home.",
                    img: `${BASE_URL}/assets/og-404.jpg`,
                    alt: 'Dark series wrong timeline scene for the 404 page'
                }
            };

        function syncMeta(v) {
            const m = VIEW_META[v] || VIEW_META.home;
            const path = VIEW_PATH[v] && VIEW_PATH[v] != '/' ? VIEW_PATH[v] : (v == 'notfound' ? '/404' : '');
            const url = BASE_URL + path;
            const set = (sel, val) => {
                const el = document.querySelector(sel);
                if (el)
                    el.setAttribute(el.tagName == 'LINK' ? 'href' : 'content', val)
            };
            set('meta[name="description"]', m.desc);
            set('link[rel="canonical"]', url);
            set('meta[property="og:title"]', m.ogTitle);
            set('meta[property="og:description"]', m.ogDesc);
            set('meta[property="og:url"]', url);
            set('meta[property="og:image"]', m.img);
            set('meta[property="og:image:alt"]', m.alt);
            set('meta[name="twitter:title"]', m.ogTitle);
            set('meta[name="twitter:description"]', m.ogDesc);
            set('meta[name="twitter:image"]', m.img);
            set('meta[name="twitter:image:alt"]', m.alt)
        }

        function resolveView() {
            if (location.protocol == 'file:') {
                const h = location.hash.slice(1).toLowerCase();
                return h ? (ROUTES['/' + h] || 'notfound') : 'home'
            }
            const clean = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
            if (clean == '/' && location.hash) {
                const h = location.hash.slice(1).toLowerCase();
                if (ROUTES['/' + h])
                    return ROUTES['/' + h]
            }
            return ROUTES[clean] || 'notfound'
        }

        function navigate(v, push = true) {
            if (!v)
                return;
            if (push && VIEW_PATH[v]) {
                if (location.protocol == 'file:')
                    location.hash = v == 'home' ? '' : v;
                else if (location.pathname != VIEW_PATH[v])
                    history.pushState({ view: v }, '', VIEW_PATH[v])
            }
            if (v != wanted) {
                sfx.nav();
                if (v == 'ny2027' || v == 'notfound')
                    triggerFlicker()
            }
            show(v)
        }

        let wanted = '';
        async function show(v) {
            if (v == wanted)
                return;
            if (wanted)
                keepSpeaker();
            wanted = v;
            document.title = VIEW_TITLE[v] || VIEW_TITLE.home;
            syncMeta(v);
            const r = ++run;
            document.querySelectorAll('nav a').forEach(a => {
                const on = a.dataset.view == v;
                a.classList.toggle('on', on);
                on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')
            }
            );
            try {
                const old = $('section.show');
                if (old && !still)
                    await unmake(old, r);
                if (old)
                    reset(old, 0);
                view = v;
                document.body.dataset.view = v;
                const s = $('#' + v);
                document.querySelectorAll('section').forEach(x => x.classList.toggle('show', x == s));
                document.querySelectorAll('[data-v]').forEach(e => e.classList.toggle('is-hidden', e.dataset.v != v));
                reset(s, still);
                s.scrollTop = 0;
                fit();
                if (!still) {
                    await nap(120, r);
                    await plans[v](s, r)
                }
                if (v == 'ny2027')
                    restoreGreeting();
                park()
            } catch (e) {
                if (e != 'stop')
                    throw e
            }
        }
        document.querySelectorAll('nav a,.pills a,.nf-actions a').forEach(a => a.onclick = e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)
                return;
            e.preventDefault();
            navigate(a.dataset.view)
        }
        );
        addEventListener('popstate', () => show(resolveView()));
        let rz;
        addEventListener('resize', () => {
            size();
            fit();
            bots.forEach(b => b.sel.style.opacity = 0);
            clearTimeout(rz);
            rz = setTimeout(() => {
                if (bots.every(b => !b.el.dataset.tool))
                    park()
            }
                , 200)
        }
        );
        // ==========================================================================
// Snow physics: falling flakes and twinkling lights
// ==========================================================================
// Christmas: falling snow and a string of lights
        // Near flakes are big and quick and seem close, far ones are small and slow. All of these fall behind the cards
        const small = innerWidth <= 600;
        for (let i = 0; i < (small ? 70 : 150); i++) {
            const near = i % 5 < 2
                , f = document.createElement('span')
                , ball = i % 3
                , z = near ? rnd(5, 11) : rnd(3, 7)
                , t = near ? rnd(7, 12) : rnd(13, 24);
            f.className = 'flake' + (ball ? ' ball' : '');
            f.style.cssText = `left:${rnd(-8, 102)}%;${ball ? `width:${z}px;height:${z}px` : `font-size:${z * 2.6}px`};opacity:${near ? rnd(.75, 1) : rnd(.55, .9)};--dx:${rnd(-40, 130)}px;animation-duration:${t}s;animation-delay:${-rnd(0, t)}s`;
            if (!ball)
                f.textContent = pick(['❄', '❅', '❆']);
            $('#xmas').append(f)
        }
        function lights() {
            const n = Math.max(4, Math.round(innerWidth / 150))
                , w = innerWidth / n
                , cols = ['#ffc247','#ffdc7a','#f0a020','#ffd35c','#b8323f'];
            let d = 'M0 4'
                , b = ''
                , k = 0;
            for (let i = 0; i < n; i++) {
                d += `Q${(i + .5) * w} 46 ${(i + 1) * w} 4`;
                for (const t of [.2, .5, .8]) {
                    const x = (i + t) * w
                        , y = 4 + 84 * t * (1 - t);
                    b += `<g class="bulb-${k % 4}"><circle cx="${x}" cy="${y + 10}" r="13" fill="${cols[k % 5]}" opacity=".22"/><path d="M${x} ${y + 2}c8 6 7 15 0 18-7-3-8-12 0-18z" fill="${cols[k % 5]}"/></g><path d="M${x - 3} ${y}h6v4h-6z" fill="#2f6b4c"/>`;
                    k++
                }
            }
            $('#lights').innerHTML = `<path class="wire" d="${d}"/>` + b
        }
        // ==========================================================================
// Snow piling and the rolling snowball
// ==========================================================================
// Snow that lands on the cards, piles up, and gets rolled into a snowball. The visitor's pointer can brush it away.
        {
            const cv = $('#pile')
                , g = cv.getContext('2d')
                , N = 140
                , piles = new Map()
                , bits = [];
            let W, H, last = 0, ball = null, wait = 2.5, mx = -99, my = -99, mvx = 0;
            const flakes = Array.from({
                length: 55
            }, () => ({
                x: Math.random(),
                y: Math.random() * -1.2,
                r: rnd(1.3, 3.4),
                v: rnd(45, 95),
                p: rnd(0, 6)
            }));
            const resize = () => {
                const d = Math.min(2, devicePixelRatio || 1);
                W = innerWidth;
                H = innerHeight;
                cv.width = W * d;
                cv.height = H * d;
                g.setTransform(d, 0, 0, d, 0, 0)
            }
                ;
            const puff = (x, y, n, p = 60) => {
                for (let i = 0; i < n && bits.length < 240; i++)
                    bits.push({
                        x,
                        y,
                        vx: rnd(-p, p),
                        vy: rnd(-p * 1.6, -10),
                        r: rnd(1, 3.4),
                        t: rnd(.5, 1.1)
                    })
            }
                ;
            const busy = e => e.style.visibility != 'visible' || e.getAnimations().some(a => !(a instanceof CSSTransition));
            // Where snow can lie: the flat top of each card, stopping at anything that sits on it
            function tops() {
                const out = []
                    , sec = $('section.show');
                if (!sec)
                    return out;
                const box = sec.getBoundingClientRect();
                for (const e of sec.querySelectorAll('.frame,.full')) {
                    let p = piles.get(e);
                    if (!p)
                        piles.set(e, p = {
                            h: new Float32Array(N),
                            e
                        });
                    if (busy(e)) {
                        if (p.on) {
                            p.on = false;
                            for (let i = 0; i < N; i += 7)
                                puff(p.x + p.w * i / N, p.y - 3, 2, 40);
                            p.h.fill(0);
                            if (ball && ball.p == p)
                                ball = null
                        }
                        continue
                    }
                    const q = e.getBoundingClientRect()
                        , me = e.matches('#home .frame') && $('#home .me')
                        , sm = e.matches('.full') && $('.smile');
                    let l = q.left + 16
                        , r = q.right - 16;
                    if (me)
                        r = Math.min(r, me.getBoundingClientRect().left + 4);
                    if (sm)
                        l = Math.max(l, sm.getBoundingClientRect().right - 4);
                    if (!p.on) {
                        p.on = true;
                        if (still)
                            p.h.fill(11)
                    }
                    Object.assign(p, {
                        x: l,
                        w: r - l,
                        y: q.top + 2,
                        hide: q.top < (innerWidth <= 600 ? box.top : 0) - 2 || q.top > box.bottom
                    });
                    if (p.w > 40 && !p.hide)
                        out.push(p)
                }
                return out
            }
            const at = (p, x) => {
                const i = (x - p.x) / p.w * (N - 1);
                return i < 0 || i > N - 1 ? 0 : p.h[Math.round(i)]
            }
                ;
            const cap = i => 16 * Math.min(1, Math.sin(Math.PI * Math.min(.5, Math.min(i, N - 1 - i) / 16)) + .05);
            function dump(p, x, amt, wide) {
                const c = (x - p.x) / p.w * (N - 1)
                    , k = wide / p.w * N;
                for (let i = Math.max(0, c - k * 2 | 0); i < Math.min(N, c + k * 2); i++)
                    p.h[i] = Math.max(0, Math.min(cap(i), p.h[i] + amt * Math.exp(-(((i - c) / k) ** 2))))
            }
            function drawSnow(ps) {
                g.clearRect(0, 0, W, H);
                const dark = document.body.classList.contains('dark');
                for (const p of ps) {
                    const X = i => p.x + p.w * i / (N - 1);
                    g.beginPath();
                    g.moveTo(X(0), p.y + 1);
                    for (let i = 0; i < N; i++)
                        g.lineTo(X(i), p.y - p.h[i]);
                    for (let i = N - 1; i >= 0; i--)
                        g.lineTo(X(i), p.y + Math.min(5, p.h[i] * .5) * (1 + .45 * Math.sin(i * .31) + .3 * Math.sin(i * .13 + 2)));
                    g.closePath();
                    g.fillStyle = dark ? '#e8eef7' : '#fff';
                    g.fill();
                    g.strokeStyle = dark ? '#9fb3d022' : '#8fb0cc88';
                    g.lineWidth = 1.2;
                    g.stroke()
                }
                g.fillStyle = dark ? '#eef3fb' : '#fff';
                for (const f of flakes)
                    if (f.y > 0) {
                        g.globalAlpha = .9;
                        g.beginPath();
                        g.arc(f.x * W, f.y * H, f.r, 0, 7);
                        g.fill()
                    }
                for (const b of bits) {
                    g.globalAlpha = Math.min(1, b.t * 2);
                    g.beginPath();
                    g.arc(b.x, b.y, b.r, 0, 7);
                    g.fill()
                }
                g.globalAlpha = 1;
                if (ball) {
                    const b = ball;
                    g.save();
                    g.translate(b.x, b.y);
                    g.rotate(b.a);
                    g.beginPath();
                    for (let i = 0; i <= 24; i++) {
                        const t = i / 24 * 6.2832
                            , r = b.r * (1 + .035 * Math.sin(t * 3 + 1) + .02 * Math.sin(t * 5));
                        g.lineTo(Math.cos(t) * r, Math.sin(t) * r)
                    }
                    g.fillStyle = dark ? '#f1f5fb' : '#fff';
                    g.fill();
                    g.strokeStyle = '#7f9dba';
                    g.lineWidth = 1.4;
                    g.stroke();
                    g.strokeStyle = '#a9c0d6';
                    g.lineCap = 'round';
                    for (const [a, z] of [[.3, .55], [2.3, .5], [4.2, .6]]) {
                        g.beginPath();
                        g.arc(0, 0, b.r * z, a, a + .8);
                        g.stroke()
                    }
                    g.restore()
                }
            }
            function tick(t) {
                const dt = Math.min(.05, (t - last) / 1000 || 0);
                last = t;
                const ps = tops();
                for (const f of flakes) {
                    const oy = f.y * H;
                    f.y += f.v * dt / H;
                    f.p += dt;
                    f.x += Math.sin(f.p) * 12 * dt / W;
                    const x = f.x * W
                        , y = f.y * H;
                    let hit = false;
                    if (oy > 0)
                        for (const p of ps) {
                            if (x < p.x || x > p.x + p.w)
                                continue;
                            const top = p.y - at(p, x);
                            if (oy <= top + 4 && y >= top) {
                                dump(p, x, 2.6, 16);
                                hit = true;
                                break
                            }
                        }
                    // Never fall across the words on a card
                    if (!hit && y > 0)
                        for (const p of ps) {
                            const q = p.e.getBoundingClientRect();
                            if (x > q.left && x < q.right && y > q.top + 3 && y < q.bottom) {
                                hit = true;
                                break
                            }
                        }
                    if (hit || y > H + 8) {
                        f.x = Math.random();
                        f.y = -rnd(.02, .25)
                    }
                }
                for (const p of ps) {
                    const h = p.h;
                    for (let i = 0; i < N; i++)
                        if (h[i] < cap(i) * .75)
                            h[i] += dt * .32 * (1 + .7 * Math.sin(i * .23 + 1));
                    for (let i = 1; i < N - 1; i++)
                        h[i] += (h[i - 1] + h[i + 1] - 2 * h[i]) * .06;
                    h[0] = h[N - 1] = 0;
                    // The visitor brushes snow off
                    if (Math.abs(my - (p.y - 6)) < 20 && mx > p.x && mx < p.x + p.w && Math.abs(mvx) > 1) {
                        if (at(p, mx) > 1.5) {
                            puff(mx, p.y - at(p, mx), 3, 70);
                            sfx.snowBrush()
                        }
                        dump(p, mx, -6, 13)
                    }
                }
                if (!ball) {
                    wait -= dt;
                    if (wait < 0 && ps.length) {
                        const p = ps.reduce((a, b) => b.w > a.w ? b : a);
                        let sum = 0;
                        p.h.forEach(v => sum += v);
                        if (sum / N > 4.5)
                            ball = {
                                p,
                                x: p.x + p.w * .08,
                                y: p.y - 10,
                                r: 4,
                                v: 46,
                                a: 0,
                                vy: 0,
                                on: true
                            };
                        else
                            wait = .6
                    }
                } else {
                    const b = ball
                        , p = b.p;
                    if (b.on && !ps.includes(p))
                        ball = null;
                    else if (b.on) {
                        if (Math.hypot(mx - b.x, my - b.y) < b.r + 16 && Math.abs(mvx) > 1)
                            b.v = Math.max(-240, Math.min(240, b.v + mvx * 5));
                        const go = (b.v < 0 ? -1 : 1) * 46;
                        b.v += (go - b.v) * dt * .9;
                        b.x += b.v * dt;
                        b.a += b.v * dt / b.r;
                        const under = at(p, b.x);
                        if (b.r < 20)
                            b.r += under * Math.abs(b.v) * dt * .0042;
                        dump(p, b.x - Math.sign(b.v) * b.r * .4, -Math.min(4, under * .62) * dt * 7, b.r * .7);
                        b.y += ((p.y - at(p, b.x) * .5 - b.r + 1) - b.y) * Math.min(1, dt * 14);
                        if (b.x > p.x + p.w - b.r - 3) {
                            b.x = p.x + p.w - b.r - 3;
                            b.v = -Math.abs(b.v) * .8
                        }
                        if (b.x < p.x - b.r * .4)
                            Object.assign(b, {
                                on: false,
                                vy: -60,
                                v: Math.min(b.v, -70)
                            })
                    } else {
                        b.vy += 900 * dt;
                        b.y += b.vy * dt;
                        b.x += b.v * dt;
                        b.a += b.v * dt / b.r;
                        if (b.y > H - 46) {
                            puff(b.x, H - 48, 34, 130);
                            ball = null;
                            wait = 4
                        }
                    }
                }
                for (let i = bits.length; i--;) {
                    const b = bits[i];
                    b.vy += 260 * dt;
                    b.x += b.vx * dt;
                    b.y += b.vy * dt;
                    b.t -= dt;
                    if (b.t < 0)
                        bits.splice(i, 1)
                }
                mvx *= .7;
                drawSnow(ps);
                requestAnimationFrame(tick)
            }
            addEventListener('pointermove', e => {
                mvx = e.clientX - mx;
                if (Math.abs(mvx) > 90)
                    mvx = 0;
                mx = e.clientX;
                my = e.clientY
            }
            );
            // Click the snowball to burst it
            addEventListener('pointerdown', e => {
                if (ball && Math.hypot(e.clientX - ball.x, e.clientY - ball.y) < ball.r + 12) {
                    puff(ball.x, ball.y, 40, 150);
                    sfx.snowBurst();
                    ball = null;
                    wait = 4
                }
            }
            );
            resize();
            addEventListener('resize', resize);
            if (still)
                setInterval(() => drawSnow(tops()), 400);
            else
                requestAnimationFrame(tick)
        }
        lights();
        addEventListener('resize', lights);
        size();
        bots.forEach((b, i) => b.go(innerWidth * [.1, .8, .2][i], innerHeight * [.2, .2, .8][i], 0));
        // ==========================================================================
// Startup
// ==========================================================================
// Resolve initial route (/, /about, /work, /hi, /2027, or 404)
        Promise.race([document.fonts.ready, new Promise(f => setTimeout(f, 1200))]).then(() => show(resolveView()));

// ==========================================================================
// Audio / SFX Engine (Web Audio API — zero external audio files)
// ==========================================================================
const AudioEngine = (() => {
    const MUSIC_KEY = 'winden-music-on'
        , SFX_KEY = 'winden-sfx-on'
        , readPref = (k, fallback) => {
            try {
                const v = localStorage.getItem(k);
                return v === null ? fallback : v === 'true'
            } catch {
                return fallback
            }
        }
        , savePref = (k, v) => {
            try {
                localStorage.setItem(k, String(v))
            } catch { }
        };

    let musicOn = readPref(MUSIC_KEY, false)
        , sfxOn = readPref(SFX_KEY, true)
        , unlocked = false
        , ac = null
        , musicBus = null
        , sfxBus = null
        , noiseBuf = null
        , windNodes = null
        , musicTimer = null
        , nextPulse = 0
        , step = 0;

    const musicBtn = $('#music-btn')
        , sfxBtn = $('#sfx-btn')
        , midi = m => 440 * 2 ** ((m - 69) / 12)
        , throttles = {};

    function canRun(tag, ms) {
        const now = performance.now();
        if (now - (throttles[tag] || 0) < ms)
            return false;
        throttles[tag] = now;
        return true
    }

    // Lazily create the AudioContext only after a real user gesture (autoplay-safe)
    function ensure(fromGesture = false) {
        if (fromGesture)
            unlocked = true;
        if (!unlocked)
            return null;
        if (!ac) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx)
                return null;
            ac = new Ctx();
            musicBus = ac.createGain();
            musicBus.gain.value = 0.55;
            musicBus.connect(ac.destination);

            sfxBus = ac.createGain();
            sfxBus.gain.value = 0.65;
            sfxBus.connect(ac.destination);

            // Reusable 2-second white noise buffer for cave wind, snow crunch, chalk, and portal whoosh
            const len = ac.sampleRate * 2;
            noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < len; i++)
                data[i] = Math.random() * 2 - 1
        }
        if (ac.state === 'suspended')
            ac.resume().catch(() => { });
        return ac
    }

    // --- Atmospheric Dark-inspired Winden ambient drone ---
    // 4 slow-evolving minor-key harmonies: Dm(add9) -> Bbmaj7#11 -> Gm9 -> A7sus4
    const droneChords = [
        { root: 38, pad: [50, 57, 64, 65], bells: [74, 81, 86] },
        { root: 34, pad: [46, 53, 60, 64], bells: [70, 76, 81] },
        { root: 31, pad: [43, 50, 58, 62], bells: [74, 79, 82] },
        { root: 33, pad: [45, 52, 57, 62], bells: [73, 76, 81] }
    ];

    function startCaveWind() {
        if (windNodes || !ac || !noiseBuf)
            return;
        const src = ac.createBufferSource()
            , filt = ac.createBiquadFilter()
            , lfo = ac.createOscillator()
            , lfoGain = ac.createGain()
            , g = ac.createGain()
            , now = ac.currentTime;
        src.buffer = noiseBuf;
        src.loop = true;
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(240, now);
        filt.Q.value = 2.6;
        lfo.type = 'sine';
        lfo.frequency.value = 0.09; // slow 11-second wind swell
        lfoGain.gain.value = 110;
        lfo.connect(lfoGain).connect(filt.frequency);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.036, now + 2.2);
        src.connect(filt).connect(g).connect(musicBus);
        src.start(now);
        lfo.start(now);
        windNodes = { src, lfo, g }
    }

    function stopCaveWind() {
        if (!windNodes || !ac)
            return;
        const { src, lfo, g } = windNodes
            , now = ac.currentTime;
        windNodes = null;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        try {
            src.stop(now + 0.65);
            lfo.stop(now + 0.65)
        } catch { }
    }

    // Slow-breathing minor synth pad with sweeping low-pass filter
    function darkPad(notes, t, dur, vol) {
        const filt = ac.createBiquadFilter();
        filt.type = 'lowpass';
        filt.Q.value = 1.4;
        filt.frequency.setValueAtTime(240, t);
        filt.frequency.linearRampToValueAtTime(580, t + dur * 0.45);
        filt.frequency.exponentialRampToValueAtTime(220, t + dur);
        filt.connect(musicBus);
        for (const m of notes) {
            for (const detune of [-5, 5]) {
                const o = ac.createOscillator()
                    , g = ac.createGain();
                o.type = detune < 0 ? 'sawtooth' : 'triangle';
                o.frequency.setValueAtTime(midi(m), t);
                o.detune.setValueAtTime(detune, t);
                g.gain.setValueAtTime(0.0001, t);
                g.gain.linearRampToValueAtTime(vol, t + 2.1);
                g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
                o.connect(g).connect(filt);
                o.start(t);
                o.stop(t + dur + 0.08)
            }
        }
    }

    // Subtle deep sub-bass heartbeat pulse
    function subPulse(rootMidi, t, dur, vol) {
        const o = ac.createOscillator()
            , g = ac.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(midi(rootMidi), t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
        o.connect(g).connect(musicBus);
        o.start(t);
        o.stop(t + dur + 0.05)
    }

    // Sparse distant bell harmonic overtone
    function ghostBell(m, t, dur, vol) {
        const o1 = ac.createOscillator()
            , o2 = ac.createOscillator()
            , g1 = ac.createGain()
            , g2 = ac.createGain();
        o1.type = 'sine';
        o2.type = 'sine';
        o1.frequency.setValueAtTime(midi(m), t);
        o2.frequency.setValueAtTime(midi(m) * 2.756, t); // faint eerie metallic partial
        g1.gain.setValueAtTime(0.0001, t);
        g1.gain.linearRampToValueAtTime(vol, t + 0.03);
        g1.gain.exponentialRampToValueAtTime(0.0005, t + dur);
        g2.gain.setValueAtTime(0.0001, t);
        g2.gain.linearRampToValueAtTime(vol * 0.16, t + 0.015);
        g2.gain.exponentialRampToValueAtTime(0.0004, t + dur * 0.35);
        o1.connect(g1).connect(musicBus);
        o2.connect(g2).connect(musicBus);
        o1.start(t);
        o2.start(t);
        o1.stop(t + dur + 0.05);
        o2.stop(t + dur * 0.4)
    }

    function scheduleMusic() {
        if (!ac || !musicOn)
            return;
        while (nextPulse < ac.currentTime + 0.6) {
            const bar = (step >> 2) % droneChords.length
                , beat = step & 3
                , ch = droneChords[bar];
            // New evolving minor pad every 4 pulses (~7.2s)
            if (beat === 0)
                darkPad(ch.pad, nextPulse, 8.2, 0.022);
            // Deep sub-bass pulse on beats 0 and 2
            if (beat === 0 || beat === 2)
                subPulse(ch.root, nextPulse, 2.6, beat === 0 ? 0.11 : 0.075);
            // Occasional soft bell harmonic floating over the drone
            if (beat === 1 || (beat === 3 && bar % 2 === 1)) {
                const note = ch.bells[(bar + beat) % ch.bells.length];
                ghostBell(note, nextPulse + 0.15, 3.6, 0.042)
            }
            nextPulse += 1.8;
            step++
        }
    }

    function startMusic() {
        if (!ensure(false) || musicTimer)
            return;
        const now = ac.currentTime;
        musicBus.gain.cancelScheduledValues(now);
        musicBus.gain.setValueAtTime(Math.max(0.0001, musicBus.gain.value), now);
        musicBus.gain.linearRampToValueAtTime(0.55, now + 0.6);
        startCaveWind();
        nextPulse = now + 0.08;
        scheduleMusic();
        musicTimer = setInterval(scheduleMusic, 220)
    }

    function stopMusic() {
        clearInterval(musicTimer);
        musicTimer = null;
        stopCaveWind();
        if (ac && musicBus) {
            const now = ac.currentTime;
            musicBus.gain.cancelScheduledValues(now);
            musicBus.gain.setValueAtTime(Math.max(0.0001, musicBus.gain.value), now);
            musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.5)
        }
    }

    // --- UI & Canvas SFX helpers ---
    function tone(freq, dur, vol, type = 'sine', endFreq = null, delay = 0) {
        if (!sfxOn || !ensure(false))
            return;
        const t = ac.currentTime + delay
            , o = ac.createOscillator()
            , g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        if (endFreq)
            o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
        o.connect(g).connect(sfxBus);
        o.start(t);
        o.stop(t + dur + 0.02)
    }

    function noise(dur, vol, filterType, freq, q = 1, endFreq = null, delay = 0) {
        if (!sfxOn || !ensure(false) || !noiseBuf)
            return;
        const t = ac.currentTime + delay
            , src = ac.createBufferSource()
            , filt = ac.createBiquadFilter()
            , g = ac.createGain();
        src.buffer = noiseBuf;
        filt.type = filterType;
        filt.frequency.setValueAtTime(freq, t);
        if (endFreq)
            filt.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
        filt.Q.value = q;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
        src.connect(filt).connect(g).connect(sfxBus);
        src.start(t, Math.random() * 0.4, dur + 0.02)
    }

    const sfx = {
        // Tab switches: low atmospheric time-portal whoosh + subtle metallic ping
        nav() {
            noise(0.32, 0.12, 'bandpass', 220, 1.8, 760);
            noise(0.24, 0.07, 'lowpass', 480, 1.0, 140, 0.1);
            tone(587, 0.38, 0.055, 'sine', 575, 0.05);
            tone(1480, 0.22, 0.022, 'triangle', 1440, 0.055)
        },
        // 2027 tab: subtle Tannhaus pocket-watch escapement tick-tock
        watchTick(even) {
            const f = even ? 1480 : 1220;
            tone(f, 0.022, 0.032, 'triangle', f * 0.65);
            noise(0.012, 0.022, 'bandpass', even ? 3200 : 2500, 3.5)
        },
        // Builder typing: soft analog mechanical clicks (throttled so it stays cozy)
        key() {
            if (!canRun('key', 60))
                return;
            const f = 760 + Math.random() * 260;
            tone(f, 0.026, 0.032, 'triangle', f * 0.5);
            noise(0.016, 0.024, 'bandpass', 1900 + Math.random() * 400, 2.0)
        },
        // Builder sketching: soft graphite/chalk scratch
        scratch() {
            if (!canRun('scratch', 95))
                return;
            noise(0.065, 0.04, 'bandpass', 1500 + Math.random() * 450, 2.2)
        },
        // O / J / M / T badges: resonant minor-key chime with per-character pitch
        badge(i = 0) {
            const steps = [0, 3, 5, 7]
                , base = midi(62 + steps[i % steps.length]);
            tone(base, 0.45, 0.095, 'sine');
            tone(base * 2, 0.24, 0.025, 'triangle', null, 0.02)
        },
        // Toolbar tap: crisp low-key mechanical click
        tap() {
            tone(640, 0.04, 0.07, 'triangle', 420)
        },
        // Clear button: soft downward cave-air swoosh
        clear() {
            noise(0.26, 0.11, 'bandpass', 1400, 1.1, 240);
            tone(320, 0.2, 0.05, 'sine', 150)
        },
        // Theme toggle (Light <-> Dark): deep cellar-switch + power-hum click
        theme(isDark) {
            noise(0.035, 0.075, 'bandpass', 950, 2.2, 420);
            tone(isDark ? 165 : 130, 0.18, 0.12, 'triangle', isDark ? 82 : 195);
            tone(isDark ? 110 : 95, 0.34, 0.07, 'sine', isDark ? 65 : 140, 0.02)
        },
        // Stickers & frames: low resonant chime
        pop() {
            tone(midi(62), 0.32, 0.1, 'sine', midi(69));
            tone(midi(74), 0.26, 0.035, 'triangle', null, 0.02)
        },
        // Pen drawing: soft brush whisper
        brush() {
            if (!canRun('brush', 75))
                return;
            noise(0.06, 0.038, 'bandpass', 1050 + Math.random() * 280, 1.6)
        },
        // Snowball burst: muffled icy crunch + low thump
        snowBurst() {
            noise(0.24, 0.2, 'bandpass', 980, 0.9, 320);
            noise(0.14, 0.1, 'highpass', 2100, 0.8, 800, 0.02);
            tone(135, 0.12, 0.1, 'sine', 52)
        },
        // Brushing snow off cards: soft muffled icy brush
        snowBrush() {
            if (!canRun('snowBrush', 115))
                return;
            noise(0.075, 0.045, 'bandpass', 1650, 1.1, 880)
        },
        // Copy email: clean resonant double-chime
        copy() {
            tone(midi(74), 0.26, 0.095, 'sine');
            tone(midi(81), 0.38, 0.1, 'sine', null, 0.09)
        },
        // 2027 Wish submit: rising eerie-to-warm shimmer chord (Dm(maj7) -> Dmaj9)
        wish() {
            [62, 65, 69, 73, 74, 78, 81, 86].forEach((m, i) => {
                tone(midi(m), 0.95, 0.08, 'sine', null, i * 0.075);
                tone(midi(m + 12), 0.45, 0.022, 'triangle', null, i * 0.075 + 0.02)
            })
        },
        // Midnight 2027: Tannhaus clock tick-tock + golden harmonic reveal
        midnight() {
            tone(1480, 0.035, 0.1, 'triangle', 920, 0);
            tone(1180, 0.035, 0.1, 'triangle', 760, 0.34);
            [50, 62, 69, 74, 78, 81, 86].forEach((m, i) =>
                tone(midi(m), 1.9, 0.095, 'sine', null, 0.65 + i * 0.085))
        },
        // Clicking flying Santa: delicate sleigh-bell jingle shimmer
        sleigh() {
            [86, 90, 93, 98, 93, 98].forEach((m, i) =>
                tone(midi(m), 0.35, 0.055, 'sine', null, i * 0.055));
            noise(0.18, 0.04, 'highpass', 4800, 1.4, 7200)
        }
    };

    function syncUI() {
        musicBtn.classList.toggle('on', musicOn);
        musicBtn.setAttribute('aria-pressed', String(musicOn));
        musicBtn.setAttribute('aria-label', musicOn ? 'Turn music off' : 'Turn music on');
        musicBtn.querySelector('.slash').classList.toggle('is-hidden', musicOn);

        sfxBtn.classList.toggle('on', sfxOn);
        sfxBtn.setAttribute('aria-pressed', String(sfxOn));
        sfxBtn.setAttribute('aria-label', sfxOn ? 'Turn sound effects off' : 'Turn sound effects on');
        sfxBtn.querySelector('.wave').classList.toggle('is-hidden', !sfxOn);
        sfxBtn.querySelector('.slash').classList.toggle('is-hidden', sfxOn)
    }

    musicBtn.onclick = () => {
        ensure(true);
        musicOn = !musicOn;
        savePref(MUSIC_KEY, musicOn);
        if (musicOn)
            startMusic();
        else
            stopMusic();
        syncUI();
        sfx.tap()
    };

    sfxBtn.onclick = () => {
        ensure(true);
        sfxOn = !sfxOn;
        savePref(SFX_KEY, sfxOn);
        syncUI();
        if (sfxOn)
            sfx.tap()
    };

    // Unlock Web Audio cleanly on first user interaction; resume saved music if enabled
    function unlock() {
        ensure(true);
        if (musicOn)
            startMusic();
        removeEventListener('pointerdown', unlock, true);
        removeEventListener('keydown', unlock, true)
    }
    addEventListener('pointerdown', unlock, true);
    addEventListener('keydown', unlock, true);

    syncUI();
    return sfx
})();
const sfx = AudioEngine;

// ==========================================================================
// 2027 tab: live countdown, wish form and greeting card
// ==========================================================================
const NY_TARGET = new Date(2027, 0, 1, 0, 0, 0)
    , NY_KEY = 'winden-2027-wish'
    , GOLD = ['#ffc247', '#ffdc7a', '#f0b429', '#ffe9a8'];
const nyTitle = $('#ny-title')
    , nyUnits = {};
document.querySelectorAll('#ny-clock [data-unit]').forEach(b => nyUnits[b.dataset.unit] = b);
let nyDone = false;

// A gentle golden burst from a point, using the same glitter helper as the pointer
function goldBurst(x, y, spread = 0, rounds = 8) {
    let n = 0;
    const puff = setInterval(() => {
        gx = x + rnd(-spread, spread);
        gy = y;
        glitter(6, GOLD);
        if (++n >= rounds)
            clearInterval(puff)
    }, 160)
}
const centerOf = el => {
    const q = el.getBoundingClientRect();
    return q.width ? [q.left + q.width / 2, q.top + q.height / 2, q.width / 2] : [innerWidth / 2, innerHeight * .3, innerWidth / 4]
};

function tickClock() {
    const left = NY_TARGET - Date.now();
    if (left <= 0) {
        Object.values(nyUnits).forEach(b => b.textContent = '00');
        // The heading may be mid-typing (builders), so wait for the next tick if so
        if (!nyTitle._t && nyTitle.textContent != 'Happy New Year 2027 — Tick, tock.') {
            nyTitle.textContent = 'Happy New Year 2027 — Tick, tock.';
            document.body.classList.add('ny-done')
        }
        if (!nyDone) {
            nyDone = true;
            sfx.midnight();
            const [x, y, s] = centerOf($('#ny-clock'));
            goldBurst(x, y, s, 12)
        }
        return
    }
    const s = Math.floor(left / 1000);
    const v = {
        d: Math.floor(s / 86400),
        h: Math.floor(s % 86400 / 3600),
        m: Math.floor(s % 3600 / 60),
        s: s % 60
    };
    for (const k in v)
        nyUnits[k].textContent = String(v[k]).padStart(2, '0');
    if (view == 'ny2027' && !document.hidden)
        sfx.watchTick(s % 2 === 0)
}
tickClock();
setInterval(tickClock, 1000);

// Saved wish (localStorage can be unavailable, e.g. private mode)
const loadWish = () => {
    try {
        return JSON.parse(localStorage.getItem(NY_KEY))
    } catch {
        return null
    }
};
function renderGreeting(w) {
    const g = $('#ny-greeting');
    g.querySelector('.greet-title').textContent = `See you in 2027, ${w.name}! ✨`;
    g.querySelector('.greet-wish').textContent = `“${w.wish}”`;
    g.classList.remove('is-hidden');
    see(g, 1);
    kids(g, 'button').forEach(b => see(b, 1));
    fit()
}
function restoreGreeting() {
    const w = loadWish();
    if (w)
        renderGreeting(w)
}
// Helper to trigger a client-side file download
function downloadFile(href, filename) {
    const a = document.createElement('a');
    a.href = href;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove()
}
function flashBtn(btn, label) {
    const orig = btn.dataset.orig || (btn.dataset.orig = btn.textContent);
    btn.textContent = label;
    clearTimeout(btn._t);
    btn._t = setTimeout(() => btn.textContent = orig, 2200)
}
// 1. Download a Jan 1, 2027 .ics Time Capsule reminder
function downloadWishIcs(w) {
    const esc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Winden Christmas//OmWho//EN',
        'BEGIN:VEVENT',
        `UID:winden-2027-${Date.now()}@omwhocode.com`,
        'DTSTART:20270101T000000',
        'DTEND:20270101T003000',
        `SUMMARY:${esc(`Your 2027 Wish from Winden (${w.name})`)}`,
        `DESCRIPTION:${esc(`See you in 2027, ${w.name}!\\n\\nYour 2027 wish: "${w.wish}"\\n\\n— https://winden-christmas.omwhocode.com`)}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'DESCRIPTION:Happy New Year 2027 — Tick, tock.',
        'TRIGGER:PT0M',
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    downloadFile(url, 'winden-2027-wish.ics');
    setTimeout(() => URL.revokeObjectURL(url), 1000)
}
// 2. Render & download a shareable Winden 2027 Wish Postcard PNG
function downloadWishCard(w) {
    const W = 1080, H = 620
        , c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    // Winden night sky gradient
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#050b0f');
    sky.addColorStop(0.6, '#12252d');
    sky.addColorStop(1, '#213a43');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    // Faint golden Triquetra rings
    g.save();
    g.translate(W / 2, H / 2);
    g.strokeStyle = 'rgba(255, 194, 71, 0.14)';
    g.lineWidth = 2;
    [190, 150, 92].forEach(r => { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke() });
    g.restore();
    // Subtle pine silhouettes along bottom
    g.fillStyle = '#091419';
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W; x += 54) {
        const peak = H - 70 - ((x * 37) % 75);
        g.lineTo(x + 27, peak);
        g.lineTo(x + 54, H - 18)
    }
    g.lineTo(W, H);
    g.closePath();
    g.fill();
    // Gentle snowflakes
    g.fillStyle = 'rgba(236, 232, 218, 0.45)';
    for (let i = 0; i < 42; i++) {
        const sx = (i * 97 + 41) % W
            , sy = (i * 53 + 29) % (H - 90)
            , sr = 1.5 + (i % 3);
        g.beginPath();
        g.arc(sx, sy, sr, 0, Math.PI * 2);
        g.fill()
    }
    // Warm amber border
    g.strokeStyle = 'rgba(255, 194, 71, 0.42)';
    g.lineWidth = 3;
    g.strokeRect(28, 28, W - 56, H - 56);
    // Typography
    g.textAlign = 'center';
    g.fillStyle = 'rgba(236, 232, 218, 0.65)';
    g.font = '700 18px "DM Sans", sans-serif';
    g.fillText('WINDEN CHRISTMAS  ·  2027 TIME CAPSULE', W / 2, 112);

    g.fillStyle = '#ffc247';
    g.font = '600 58px "Caveat", cursive, serif';
    g.fillText(`See you in 2027, ${w.name}!`, W / 2, 224);

    // Word-wrap the wish cleanly across up to 3 lines
    g.fillStyle = '#ece8da';
    g.font = '500 32px "DM Sans", sans-serif';
    const words = `“${w.wish}”`.split(/\s+/)
        , lines = [];
    let cur = '';
    for (const word of words) {
        const test = cur ? `${cur} ${word}` : word;
        if (g.measureText(test).width > W - 180 && cur) {
            lines.push(cur);
            cur = word
        } else {
            cur = test
        }
    }
    if (cur) lines.push(cur);
    const startY = 310 - (lines.length - 1) * 22;
    lines.slice(0, 4).forEach((ln, i) => g.fillText(ln, W / 2, startY + i * 48));

    g.fillStyle = 'rgba(255, 194, 71, 0.85)';
    g.font = '700 18px "DM Sans", sans-serif';
    g.fillText('winden-christmas.omwhocode.com', W / 2, H - 62);

    const slug = w.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'visitor';
    downloadFile(c.toDataURL('image/png'), `winden-2027-wish-${slug}.png`)
}
$('#btn-ics')?.addEventListener('click', () => {
    const w = loadWish();
    if (!w) return;
    downloadWishIcs(w);
    sfx.copy();
    flashBtn($('#btn-ics'), 'Reminder saved!')
});
$('#btn-card')?.addEventListener('click', () => {
    const w = loadWish();
    if (!w) return;
    downloadWishCard(w);
    sfx.pop();
    flashBtn($('#btn-card'), 'Card saved!')
});
{
    const form = $('#wish-form')
        , saved = loadWish();
    if (saved) {
        form.elements.name.value = saved.name;
        form.elements.wish.value = saved.wish;
        setVisitorName(saved.name)
    }
    form.addEventListener('submit', e => {
        e.preventDefault();
        const w = {
            name: form.elements.name.value.trim().slice(0, 24),
            wish: form.elements.wish.value.trim().slice(0, 80)
        };
        if (!w.name || !w.wish)
            return;
        try {
            localStorage.setItem(NY_KEY, JSON.stringify(w))
        } catch { }
        setVisitorName(w.name);
        renderGreeting(w);
        sfx.wish();
        const [x, y, s] = centerOf(form.querySelector('.send'));
        goldBurst(x, y, s)
    })
}

// Click flying Santa for a golden glitter trail and sleigh-bell shimmer
$('#santa')?.addEventListener('click', () => {
    const [x, y, s] = centerOf($('#santa'));
    sfx.sleigh();
    goldBurst(x, y, s * 0.6, 6)
});

// Iconic Dark "lights flicker" when the passage opens (theme toggle, 2027 tab, or clicking the cave)
let flickerTimer;
function triggerFlicker() {
    if (still)
        return;
    document.body.classList.remove('flicker');
    void document.body.offsetWidth; // restart CSS animation cleanly
    document.body.classList.add('flicker');
    clearTimeout(flickerTimer);
    flickerTimer = setTimeout(() => document.body.classList.remove('flicker'), 980)
}

$('#cave')?.addEventListener('click', () => {
    const [x, y, s] = centerOf($('#cave'));
    sfx.nav();
    triggerFlicker();
    goldBurst(x, y + 8, s * 0.35, 7)
});
