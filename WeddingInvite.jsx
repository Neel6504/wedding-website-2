import { useState, useEffect, useRef, useCallback } from "react";

// ---- CONFIG: add your own photos and music here ----
const MUSIC = ""; // e.g. "/music.mp3"
const PHOTOS = []; // e.g. ["/p1.jpg","/p2.jpg","/p3.jpg","/p4.jpg"]
const WEDDING = new Date("2027-01-20T11:00:00+05:30");
const FL = ["🌸", "🌼", "🌺", "🤍", "🌷"];

const FUNCTIONS = [
  ["🏊", "linear-gradient(#bfe6ee,#f6efdc)", "Pool Party", "19 January", "11:00 AM", "Summer pastels", "#9fd3dc"],
  ["🌼", "linear-gradient(#f7d77a,#f6efdc)", "Mayra", "19 January", "2:30 PM", "Yellow & ivory", "#f2c94c"],
  ["💃", "linear-gradient(#e7b6c0,#f6efdc)", "Sangeet Night", "19 January", "7:00 PM", "Glam jewel tones", "#0b5d4b"],
  ["🐎", "linear-gradient(#f0c987,#f6efdc)", "Baraat", "20 January", "9:00 AM", "Festive ethnic", "#d8a7a0"],
  ["🔥", "linear-gradient(#f4b88f,#f6efdc)", "Pheras", "20 January", "11:00 AM", "Traditional ivory & gold", "#b8892f"],
  ["🥂", "linear-gradient(#0f7a62,#f6efdc)", "Reception", "20 January", "7:00 PM", "Formal evening", "#06382d"],
];
const STORY = ["The beginning", "Our laughter", "The promise", "Forever starts"];

const CSS = `
.wi{--em:#0b5d4b;--gold:#b8892f;--rose:#d8a7a0;--ivory:#faf6ec;--ink:#2b2a26;min-height:100vh;background:radial-gradient(circle at 30% 20%,#fff,#efe9dc 70%);color:var(--ink);font:400 15px/1.5 Lato,sans-serif;overflow-x:hidden;position:relative;box-sizing:border-box}
.wi *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.wi h1,.wi h2,.wi h3,.wi .cg{font-family:'Cormorant Garamond',serif;font-weight:700;color:var(--em);margin:0}
.wi .gold{color:var(--gold)}
.sec{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 22px;text-align:center;position:relative}
.rv{opacity:0;transform:translateY(18px);transition:opacity 1s,transform 1s}.rv.in{opacity:1;transform:none}
.intro{position:fixed;inset:0;z-index:50;background:radial-gradient(circle,#fff,#e8e2d4);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity 1.2s}
.box{width:210px;height:160px;position:relative;perspective:700px;opacity:0;transition:opacity .8s,transform 2s}
.box .b{position:absolute;inset:40px 0 0;background:linear-gradient(145deg,#0f7a62,#06382d);border:3px solid var(--gold);border-radius:6px;box-shadow:0 20px 30px #0005}
.lid{position:absolute;left:-6px;right:-6px;top:10px;height:50px;background:repeating-linear-gradient(45deg,#f6efdc 0 6px,#e4d8b8 6px 8px);border:3px solid var(--gold);border-radius:8px;transform-origin:50% 0;transition:transform 1.6s cubic-bezier(.6,0,.2,1);display:flex;align-items:center;justify-content:center;font-size:30px;color:var(--gold)}
.box.open .lid{transform:rotateX(-110deg) translateY(-20px)}
.glow{position:absolute;left:10%;right:10%;top:30px;height:60px;background:radial-gradient(#ffe9a8,transparent 70%);opacity:0;transition:opacity 1.2s}.box.open .glow{opacity:1}
.tap{font:italic 500 22px 'Cormorant Garamond',serif;color:var(--em);opacity:0;transition:opacity .8s}
.star path{stroke-dasharray:400;stroke-dashoffset:400;animation:draw 2s ease-in-out infinite alternate}
@keyframes draw{to{stroke-dashoffset:0}}
.med{width:92px;height:92px;margin:0 auto 10px}
.p1{height:100svh;min-height:560px;padding:50px 20px 30px;justify-content:space-between}
.nm{font-size:44px;min-height:52px;line-height:1}.nm span{display:inline-block;opacity:0;filter:blur(6px);animation:ch .5s forwards}
@keyframes ch{to{opacity:1;filter:none}}
.arrow{width:18px;height:18px;border:solid var(--gold);border-width:0 3px 3px 0;transform:rotate(45deg);animation:bob 1.4s infinite;margin:0 auto}
@keyframes bob{50%{transform:translateY(8px) rotate(45deg)}}
.small{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#6b6556}
.rod{width:290px;height:14px;background:linear-gradient(var(--gold),#7a5a1a);border-radius:7px;position:relative}
.rod:before,.rod:after{content:"";position:absolute;top:-4px;width:22px;height:22px;border-radius:50%;background:radial-gradient(#ffe9a8,var(--gold) 70%,#7a5a1a)}
.rod:before{left:-14px}.rod:after{right:-14px}
.scr{width:262px;height:0;overflow:hidden;background:linear-gradient(#fffdf6,#f3ead2);border:3px double var(--gold);border-top:0;transition:height 1.8s cubic-bezier(.3,.7,.2,1);display:flex;align-items:center;justify-content:center;box-shadow:0 14px 26px #0003;position:relative}
.scr.open{height:330px}
.in2{border:1px solid var(--gold);margin:10px;padding:14px 8px;width:calc(100% - 20px)}
.cn{position:absolute;font-size:22px}
.dv{font-size:20px;letter-spacing:8px;opacity:.8;margin:2px 0 6px}
.tas{width:26px;height:80px;margin-top:6px;background:linear-gradient(var(--em),#06382d);border-radius:4px 4px 13px 13px;touch-action:none;position:relative;cursor:grab}
.tas:before{content:"";position:absolute;left:11px;top:-14px;width:4px;height:14px;background:var(--gold)}
.fing{position:absolute;font-size:30px;animation:pull 2s infinite;pointer-events:none}
@keyframes pull{0%{transform:translateY(-4px)}60%,100%{transform:translateY(34px)}}
.cdn{margin:22px 0 12px;font:700 17px Lato;color:var(--em)}
.btn{display:inline-block;border:1.5px solid var(--gold);background:#fff8;color:var(--em);padding:11px 22px;border-radius:30px;font:700 13px Lato;letter-spacing:.08em;text-decoration:none;margin:5px}
.car{width:100%;height:430px;position:relative;perspective:900px;touch-action:pan-y;overflow:hidden}
.cd{position:absolute;left:50%;top:10px;width:230px;margin-left:-115px;height:390px;border-radius:115px 115px 14px 14px;background:linear-gradient(#fff,var(--ivory));border:4px solid var(--em);box-shadow:0 14px 26px #0003;padding:44px 18px 16px;transition:transform .6s,opacity .6s,filter .6s;overflow:hidden}
.cd.arch{border-color:var(--gold)}
.cd .sc{height:120px;border-radius:60px 60px 6px 6px;margin-bottom:10px;display:flex;align-items:center;justify-content:center;font-size:46px;overflow:hidden}
.cd h3{font-size:25px}.cd p{margin:3px 0;font-size:13px}
.sw{display:inline-block;width:12px;height:12px;border-radius:50%;vertical-align:-1px;border:1px solid var(--gold)}
.ic{display:inline-block;animation:sw 2.4s ease-in-out infinite}@keyframes sw{50%{transform:rotate(12deg) scale(1.1)}}
.dots{display:flex;gap:7px;justify-content:center;margin-top:8px}.dots i{width:7px;height:7px;border-radius:50%;background:#cfc6ae;transition:background .4s}.dots i.on{background:var(--gold)}
.rec{background:linear-gradient(160deg,#0f7a62,#06382d);color:#f1dfae;border:3px solid var(--gold);border-radius:20px;padding:44px 24px;width:100%;max-width:340px;position:relative;overflow:hidden}
.rec h2{color:#f1dfae!important;font-size:38px}
.spk{position:absolute;color:#ffe9a8;animation:tw 2.5s infinite}@keyframes tw{50%{opacity:.2;transform:scale(.5)}}
.rs{position:absolute;font-size:34px;transform:scale(0);transition:transform 2s}.rec.in .rs{transform:scale(1)}
.fx{position:fixed;pointer-events:none;z-index:5;font-size:56px;will-change:transform;opacity:.9}
.lant{position:fixed;top:0;left:0;right:0;height:80px;z-index:6;pointer-events:none;display:flex;justify-content:space-around}
.ln{transform-origin:50% 0;will-change:transform;font-size:34px;line-height:1;text-align:center}.ln:before{content:"";display:block;width:2px;height:22px;background:var(--gold);margin:0 auto}
.pt{position:fixed;top:-30px;z-index:60;font-size:18px;animation:fall linear forwards;pointer-events:none}
@keyframes fall{to{transform:translate(var(--dx),110vh) rotate(540deg)}}
`;

const FIXED = [
  ["🌼", { left: -14, top: "12%" }, 0.06, 1], ["🌹", { right: -14, top: "40%" }, -0.05, -1],
  ["🌹", { left: -10, bottom: "6%" }, 0.08, 1], ["🌼", { right: -12, bottom: "2%" }, -0.07, -1],
  ["🌳", { left: -18, bottom: -6, fontSize: 84 }, 0.03, 0.4], ["🌴", { right: -18, bottom: -6, fontSize: 84 }, 0.03, -0.4],
  ["🌺", { left: -8, top: "62%", fontSize: 40 }, 0.1, 1], ["🌸", { right: -6, top: "20%", fontSize: 40 }, -0.09, -1],
  ["🌷", { left: "46%", bottom: -10, fontSize: 34 }, 0.05, 1],
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.target.classList.toggle("in", e.isIntersecting), { threshold: 0.3 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return ref;
}
const Rv = ({ as: T = "div", className = "", ...p }) => <T ref={useReveal()} className={`rv ${className}`} {...p} />;

function Carousel({ items }) {
  const [cur, setCur] = useState(0);
  const x0 = useRef(null);
  const n = items.length;
  return (
    <>
      <div className="car"
        onPointerDown={(e) => (x0.current = e.clientX)}
        onPointerUp={(e) => {
          if (x0.current == null) return;
          const dx = e.clientX - x0.current;
          if (Math.abs(dx) > 30) setCur((c) => (c + (dx < 0 ? 1 : -1) + n) % n);
          x0.current = null;
        }}>
        {items.map((it, i) => {
          let o = ((i - cur + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          if (o > n / 2) o -= n;
          const a = Math.abs(o);
          return (
            <div key={i} className={`cd ${it.cls || ""}`} style={{
              transform: `translateX(${o * 150}px) translateZ(${-a * 140}px) rotateY(${-o * 28}deg) scale(${a ? 0.85 : 1})`,
              opacity: a > 1 ? 0 : 1, filter: a ? "blur(2px)" : "none", zIndex: 9 - a,
            }}>{it.body}</div>
          );
        })}
      </div>
      <div className="dots">{items.map((_, i) => <i key={i} className={i === cur ? "on" : ""} />)}</div>
    </>
  );
}

export default function WeddingInvite() {
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [scrollOpen, setScrollOpen] = useState(false);
  const [count, setCount] = useState("—");
  const [bits, setBits] = useState([]);
  const fixedRefs = useRef([]);
  const lantRefs = useRef([]);
  const audio = useRef(null);
  const drag = useRef(null);
  const uid = useRef(0);

  // preload fonts, music, photos behind loader
  useEffect(() => {
    if (!document.getElementById("wi-fonts")) {
      const l = document.createElement("link");
      l.id = "wi-fonts"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Lato:wght@400;700&display=swap";
      document.head.appendChild(l);
    }
    const jobs = [
      Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 4000))]),
      ...(MUSIC ? [new Promise((r) => { const a = audio.current; a.addEventListener("canplaythrough", r, { once: true }); a.addEventListener("error", r, { once: true }); a.src = MUSIC; })] : []),
      ...PHOTOS.map((s) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = s; })),
    ];
    Promise.all(jobs).then(() => setReady(true));
  }, []);

  const spawn = useCallback((n, dust) => {
    const mk = Array.from({ length: n }, (_, i) => ({
      id: ++uid.current, t: dust ? "✨" : FL[i % 5], left: dust ? 30 + Math.random() * 40 : Math.random() * 100,
      top: dust ? "45vh" : undefined, dx: (Math.random() * (dust ? 240 : 120) - (dust ? 120 : 60)),
      dur: dust ? 1.5 + Math.random() * 2 : 4 + Math.random() * 4, delay: dust ? 0 : Math.random() * 1.5,
    }));
    setBits((b) => [...b, ...mk]);
    setTimeout(() => setBits((b) => b.filter((x) => !mk.includes(x))), 10000);
  }, []);

  const openBox = () => {
    if (!ready || opened) return;
    setOpened(true);
    setTimeout(() => {
      setZoom(true); setGone(true); spawn(22);
      "Shayog".split("").forEach((c, i) => setTimeout(() => setN1((s) => s + c), 300 + i * 160));
      "Surbhi".split("").forEach((c, i) => setTimeout(() => setN2((s) => s + c), 1900 + i * 160));
      if (MUSIC && audio.current) {
        const a = audio.current; a.volume = 0; a.play().catch(() => {});
        let v = 0; const t = setInterval(() => { a.volume = Math.min(1, (v += 0.05)); if (v >= 1) clearInterval(t); }, 200);
      }
    }, 1700);
    setTimeout(() => setZoom("done"), 3200);
  };

  // falling flowers continue
  useEffect(() => {
    if (!zoom) return;
    const t = setInterval(() => { if (!document.hidden) spawn(2); }, 1800);
    return () => clearInterval(t);
  }, [zoom, spawn]);

  // parallax + lanterns (transform only, rAF throttled)
  useEffect(() => {
    let tick = false;
    const on = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const y = window.scrollY;
        FIXED.forEach(([, , k, d], i) => { const e = fixedRefs.current[i]; if (e) e.style.transform = `translateY(${y * k}px) rotate(${Math.sin(y / 200) * 10 * d}deg)`; });
        lantRefs.current.forEach((l, i) => { if (l) l.style.transform = `rotate(${Math.sin(y / 150 + i) * 9}deg)`; });
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // countdown
  useEffect(() => {
    const f = () => {
      const d = Math.max(0, WEDDING - Date.now()) / 1000 | 0;
      setCount(`${d / 86400 | 0}d · ${(d % 86400) / 3600 | 0}h · ${(d % 3600) / 60 | 0}m · ${d % 60}s`);
    };
    f(); const t = setInterval(f, 1000); return () => clearInterval(t);
  }, []);

  const pull = () => { if (scrollOpen) return; setScrollOpen(true); spawn(30); spawn(26, true); };
  const calUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Shayog+%26+Surbhi+Wedding&dates=20270120T053000Z/20270120T120000Z&location=Amphitheater";

  const festItems = FUNCTIONS.map(([ic, bg, t, day, time, dc, col]) => ({
    body: (<>
      <div className="sc" style={{ background: bg }}><span className="ic">{ic}</span></div>
      <h3>{t}</h3><p><b>{day}</b></p><p>{time}</p><p>Amphitheater</p>
      <p><span className="sw" style={{ background: col }} /> {dc}</p>
    </>),
  }));
  const storyItems = STORY.map((t, i) => ({
    cls: "arch",
    body: (<>
      <div className="sc" style={{ height: 260, fontSize: 60, background: "linear-gradient(#f6efdc,#e8d6b0)" }}>
        {PHOTOS[i] ? <img src={PHOTOS[i]} alt={t} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "📷"}
      </div>
      <h3 style={{ fontSize: 22 }}>{t}</h3>
    </>),
  }));

  return (
    <div className="wi">
      <style>{CSS}</style>
      <audio ref={audio} loop preload="auto" />

      {zoom !== "done" && (
        <div className="intro" onClick={openBox} style={{ opacity: gone ? 0 : 1 }}>
          {!ready && (
            <svg className="star" width="90" viewBox="0 0 100 100" fill="none" stroke="#b8892f" strokeWidth="2">
              <path d="M50 4 62 38 96 50 62 62 50 96 38 62 4 50 38 38Z" /><path d="M20 20 50 32 80 20 68 50 80 80 50 68 20 80 32 50Z" />
            </svg>
          )}
          <div className={`box ${opened ? "open" : ""}`} style={{ opacity: ready ? 1 : 0, transform: zoom ? "scale(6)" : "none" }}>
            <div className="b" /><div className="glow" /><div className="lid">🕉</div>
          </div>
          <div className="tap" style={{ opacity: ready && !opened ? 1 : 0 }}>Tap the box to open</div>
        </div>
      )}

      <div className="lant">{[0, 1, 2].map((i) => <div key={i} className="ln" ref={(e) => (lantRefs.current[i] = e)}>🏮</div>)}</div>
      {FIXED.map(([e, pos], i) => <div key={i} className="fx" style={pos} ref={(el) => (fixedRefs.current[i] = el)}>{e}</div>)}
      {bits.map((b) => (
        <div key={b.id} className="pt" style={{ left: b.dust ? undefined : `${b.left}vw`, top: b.top, "--dx": `${b.dx}px`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}>{b.t}</div>
      ))}

      {/* 2. First page */}
      <section className="sec p1">
        <div style={{ paddingTop: 20 }}>
          <svg className="med" viewBox="0 0 100 100"><path d="M50 3 61 39 97 50 61 61 50 97 39 61 3 50 39 39Z" fill="none" stroke="#b8892f" strokeWidth="2" /><circle cx="50" cy="50" r="22" fill="#b8892f" /><text x="50" y="60" fontSize="28" textAnchor="middle" fill="#fff">🕉</text></svg>
          <div className="small">Together with their families</div>
        </div>
        <div>
          <div className="small" style={{ marginBottom: 6 }}>Son of Sapna &amp; Yogesh Ji Sanghvi</div>
          <h1 className="nm">{[...n1].map((c, i) => <span key={i}>{c}</span>)}</h1>
          <div className="cg gold" style={{ fontSize: 34 }}>&amp;</div>
          <h1 className="nm">{[...n2].map((c, i) => <span key={i}>{c}</span>)}</h1>
          <div className="small" style={{ marginTop: 6 }}>Daughter of Karuna &amp; Suresh Sancheti</div>
        </div>
        <div>
          <p className="cg" style={{ fontSize: 20, margin: "0 0 14px", fontStyle: "italic" }}>request the pleasure of your company at the wedding celebrations<br />आपके आशीर्वाद के साथ आमंत्रित हैं</p>
          <div className="arrow" />
        </div>
      </section>

      {/* 3. Save the date */}
      <section className="sec">
        <Rv as="h2" style={{ fontSize: 38 }}>Save the Date</Rv>
        <Rv as="p" className="small">Pull the tassel</Rv>
        <div className="rod" />
        <div className={`scr ${scrollOpen ? "open" : ""}`}>
          <span className="cn" style={{ left: 6, top: 4 }}>🌼</span><span className="cn" style={{ right: 6, top: 4 }}>🌼</span>
          <span className="cn" style={{ left: 6, bottom: 4 }}>🌸</span><span className="cn" style={{ right: 6, bottom: 4 }}>🌸</span>
          <div className="in2">
            <div style={{ fontSize: 40 }}>🕉</div><div className="dv">❖ ✦ ❖</div>
            <div className="small">Shayog &amp; Surbhi</div>
            <div className="cg gold" style={{ fontSize: 22, fontStyle: "italic", marginTop: 6 }}>Wednesday</div>
            <div className="cg" style={{ fontSize: 84, lineHeight: 0.95 }}>20</div>
            <div className="cg gold" style={{ fontSize: 28, letterSpacing: ".2em" }}>JANUARY</div>
            <div className="cg" style={{ fontSize: 26 }}>2027</div>
            <div className="dv">❖ ✦ ❖</div><div className="small">Pheras · 11:00 AM</div>
          </div>
        </div>
        <div className="tas" onClick={pull}
          onPointerDown={(e) => { drag.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current != null && e.clientY - drag.current > 30) pull(); }}
          onPointerUp={() => (drag.current = null)}>
          {!scrollOpen && <span className="fing">👆</span>}
        </div>
        <div className="cdn">{count}</div>
        <a className="btn" href={calUrl} target="_blank" rel="noreferrer">ADD TO CALENDAR</a>
      </section>

      {/* 4. Festivities */}
      <section className="sec" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <Rv as="h2" style={{ fontSize: 38 }}>Wedding Festivities</Rv>
        <Rv as="p" className="small" style={{ margin: "4px 0 14px" }}>Swipe through the days</Rv>
        <Carousel items={festItems} />
      </section>

      {/* 5. Our story */}
      <section className="sec" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <Rv as="h2" style={{ fontSize: 38 }}>Our Story</Rv>
        <Rv as="p" className="small" style={{ margin: "4px 0 14px" }}>Swipe through our moments</Rv>
        <Carousel items={storyItems} />
      </section>

      {/* 6. Reception */}
      <section className="sec">
        <Rv className="rec">
          <span className="spk" style={{ left: 14, top: 20 }}>✦</span>
          <span className="spk" style={{ right: 20, top: 60, animationDelay: "1s" }}>✦</span>
          <span className="rs" style={{ left: -6, bottom: -6 }}>🤍</span><span className="rs" style={{ right: -6, bottom: -6 }}>🤍</span>
          <div className="small" style={{ color: "#e6cf8e" }}>Grand Reception</div>
          <h2 style={{ margin: "10px 0" }}>Dinner &amp; Celebration</h2>
          <div className="cg" style={{ fontSize: 24, color: "#f1dfae" }}>20 January 2027 · 7:00 PM</div>
          <p>Amphitheater<br />स्वागत समारोह</p>
        </Rv>
      </section>

      {/* 8. Closing */}
      <section className="sec">
        <div style={{ fontSize: 60 }}>🕉</div>
        <Rv as="h2" style={{ fontSize: 36, margin: "10px 0" }}>We can't wait to celebrate with you</Rv>
        <Rv as="p" className="cg" style={{ fontSize: 21 }}>With love,<br />Sapna &amp; Yogesh Ji Sanghvi<br />Karuna &amp; Suresh Sancheti<br /><span className="gold">Shayog &amp; Surbhi</span></Rv>
        <div className="ic" style={{ fontSize: 30, marginTop: 20 }}>🏮 🏮 🏮</div>
      </section>
    </div>
  );
}
