(async () => {
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RESET = ':root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}';
const HEAD_STATIC = '<meta name="claude:viewport-fit-sides" content="cover">\n<meta name="claude:search" content="ხილბოსტნეულის ონლაინ მაღაზია ქართულ ენაზე. მომხმარებელი ირჩევს ხილსა და ბოსტნეულს, ავსებს მისამართს, შეკვეთა მიდის WhatsApp-ით, გადახდისთვის ჩანს ანგარიშის ნომერი. მფლობელს აქვს პაროლით დაცული ადმინისტრატორის რეჟიმი პროდუქტების, ფოტოებისა და ფასების სამართავად. Fruit and vegetable shop with admin panel.">\n<meta name="description" content="ხილბოსტნეულის ონლაინ მაღაზია: აირჩიეთ ხილი და ბოსტნეული, გააგზავნეთ შეკვეთა WhatsApp-ით და გადაიხადეთ ნაღდით ან გადარიცხვით.">\n<meta property="og:type" content="website">\n<meta property="og:title" content="ხილ-ბოსტანი">\n<meta property="og:description" content="ხილბოსტნეულის ონლაინ მაღაზია: აირჩიეთ ხილი და ბოსტნეული, გააგზავნეთ შეკვეთა WhatsApp-ით და გადაიხადეთ ნაღდით ან გადარიცხვით.">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;700;800&display=swap">\n';

const CSS = `
:root{--bg:#d8efa6;--surface:#fff;--fg:#14261a;--muted:#5b6b5f;--line:#dbe4d6;--leaf:#1e8a42;--leaf-fg:#fff;--ink:#0b4a23;--sun:#ffd23f;--sun-fg:#1d3a0e;--tomato:#c93d25;--soft:#e6f3cf;--warn:#fff1c2;--warn-fg:#5a4300;--shadow:0 1px 2px rgba(15,59,34,.06),0 8px 24px rgba(15,59,34,.07);
--font:"Noto Sans Georgian",system-ui,sans-serif}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) body{background:linear-gradient(180deg,#0f1812,#16230f) fixed,var(--bg)}:root:not([data-theme="light"]){--bg:#0f1812;--surface:#18241c;--fg:#e8efe5;--muted:#9db09f;--line:#2a3a2e;--leaf:#5fbf80;--leaf-fg:#0c1a10;--ink:#0b2a18;--tomato:#ff7a5f;--soft:#21332a;--warn:#3d3414;--warn-fg:#f3dc8a;--shadow:0 1px 2px rgba(0,0,0,.3),0 8px 24px rgba(0,0,0,.25);color-scheme:dark}}
:root[data-theme="dark"] body{background:linear-gradient(180deg,#0f1812,#16230f) fixed,var(--bg)}
:root[data-theme="dark"]{--bg:#0f1812;--surface:#18241c;--fg:#e8efe5;--muted:#9db09f;--line:#2a3a2e;--leaf:#5fbf80;--leaf-fg:#0c1a10;--ink:#0b2a18;--tomato:#ff7a5f;--soft:#21332a;--warn:#3d3414;--warn-fg:#f3dc8a;--shadow:0 1px 2px rgba(0,0,0,.3),0 8px 24px rgba(0,0,0,.25);color-scheme:dark}
*{box-sizing:border-box}
html{background:var(--bg)}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 8% 12%,rgba(46,160,80,.35) 0 14%,transparent 38%),radial-gradient(circle at 96% 38%,rgba(255,210,63,.5) 0 12%,transparent 34%),radial-gradient(circle at 20% 92%,rgba(255,138,61,.28) 0 10%,transparent 30%),radial-gradient(circle at 88% 96%,rgba(126,217,87,.45) 0 12%,transparent 32%)}
body{position:relative;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Ccircle cx='22' cy='26' r='8' fill='rgba(255,210,63,.45)'/%3E%3Cpath d='M96 34c16-20 38-20 42-15-4 18-24 31-42 15z' fill='rgba(30,138,66,.16)'/%3E%3Ccircle cx='78' cy='112' r='6' fill='rgba(255,138,61,.35)'/%3E%3Cpath d='M22 128c9-14 25-14 30-9-4 12-19 20-30 9z' fill='rgba(30,138,66,.14)'/%3E%3Ccircle cx='132' cy='96' r='5' fill='rgba(232,64,42,.25)'/%3E%3C/svg%3E"),linear-gradient(180deg,#bfe67f 0,#dff2a8 40%,#fff0a0 100%) fixed,var(--bg);color:var(--fg);font-family:var(--font);font-size:15px;line-height:1.5;padding-block:0 5.5rem;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
button{font:inherit}
.wrap{max-width:1120px;margin:0 auto}
.hero{position:relative;overflow:hidden;margin-top:1rem;border-radius:22px;padding:clamp(1.4rem,5vw,2.8rem);color:#fff;
 background:radial-gradient(circle at 88% 20%,rgba(255,210,63,.9) 0 70px,rgba(255,210,63,.25) 71px 120px,transparent 121px),linear-gradient(135deg,#22a14f,#0b4a23)}
.heroadm{position:absolute;left:1rem;top:1rem;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);color:#fff;border-radius:99px;padding:.25rem .8rem;font-size:.8rem;cursor:pointer}
.hero h1{margin-top:1.6rem}
.hero h1{margin:0;font-size:clamp(2rem,7vw,3.4rem);font-weight:800;letter-spacing:-.02em;line-height:1.1;text-wrap:balance;max-width:14ch}
.hero p{margin:.7rem 0 0;max-width:46ch;color:rgba(255,255,255,.85);font-size:1.05rem}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.2rem}
.chips span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);padding:.25rem .75rem;border-radius:99px;font-size:.85rem}
.main{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:1.6rem;align-items:start;margin-top:1.4rem}
@media(max-width:860px){.main{grid-template-columns:minmax(0,1fr)}}
.tabs{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem}
.tab{border:1px solid var(--line);background:var(--surface);color:var(--fg);padding:.45rem 1rem;border-radius:99px;cursor:pointer;font-weight:500}
.tab[aria-pressed="true"]{background:var(--leaf);color:var(--leaf-fg);border-color:var(--leaf)}
:root[data-theme="dark"] .tab[aria-pressed="true"]{background:var(--leaf);color:var(--leaf-fg);border-color:var(--leaf)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .tab[aria-pressed="true"]{background:var(--leaf);color:var(--leaf-fg);border-color:var(--leaf)}}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:1rem}
.card{background:var(--surface);border-radius:18px;border-bottom:5px solid var(--c,var(--sun));overflow:hidden;display:flex;flex-direction:column;min-width:0;box-shadow:var(--shadow)}
.imgwrap{position:relative}
.pic{display:block;width:100%;aspect-ratio:1/1;object-fit:cover}
.ph{display:grid;place-items:center;font-size:3.2rem;font-weight:800;color:rgba(255,255,255,.92)}
.pricepill{position:absolute;left:.6rem;bottom:.6rem;background:var(--sun);color:var(--sun-fg);border-radius:99px;padding:.2rem .7rem;font-weight:800;font-variant-numeric:tabular-nums;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.pricepill small{font-weight:600;opacity:.75}
.photo-btn{position:absolute;right:.5rem;top:.5rem;background:rgba(15,40,25,.78);color:#fff;border:0;border-radius:99px;padding:.3rem .75rem;cursor:pointer;font-size:.8rem}
.card.out .pic{filter:grayscale(1);opacity:.55}
.badge{position:absolute;left:.6rem;top:.6rem;background:var(--tomato);color:#fff;border-radius:99px;padding:.15rem .65rem;font-size:.78rem;font-weight:700}
.card .body{padding:.8rem .9rem .9rem;display:flex;flex-direction:column;gap:.55rem;flex:1}
.name{font-weight:700;overflow-wrap:anywhere;line-height:1.3}
.add{margin-top:auto;border:0;background:var(--sun);color:var(--sun-fg);border-radius:99px;padding:.5rem;font-weight:700;cursor:pointer}
.add:hover{filter:brightness(1.08)}
.step{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:.3rem;background:var(--soft);border-radius:99px;padding:.2rem}
.step button,.line button{width:34px;height:34px;border-radius:50%;background:var(--surface);color:var(--fg);font-size:1.15rem;cursor:pointer;border:1px solid var(--line)}
.step span{font-variant-numeric:tabular-nums;font-weight:700}
.adm-row{display:flex;gap:.4rem}
.adm-row button{flex:1;padding:.3rem;border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:8px;cursor:pointer;font-size:.82rem}
.adm-row .danger{color:var(--tomato);border-color:var(--tomato)}
aside{background:var(--surface);border-radius:20px;padding:1.2rem;box-shadow:var(--shadow);position:sticky;top:calc(env(safe-area-inset-top,0px) + 4.5rem)}
@media(max-width:860px){aside{position:static}}
h2{font-size:1.2rem;font-weight:800;margin:0 0 .6rem}
.empty{color:var(--muted);margin:.2rem 0 .8rem}
.line{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.4rem 0;border-bottom:1px solid var(--line)}
.line .t{min-width:0;font-weight:500}.line small{color:var(--muted);display:block;font-weight:400}
.line .q{display:flex;align-items:center;gap:.3rem;font-variant-numeric:tabular-nums}
.total{display:flex;justify-content:space-between;font-weight:800;font-size:1.2rem;padding:.8rem 0;font-variant-numeric:tabular-nums}
label{display:block;font-size:.85rem;color:var(--muted);margin:.6rem 0 .2rem}
input,textarea,select{width:100%;font:inherit;color:var(--fg);background:var(--surface);border:1px solid #b9d28a;border-radius:10px;padding:.55rem .7rem}
input:focus-visible,textarea:focus-visible,select:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid var(--leaf);outline-offset:2px}
.pay{display:grid;gap:.4rem;margin-top:.3rem}
.pay label,label.chk{display:flex;gap:.5rem;align-items:flex-start;color:var(--fg);font-size:.95rem;margin:0;padding:.55rem .7rem;border:1px solid var(--line);border-radius:10px;cursor:pointer}
label.chk{margin-top:.8rem}
.pay input,label.chk input{width:auto;margin-top:.25rem}
.bank{background:var(--soft);border-radius:10px;padding:.7rem .8rem;margin-top:.5rem;font-size:.9rem;overflow-wrap:anywhere;white-space:pre-line}
.send{display:block;text-align:center;text-decoration:none;margin-top:.9rem;background:var(--sun);color:var(--sun-fg);padding:.85rem;border-radius:99px;font-weight:800;box-shadow:0 4px 14px rgba(255,210,63,.45)}
.send[aria-disabled="true"]{opacity:.4;pointer-events:none}
.hint{font-size:.85rem;color:var(--muted);margin:.5rem 0 0}
.btn{border:1px solid var(--line);background:transparent;color:var(--fg);border-radius:99px;padding:.5rem 1rem;cursor:pointer;text-decoration:none;display:inline-block;text-align:center}
.btn.main{background:var(--leaf);color:var(--leaf-fg);border-color:var(--leaf);font-weight:700}
.copy{margin-top:.5rem;width:100%}
.bar{position:fixed;left:0;right:0;bottom:0;display:none;padding:.8rem max(16px,env(safe-area-inset-right,0px)) calc(.8rem + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));background:var(--leaf);color:var(--leaf-fg);text-decoration:none;font-weight:800;justify-content:space-between;z-index:5}
@media(max-width:860px){.bar.on{display:flex}}
body.incart .bar,body.typing .bar{display:none!important}
footer{margin-top:2.5rem;background:var(--ink);color:rgba(255,255,255,.88);border-radius:20px;padding:1.1rem 1.3rem;font-size:.85rem;display:flex;flex-wrap:wrap;gap:.5rem 1rem;justify-content:space-between;align-items:center}
.lnk{background:none;border:0;color:#ffd23f;text-decoration:underline;cursor:pointer;padding:0}
.adm{position:sticky;top:env(safe-area-inset-top,0px);z-index:6;display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;background:var(--warn);color:var(--warn-fg);margin:0 calc(-1 * max(16px,env(safe-area-inset-left,0px)));padding:.6rem max(16px,env(safe-area-inset-left,0px));border-bottom:1px solid var(--line)}
.adm .btn{color:var(--fg);background:var(--surface);padding:.35rem .9rem}
.adm .btn.main{color:var(--leaf-fg);background:var(--leaf)}
.adm .spacer{flex:1;min-width:8px}
.adm small{flex-basis:100%}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.55);display:grid;place-items:center;padding:16px;z-index:20;overflow:auto}
.dlg{background:var(--surface);color:var(--fg);border-radius:20px;padding:1.4rem;width:min(470px,100%);max-height:92vh;overflow:auto}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.btns{display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap}
.err{color:var(--tomato);margin:.6rem 0 0;font-size:.9rem}
.prev{margin-top:.5rem}.prev img{width:120px;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}
.big{font-size:1.9rem;font-weight:800;font-variant-numeric:tabular-nums}
.iban{font-weight:800;font-size:1.05rem;letter-spacing:.02em;overflow-wrap:anywhere;background:var(--soft);padding:.7rem;border-radius:10px;margin:.4rem 0}

.promo{margin-top:1rem;background:#ffd23f;color:#2a2400;border-radius:99px;padding:.5rem 1.1rem;font-weight:700;text-align:center;box-shadow:0 4px 14px rgba(255,210,63,.4)}
.search{margin-bottom:.8rem;background:var(--surface)!important;border-radius:99px!important;padding-left:1.1rem!important}
.contact{display:inline-block;background:#ffd23f;color:#2a2400;text-decoration:none;font-weight:800;border-radius:99px;padding:.4rem 1rem}
.fruits{position:absolute;right:1.5rem;bottom:-6px;width:min(46%,380px);pointer-events:none}
.fruits svg{width:100%;height:auto;display:block}
@media(max-width:620px){.fruits{opacity:.35;width:70%}}
.hero h1,.hero p,.chips{position:relative;z-index:1}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.8rem;margin-top:1.1rem}
.st{border-radius:18px;padding:1rem 1.1rem;display:flex;gap:.8rem;align-items:flex-start}
.st b{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.9);color:#14261a;font-size:1.1rem}
.st strong{display:block;font-size:1rem}.st span{font-size:.88rem;opacity:.92}
.st.a{background:#1e8a42;color:#fff}.st.b{background:#ffd23f;color:#2a2400}.st.c{background:#ff8a3d;color:#2a1500}
.cathead{grid-column:1/-1;display:flex;align-items:center;gap:.6rem;margin:.8rem 0 0;font-size:1.25rem;font-weight:800}
.cathead::before{content:"";width:12px;height:28px;border-radius:6px;background:var(--c)}
.cathead:first-child{margin-top:0}
@media(prefers-reduced-motion:no-preference){.fruits svg{animation:bob 6s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-8px)}}}
@media(prefers-reduced-motion:no-preference){.card{transition:transform .15s}.card:hover{transform:translateY(-3px)}}

body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Ccircle cx='150' cy='170' r='110' fill='rgba(232,64,42,.2)'/%3E%3Ccircle cx='115' cy='135' r='22' fill='rgba(255,255,255,.25)'/%3E%3Cpath d='M150 62l-26-30 32 12 10-36 10 36 32-12-26 30z' fill='rgba(30,138,66,.3)'/%3E%3C/svg%3E") left -80px bottom -80px/300px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cellipse cx='130' cy='130' rx='110' ry='76' transform='rotate(-25 130 130)' fill='rgba(255,196,0,.32)'/%3E%3Ccircle cx='96' cy='100' r='16' fill='rgba(255,255,255,.3)'/%3E%3Cpath d='M222 70l30-18-8 32z' fill='rgba(224,177,0,.4)'/%3E%3C/svg%3E") right -70px top 48%/250px no-repeat}
.add,.send,.btn,.contact,.tab,.step button,.line button{transition:transform .12s,box-shadow .12s,background .15s,color .15s}
.add,.contact{background:linear-gradient(180deg,#ffe066,#ffc800);color:#2a2400;box-shadow:0 3px 0 #d9a400,0 8px 14px rgba(217,164,0,.35)}
.add:hover,.contact:hover{transform:translateY(-2px);filter:none;box-shadow:0 5px 0 #d9a400,0 12px 18px rgba(217,164,0,.4)}
.add:active,.contact:active,.send:active{transform:translateY(2px);box-shadow:0 1px 0 #d9a400}
.send{background:linear-gradient(180deg,#ffe066,#ffc800);color:#2a2400;font-size:1.05rem;box-shadow:0 4px 0 #d9a400,0 12px 22px rgba(217,164,0,.4)}
.send::after{content:"  →"}
.send:hover{transform:translateY(-2px);box-shadow:0 6px 0 #d9a400,0 14px 24px rgba(217,164,0,.45)}
.btn{box-shadow:0 1px 3px rgba(15,59,34,.12)}
.btn:hover{background:var(--soft)}
.btn.main{background:linear-gradient(180deg,#2fae5a,#1e8a42);color:#fff;border-color:#1e8a42;box-shadow:0 3px 0 #146a31}
.btn.main:hover{background:linear-gradient(180deg,#38bd65,#23974a);transform:translateY(-1px)}
.tab{box-shadow:0 1px 3px rgba(15,59,34,.12)}
.tab:hover{background:var(--soft);transform:translateY(-1px)}
.tab[aria-pressed="true"]{background:linear-gradient(180deg,#2fae5a,#1e8a42);box-shadow:0 3px 0 #146a31}
.step button,.line button{border:2px solid #1e8a42;color:#1e8a42;font-weight:800;background:var(--surface)}
.step button:hover,.line button:hover{background:#1e8a42;color:#fff}
.bar{background:linear-gradient(90deg,#23974a,#0b4a23);box-shadow:0 -6px 18px rgba(0,0,0,.2)}
.heroadm:hover{background:rgba(255,255,255,.3)}
.adm .btn.main{color:#fff}

.send::after{content:none}
@media(max-width:620px){.hero h1{margin-top:2.4rem}.fruits{opacity:.22;width:60%}}
.hero{padding:clamp(1.8rem,6vw,3.6rem);box-shadow:0 18px 40px rgba(11,74,35,.28)}
.hero::after{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.14) 1.6px,transparent 1.7px);background-size:20px 20px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 70%);mask-image:linear-gradient(90deg,#000,transparent 70%)}
.hero h1{font-size:clamp(2.3rem,8vw,4.2rem);text-shadow:0 3px 14px rgba(0,0,0,.25)}
.fruits{z-index:1}
.imgwrap{overflow:hidden}
.pic{transition:transform .45s}
.card:hover .pic{transform:scale(1.08)}
.card{box-shadow:0 2px 4px rgba(15,59,34,.08),0 14px 30px rgba(15,59,34,.12)}
aside{border-top:6px solid #ffd23f;box-shadow:0 2px 4px rgba(15,59,34,.08),0 18px 40px rgba(15,59,34,.16)}
aside h2{display:inline-block;background:linear-gradient(transparent 62%,#ffd23f 62%)}
.cathead::after{content:"";flex:1;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--c),transparent);opacity:.55}
.st{box-shadow:0 8px 20px rgba(11,74,35,.18)}
.floaters{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.fl{position:absolute}.fl svg{width:100%;height:auto;display:block}
@media(prefers-reduced-motion:no-preference){
.fl{animation:flt var(--d,15s) ease-in-out var(--dl,0s) infinite alternate}
@keyframes flt{from{transform:translateY(0) rotate(-8deg)}to{transform:translateY(-34px) rotate(10deg)}}
body::before{animation:drift 22s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(2.5%,-2%) scale(1.1)}}
}
`;
const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);

let S = JSON.parse($("data").textContent);
const UNIT = {kg: "კგ", pc: "ცალი"};
const money = v => v.toFixed(2) + " ₾";
const byId = id => S.products.find(p => p.id === id);
const gen = () => String(Date.now()).slice(-6);
let cart = {}, cat = "ყველა", admin = false, dirty = false, pendingDel = null, art = null, orderNo = gen(), pickId = null;
try { cart = JSON.parse(localStorage.getItem("cart") || "{}") || {}; } catch (e) {}
try { admin = sessionStorage.getItem("adm") === "1"; } catch (e) {}
const saveCart = () => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {} };
const step = p => p.u === "kg" ? 0.5 : 1;
const fmtQ = (p, q) => q + " " + UNIT[p.u];
const total = () => Object.entries(cart).reduce((s, [id, q]) => byId(id) ? s + byId(id).p * q : s, 0);
const items = () => Object.keys(cart).filter(id => byId(id) && !byId(id).soldout);
async function sha(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }

const norm = t => String(t).trim().toLowerCase();
function b64(str) { const u = new TextEncoder().encode(str); let bin = ""; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); }
function staticHtml() {
  const body = "<title>" + esc(S.shop.name) + "</title>\n" + HEAD_STATIC + '<div id="app"></div>\n<script type="application/json" id="data">' +
    JSON.stringify(S).replace(/</g, "\\u003c") + '</script>\n<script>window.__static=' + JSON.stringify(window.__static) + '</script>\n<script src="app.js"></script>\n';
  return '<!doctype html><html lang="ka"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>' + RESET + "</style></head><body>\n" + body + "</body></html>\n";
}
async function ghPublish(status) {
  let tok = ""; try { tok = localStorage.getItem("ghtoken") || ""; } catch (e) {}
  if (!tok) { tokenForm(); return; }
  status.textContent = "ინახება…";
  const api = "https://api.github.com/repos/" + window.__static.repo + "/contents/index.html";
  const h = {Authorization: "Bearer " + tok, Accept: "application/vnd.github+json"};
  try {
    const r = await fetch(api + "?ref=main", {headers: h});
    if (!r.ok) throw r.status;
    const {sha} = await r.json();
    const p = await fetch(api, {method: "PUT", headers: h, body: JSON.stringify({message: "Update shop", content: b64(staticHtml()), sha, branch: "main"})});
    if (!p.ok) throw p.status;
    dirty = false; status.textContent = "შენახულია. საიტზე 1-2 წუთში გამოჩნდება.";
  } catch (e) {
    status.textContent = e === 401 ? "ტოკენი არასწორია ან ვადა გაუვიდა. დააჭირეთ „GitHub ტოკენი“-ს." :
      e === 403 || e === 404 ? "ტოკენს ამ საცავზე ჩაწერის უფლება არ აქვს. შეამოწმეთ „GitHub ტოკენი“." :
      e === 409 || e === 422 ? "სცადეთ თავიდან." : "ვერ შეინახა. შეამოწმეთ ინტერნეტი.";
  }
}
function tokenForm() {
  $("modal").innerHTML = `<div class="ov"><div class="dlg"><h2>GitHub ტოკენი</h2>
  <p>ტოკენი საჭიროა მხოლოდ იმისთვის, რომ ცვლილებები საიტზე შეინახოს. ის ინახება მხოლოდ ამ ბრაუზერში.</p>
  <ol style="padding-left:1.2rem;margin:.4rem 0"><li>გახსენით github.com/settings/personal-access-tokens/new</li>
  <li>„Token name“: khil-bostani. „Expiration“: აირჩიეთ ვადა (მაგ. 1 წელი).</li>
  <li>„Repository access“: „Only select repositories“ და აირჩიეთ ${esc(window.__static ? window.__static.repo.split("/")[1] : "")}.</li>
  <li>„Permissions“, „Repository permissions“, „Contents“: აირჩიეთ „Read and write“.</li>
  <li>დააჭირეთ „Generate token“, დააკოპირეთ და ჩასვით აქ.</li></ol>
  <label for="t-k">ტოკენი</label><input id="t-k" type="password" autocomplete="off">
  <p class="err" id="err"></p>
  <div class="btns"><button class="btn main" id="t-ok" type="button">შენახვა</button><button class="btn" id="t-no" type="button">გაუქმება</button></div></div></div>`;
  $("t-no").onclick = () => $("modal").innerHTML = "";
  $("t-ok").onclick = () => { const v = $("t-k").value.trim(); if (v.length < 20) { $("err").textContent = "ტოკენი არასწორია."; return; }
    try { localStorage.setItem("ghtoken", v); } catch (e) { $("err").textContent = "ბრაუზერი ტოკენის შენახვას არ იძლევა."; return; }
    $("modal").innerHTML = ""; publish(); };
}
/* ---------- publishing ---------- */
function shell() {
  const body = "<title>" + esc(S.shop.name) + "</title>\n" + HEAD_STATIC + '<div id="app"></div>\n<script type="application/json" id="data">' +
    JSON.stringify(S).replace(/</g, "\\u003c") + '</script>\n<script src="app.js"></script>\n';
  return '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>' + RESET + "</style></head><body>" + body + "</body></html>";
}
async function publish() {
  const status = $("pubmsg");
  if (window.__static) return ghPublish(status);
  if (!art) { status.textContent = "შენახვა ამ ხედში მიუწვდომელია. გახსენით გვერდი საკუთარი Claude ანგარიშით."; return; }
  status.textContent = "ქვეყნდება…";
  try { await art.publish(shell()); status.textContent = "გამოქვეყნდა"; dirty = false; }
  catch (e) {
    const c = e && e.code;
    status.textContent = c === "conflict" ? "სხვა ვერსია გამოქვეყნდა, გვერდი განახლდება." :
      c === "not_writer" || c === "not_granted" ? "გამოსაქვეყნებლად გახსენით გვერდი საკუთარი Claude ანგარიშით." :
      c === "too_large" ? "ფაილი ძალიან დიდია. შეამცირეთ ფოტოების რაოდენობა." :
      c === "rate_limited" ? "ძალიან ხშირია, სცადეთ ცოტა ხანში." : "ვერ გამოქვეყნდა. სცადეთ თავიდან.";
  }
}
const touch = () => { dirty = true; renderAdmin(); renderAll(); };

/* ---------- storefront ---------- */
function build() {
  $("app").innerHTML = `<div id="adminbar"></div><div class="wrap">
  <div class="promo" id="promo" hidden></div>
  <section class="hero"><button class="heroadm" id="admtop" type="button"></button><h1 id="h1"></h1><p id="tag"></p>
  <div class="chips"><span>შეკვეთა WhatsApp-ით</span><span>ნაღდი ფული ან გადარიცხვა</span></div><div class="fruits" aria-hidden="true"><svg viewBox="0 0 380 250"><g>
<ellipse cx="190" cy="236" rx="170" ry="10" fill="rgba(0,0,0,.18)"/>
<circle cx="110" cy="160" r="70" fill="#e8402a"/><circle cx="88" cy="136" r="16" fill="rgba(255,255,255,.28)"/>
<path d="M110 92l-14 -18 18 8 6 -20 6 20 18 -8 -14 18z" fill="#2f9e44"/>
<ellipse cx="262" cy="128" rx="62" ry="44" transform="rotate(-22 262 128)" fill="#ffd23f"/><circle cx="238" cy="112" r="10" fill="rgba(255,255,255,.4)"/>
<path d="M312 98l22 -12-6 20z" fill="#e0b100"/>
<circle cx="236" cy="200" r="42" fill="#ff8a3d"/><path d="M236 158c6-14 22-18 30-14-4 12-16 20-30 14z" fill="#2f9e44"/>
<circle cx="224" cy="190" r="9" fill="rgba(255,255,255,.3)"/>
<path d="M330 200c20-40 40-50 44-56-6 34-18 56-44 56z" fill="#7ed957"/><path d="M330 200c18-30 30-42 44-56" stroke="#2f9e44" stroke-width="3" fill="none"/>
<g fill="#8a5cd1"><circle cx="30" cy="200" r="15"/><circle cx="58" cy="206" r="15"/><circle cx="44" cy="178" r="15"/><circle cx="72" cy="182" r="15"/><circle cx="58" cy="226" r="14"/><circle cx="18" cy="224" r="13"/></g><path d="M52 150c0 12-6 20-8 28" stroke="#2f9e44" stroke-width="4" fill="none"/></g></svg></div></section>
  <div class="steps"><div class="st a"><b>1</b><div><strong>აირჩიეთ პროდუქტი</strong><span>დაამატეთ კალათაში საჭირო რაოდენობა</span></div></div>
  <div class="st b"><b>2</b><div><strong>შეავსეთ მისამართი</strong><span>და გააგზავნეთ შეკვეთა WhatsApp-ით</span></div></div>
  <div class="st c"><b>3</b><div><strong>გადაიხადეთ</strong><span>ნაღდით ჩაბარებისას ან გადარიცხვით</span></div></div></div>
  <div class="main"><section><input class="search" id="q" type="search" placeholder="პროდუქტის ძიება…" aria-label="ძიება"><div class="tabs" id="tabs"></div><div class="grid" id="grid"></div></section>
  <aside id="cart"><h2>თქვენი შეკვეთა</h2><div id="lines"></div>
    <div class="total"><span>ჯამი</span><span id="total">0.00 ₾</span></div>
    <label for="n">სახელი</label><input id="n" autocomplete="name">
    <label for="p">ტელეფონი</label><input id="p" type="tel" autocomplete="tel" placeholder="5xx xx xx xx">
    <label for="a">მისამართი</label><input id="a" autocomplete="street-address">
    <label for="c">კომენტარი (არასავალდებულო)</label><textarea id="c" rows="2"></textarea>
    <label>გადახდა</label>
    <div class="pay"><label><input type="radio" name="pay" value="cash" checked> ნაღდი ფული ჩაბარებისას</label>
    <label><input type="radio" name="pay" value="bank"> ბანკის გადარიცხვა</label></div>
    <div class="bank" id="bank" hidden></div>
    <a class="send" id="send" href="#" target="_blank" rel="noopener" aria-disabled="true">შეკვეთის გაგზავნა WhatsApp-ით</a>
    <p class="hint" id="hint"></p>
    <button class="btn copy" id="copy" type="button">შეკვეთის ტექსტის კოპირება</button>
  </aside></div>
  <footer><span id="foot"></span><a class="contact" id="wa" href="#" target="_blank" rel="noopener">მოგვწერეთ WhatsApp-ზე</a><button class="lnk" id="admopen" type="button"></button></footer></div>
  <a class="bar" id="bar" href="#cart"><span id="barN"></span><span id="barT"></span></a>
  ${floaters()}<input id="pick" type="file" accept="image/*" hidden><div id="modal"></div>`;
  ["n","p","a","c"].forEach(i => $(i).addEventListener("input", renderForm));
  document.querySelectorAll('input[name="pay"]').forEach(r => r.addEventListener("change", renderForm));
  $("send").addEventListener("click", e => {
    if ($("send").getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
    showConfirm();
  });
  $("copy").onclick = () => { const b = $("copy");
    navigator.clipboard.writeText(message()).then(() => b.textContent = "დაკოპირდა", () => b.textContent = "მონიშნეთ და დააკოპირეთ ხელით");
    setTimeout(() => b.textContent = "შეკვეთის ტექსტის კოპირება", 2500); };
  $("grid").addEventListener("click", onGrid);
  try { new IntersectionObserver(es => document.body.classList.toggle("incart", es[0].isIntersecting), {threshold: 0.12}).observe($("cart")); } catch (e) {}
  document.addEventListener("focusin", e => { if (e.target.matches("input,textarea,select")) document.body.classList.add("typing"); });
  document.addEventListener("focusout", () => document.body.classList.remove("typing"));
  $("q").addEventListener("input", renderGrid);
  $("lines").addEventListener("click", onGrid);
  $("adminbar").addEventListener("click", e => { const a = e.target.closest("[data-a]"); if (!a) return;
    ({add: () => productForm(), set: settingsForm, pub: publish, out: logout, tok: tokenForm})[a.dataset.a](); });
  $("admopen").onclick = $("admtop").onclick = () => admin ? logout() : loginForm();
  $("pick").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f || !pickId) return;
    try { const p = byId(pickId); p.img = await compress(f); touch(); } catch (x) { alert_("ფოტო ვერ ჩაიტვირთა. სცადეთ JPG ან PNG."); } };
}
function alert_(t) { const s = $("pubmsg"); if (s) s.textContent = t; }
function floaters() {
  const T = {
    l: '<svg viewBox="0 0 64 64"><path d="M8 56C8 26 26 8 58 6 56 38 38 58 8 56z" fill="rgba(30,138,66,.38)"/><path d="M8 56L40 24" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/></svg>',
    s: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="rgba(255,138,61,.42)"/><circle cx="32" cy="32" r="24" fill="rgba(255,226,140,.6)"/><path d="M32 32V10M32 32l19-11M32 32l19 11M32 32v22M32 32L13 43M32 32L13 21" stroke="rgba(255,255,255,.75)" stroke-width="2"/></svg>',
    c: '<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="22" fill="rgba(232,64,42,.38)"/><path d="M32 14l-7-7M32 14l7-7" stroke="rgba(30,138,66,.55)" stroke-width="4" stroke-linecap="round"/></svg>'};
  const L = [["l",5,16,54,14,0],["s",90,10,66,18,2],["c",12,58,38,12,1],["l",84,52,62,16,3],["s",3,84,72,20,0],["c",72,84,42,13,2],["l",46,6,44,15,4],["s",58,90,54,17,1],["c",93,78,34,11,3]];
  return '<div class="floaters" aria-hidden="true">' + L.map(([t,x,y,w,d,dl]) => `<div class="fl" style="left:${x}%;top:${y}%;width:${w}px;--d:${d}s;--dl:${dl}s">${T[t]}</div>`).join("") + "</div>";
}
function chg(id, d) { const p = byId(id); if (!p) return; let q = Math.round(((cart[id] || 0) + d * step(p)) * 2) / 2;
  if (q <= 0) delete cart[id]; else cart[id] = q; saveCart(); renderAll(); }
function onGrid(e) {
  const b = e.target.closest("[data-act]"); if (!b) return; const id = b.dataset.id, a = b.dataset.act;
  if (a === "add" || a === "inc") chg(id, 1);
  else if (a === "dec") chg(id, -1);
  else if (a === "edit") productForm(byId(id));
  else if (a === "photo") { pickId = id; $("pick").click(); }
  else if (a === "del") { if (pendingDel === id) { S.products = S.products.filter(p => p.id !== id); delete cart[id]; pendingDel = null; saveCart(); touch(); }
    else { pendingDel = id; renderGrid(); } }
}
function renderHead() { const pr = $("promo"); pr.textContent = S.shop.promo || ""; pr.hidden = !S.shop.promo; $("wa").href = "https://wa.me/" + S.shop.phone; $("h1").textContent = S.shop.name; $("tag").textContent = S.shop.tagline; $("foot").textContent = S.shop.note; document.title = S.shop.name; $("admopen").textContent = $("admtop").textContent = admin ? "ადმინისტრატორიდან გასვლა" : "ადმინისტრატორი"; }
function renderTabs() {
  const cats = ["ყველა", ...new Set(S.products.map(p => p.cat).filter(Boolean))]; if (!cats.includes(cat)) cat = "ყველა";
  $("tabs").innerHTML = cats.map(c => `<button class="tab" type="button" data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  $("tabs").querySelectorAll(".tab").forEach(b => b.onclick = () => { cat = b.dataset.c; renderTabs(); renderGrid(); });
}
const CATC = ["#1e8a42", "#ff8a3d", "#e0b100", "#8a5cd1", "#d6452b", "#1b9aaa"];
const catColor = c => CATC[[...new Set(S.products.map(x => x.cat))].indexOf(c) % CATC.length] || CATC[0];
function card(p) {
  const q = cart[p.id] || 0;
  const pic = p.img && p.img.startsWith("data:image/") ? `<img class="pic" src="${p.img}" alt="${esc(p.n)}" loading="lazy">` :
    `<div class="pic ph" style="background:linear-gradient(135deg,hsl(${Number(p.h) || 120} 50% 42%),hsl(${(Number(p.h) || 120) + 30} 55% 30%))">${esc((p.n || "?")[0])}</div>`;
  const act = p.soldout ? "" : !q ? `<button class="add" type="button" data-act="add" data-id="${p.id}">დამატება</button>` :
    `<div class="step"><button type="button" data-act="dec" data-id="${p.id}" aria-label="შემცირება">−</button><span>${fmtQ(p, q)}</span><button type="button" data-act="inc" data-id="${p.id}" aria-label="გაზრდა">+</button></div>`;
  const adm = admin ? `<div class="adm-row"><button type="button" data-act="edit" data-id="${p.id}">შეცვლა</button><button type="button" class="danger" data-act="del" data-id="${p.id}">${pendingDel === p.id ? "დაადასტურეთ" : "წაშლა"}</button></div>` : "";
  return `<div class="card${p.soldout ? " out" : ""}" style="--c:${catColor(p.cat)}"><div class="imgwrap">${pic}${p.soldout ? '<span class="badge">ამოიწურა</span>' : ""}<span class="pricepill">${p.p.toFixed(2)} ₾ <small>/ ${UNIT[p.u]}</small></span>${admin ? `<button class="photo-btn" type="button" data-act="photo" data-id="${p.id}">ფოტოს შეცვლა</button>` : ""}</div><div class="body"><div class="name">${esc(p.n)}</div>${act}${adm}</div></div>`;
}
function renderGrid() {
  const qv = ($("q").value || "").trim().toLowerCase();
  const list = S.products.filter(p => (cat === "ყველა" || p.cat === cat) && (!qv || p.n.toLowerCase().includes(qv)));
  const grouped = () => [...new Set(list.map(p => p.cat))].map(c => `<h3 class="cathead" style="--c:${catColor(c)}">${esc(c)}</h3>` + list.filter(p => p.cat === c).map(card).join("")).join("");
  $("grid").innerHTML = list.length ? (cat === "ყველა" ? grouped() : list.map(card).join("")) : `<p class="empty">${admin ? "პროდუქტი ჯერ არ არის. დააჭირეთ „+ პროდუქტი“." : "პროდუქტები მალე დაემატება."}</p>`;
}
function renderCart() {
  const ids = items();
  $("lines").innerHTML = ids.length ? ids.map(id => { const p = byId(id), q = cart[id];
    return `<div class="line"><div class="t">${esc(p.n)}<small>${money(p.p * q)}</small></div><div class="q"><button type="button" data-act="dec" data-id="${id}" aria-label="შემცირება">−</button><span>${fmtQ(p, q)}</span><button type="button" data-act="inc" data-id="${id}" aria-label="გაზრდა">+</button></div></div>`; }).join("")
    : '<p class="empty">კალათა ცარიელია.</p>';
  $("total").textContent = money(total());
  $("bar").classList.toggle("on", ids.length > 0);
  $("barN").textContent = "კალათა · " + ids.length + " პროდუქტი"; $("barT").textContent = money(total());
}
const payMode = () => document.querySelector('input[name="pay"]:checked').value;
function message() {
  const lines = items().map(id => { const p = byId(id), q = cart[id]; return `• ${p.n} — ${fmtQ(p, q)} — ${money(p.p * q)}`; });
  return ["ახალი შეკვეთა #" + orderNo, "", ...lines, "", "ჯამი: " + money(total()),
    "გადახდა: " + (payMode() === "cash" ? "ნაღდი ფული ჩაბარებისას" : "ბანკის გადარიცხვა"), "",
    "სახელი: " + $("n").value.trim(), "ტელეფონი: " + $("p").value.trim(), "მისამართი: " + $("a").value.trim(),
    ...($("c").value.trim() ? ["კომენტარი: " + $("c").value.trim()] : [])].join("\n");
}
function renderForm() {
  const ok = items().length && $("n").value.trim() && $("p").value.trim() && $("a").value.trim();
  const s = $("send"); s.setAttribute("aria-disabled", ok ? "false" : "true");
  s.href = ok ? "https://wa.me/" + S.shop.phone + "?text=" + encodeURIComponent(message()) : "#";
  $("hint").textContent = ok ? "გაიხსნება WhatsApp მზა შეტყობინებით. შეკვეთა გაიგზავნება, როცა იქ დააჭერთ „გაგზავნას“."
    : "აირჩიეთ პროდუქტი და შეავსეთ სახელი, ტელეფონი და მისამართი.";
  const b = $("bank"); b.hidden = payMode() !== "bank"; b.textContent = `${S.shop.bank}\nმიმღები: ${S.shop.holder}\nIBAN: ${S.shop.iban}`;
}
function renderAll() { renderHead(); renderTabs(); renderGrid(); renderCart(); renderForm(); }

function showConfirm() {
  const bank = payMode() === "bank", t = money(total());
  const mail = S.shop.email ? `<a class="btn" href="mailto:${esc(S.shop.email)}?subject=${encodeURIComponent("შეკვეთა #" + orderNo)}&body=${encodeURIComponent(message())}">ემაილითაც გაგზავნა</a>` : "";
  $("modal").innerHTML = `<div class="ov"><div class="dlg"><h2>შეკვეთა #${orderNo} მზადაა</h2>
  <p>WhatsApp გაიხსნა. შეკვეთა მოგვივა მხოლოდ მაშინ, როცა იქ დააჭერთ <b>გაგზავნას</b>.</p>
  ${bank ? `<p>გადასახდელი თანხა</p><div class="big">${t}</div><p>გადარიცხეთ ანგარიშზე:</p><div class="iban">${esc(S.shop.iban)}</div>
  <p class="hint">${esc(S.shop.bank)} · ${esc(S.shop.holder)}<br>დანიშნულება: შეკვეთა #${orderNo}</p>
  <button class="btn" id="cib" type="button">ანგარიშის ნომრის კოპირება</button>` : `<p>გადახდა ჩაბარებისას: <b>${t}</b></p>`}
  <div class="btns"><button class="btn main" id="done" type="button">დახურვა და კალათის გასუფთავება</button><button class="btn" id="back" type="button">უკან</button>${mail}</div></div></div>`;
  const c = $("cib"); if (c) c.onclick = () => navigator.clipboard.writeText(S.shop.iban).then(() => c.textContent = "დაკოპირდა", () => c.textContent = "მონიშნეთ ნომერი და დააკოპირეთ");
  $("back").onclick = () => $("modal").innerHTML = "";
  $("done").onclick = () => { cart = {}; saveCart(); orderNo = gen(); $("modal").innerHTML = ""; renderAll(); };
}

/* ---------- admin ---------- */
function loginForm() {
  $("modal").innerHTML = `<div class="ov"><div class="dlg"><h2>ადმინისტრატორი</h2>
  <label for="l-p">პაროლი</label><input id="l-p" type="password" autocomplete="current-password">
  <p class="err" id="err"></p>
  <div class="btns"><button class="btn main" id="l-ok" type="button">შესვლა</button><button class="btn" id="l-no" type="button">გაუქმება</button></div></div></div>`;
  $("l-no").onclick = () => $("modal").innerHTML = "";
  const go = async () => { const h = await sha(S.shop.salt + norm($("l-p").value));
    if (h === S.shop.pwHash) { admin = true; try { sessionStorage.setItem("adm", "1"); } catch (e) {} $("modal").innerHTML = ""; renderAdmin(); renderAll(); }
    else { $("err").textContent = "პაროლი არასწორია."; $("l-p").value = ""; } };
  $("l-ok").onclick = go; $("l-p").addEventListener("keydown", e => { if (e.key === "Enter") go(); }); $("l-p").focus();
}
function logout() { admin = false; try { sessionStorage.removeItem("adm"); } catch (e) {} renderAdmin(); renderAll(); }
function renderAdmin() {
  const bar = $("adminbar"); if (!admin) { bar.innerHTML = ""; return; }
  bar.innerHTML = `<div class="adm"><strong>ადმინისტრატორი</strong><button class="btn" data-a="add" type="button">+ პროდუქტი</button><button class="btn" data-a="set" type="button">პარამეტრები</button><button class="btn" data-a="out" type="button">გასვლა</button>${window.__static ? '<button class="btn" data-a="tok" type="button">GitHub ტოკენი</button>' : ""}<span class="spacer"></span><span id="pubmsg">${dirty ? "გამოუქვეყნებელი ცვლილებებია" : ""}</span><button class="btn main" data-a="pub" type="button">გამოქვეყნება</button><small>ცვლილებები მხოლოდ თქვენთვის ჩანს, სანამ „გამოქვეყნებას“ არ დააჭერთ.</small></div>`;
}
function compress(file) {
  return new Promise((res, rej) => { const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, 640 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", 0.72)); };
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error("img")); }; img.src = u; });
}
function productForm(p) {
  const isNew = !p; p = p || {n: "", cat: cat === "ყველა" ? "" : cat, p: "", u: "kg", img: "", soldout: false};
  let img = p.img || "";
  const cats = [...new Set(S.products.map(x => x.cat).filter(Boolean))];
  $("modal").innerHTML = `<div class="ov"><div class="dlg"><h2>${isNew ? "ახალი პროდუქტი" : "პროდუქტის შეცვლა"}</h2>
  <label for="f-n">დასახელება</label><input id="f-n" value="${esc(p.n)}">
  <label for="f-c">კატეგორია (მაგ. ხილი, ბოსტნეული)</label><input id="f-c" list="cats" value="${esc(p.cat)}"><datalist id="cats">${cats.map(c => `<option value="${esc(c)}">`).join("")}</datalist>
  <div class="row2"><div><label for="f-p">ფასი (₾)</label><input id="f-p" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(p.p)}"></div>
  <div><label for="f-u">ერთეული</label><select id="f-u"><option value="kg"${p.u === "kg" ? " selected" : ""}>კგ</option><option value="pc"${p.u === "pc" ? " selected" : ""}>ცალი</option></select></div></div>
  <label for="f-i">ფოტო</label><input id="f-i" type="file" accept="image/*"><div class="prev" id="prev"></div>
  <label class="chk"><input id="f-s" type="checkbox"${p.soldout ? " checked" : ""}> ამოიწურა (ვერ შეუკვეთავენ)</label>
  <p class="err" id="err"></p>
  <div class="btns"><button class="btn main" id="f-ok" type="button">შენახვა</button><button class="btn" id="f-no" type="button">გაუქმება</button></div></div></div>`;
  const prev = () => { $("prev").innerHTML = img ? `<img src="${img}" alt=""><button class="btn" id="rm" type="button" style="margin-top:.4rem">ფოტოს მოხსნა</button>` : "";
    const r = $("rm"); if (r) r.onclick = () => { img = ""; prev(); }; };
  prev();
  $("f-i").onchange = async e => { const f = e.target.files[0]; if (!f) return;
    try { img = await compress(f); prev(); $("err").textContent = ""; } catch (x) { $("err").textContent = "ფოტო ვერ ჩაიტვირთა. სცადეთ JPG ან PNG."; } };
  $("f-no").onclick = () => $("modal").innerHTML = "";
  $("f-ok").onclick = () => {
    const n = $("f-n").value.trim(), price = parseFloat($("f-p").value);
    if (!n) { $("err").textContent = "ჩაწერეთ დასახელება."; return; }
    if (!(price > 0)) { $("err").textContent = "ჩაწერეთ ფასი."; return; }
    const np = {id: p.id || "p" + Date.now().toString(36), n, cat: $("f-c").value.trim() || "სხვა", p: Math.round(price * 100) / 100, u: $("f-u").value, img, h: p.h || Math.floor(Math.random() * 360), soldout: $("f-s").checked};
    if (isNew) S.products.push(np); else S.products[S.products.findIndex(x => x.id === p.id)] = np;
    $("modal").innerHTML = ""; touch();
  };
}
function settingsForm() {
  const s = S.shop;
  $("modal").innerHTML = `<div class="ov"><div class="dlg"><h2>პარამეტრები</h2>
  <label for="s-n">მაღაზიის სახელი</label><input id="s-n" value="${esc(s.name)}">
  <label for="s-t">მოკლე აღწერა</label><input id="s-t" value="${esc(s.tagline)}">
  <label for="s-a">განცხადება ზემოთ (მაგ. აქცია; ცარიელი = არ ჩანს)</label><input id="s-a" value="${esc(s.promo)}">
  <label for="s-p">WhatsApp ნომერი (მაგ. 599123456)</label><input id="s-p" type="tel" value="${esc(s.phone)}">
  <label for="s-e">ემაილი (არასავალდებულო)</label><input id="s-e" type="email" value="${esc(s.email)}">
  <label for="s-b">ბანკი</label><input id="s-b" value="${esc(s.bank)}">
  <label for="s-h">ანგარიშის მფლობელი</label><input id="s-h" value="${esc(s.holder)}">
  <label for="s-i">IBAN (ანგარიშის ნომერი)</label><input id="s-i" value="${esc(s.iban)}">
  <label for="s-o">შენიშვნა გვერდის ბოლოს</label><input id="s-o" value="${esc(s.note)}">
  <label for="s-w">ახალი ადმინისტრატორის პაროლი (თუ გინდათ შეცვლა, მინიმუმ 8 სიმბოლო)</label><input id="s-w" type="text" autocomplete="off">
  <p class="err" id="err"></p>
  <div class="btns"><button class="btn main" id="s-ok" type="button">შენახვა</button><button class="btn" id="s-no" type="button">გაუქმება</button></div></div></div>`;
  $("s-no").onclick = () => $("modal").innerHTML = "";
  $("s-ok").onclick = async () => {
    let ph = $("s-p").value.replace(/\D/g, ""); if (ph.length === 9) ph = "995" + ph;
    if (ph.length < 11) { $("err").textContent = "ნომერი არასწორია. ჩაწერეთ მაგალითად 599123456."; return; }
    if (!$("s-n").value.trim()) { $("err").textContent = "ჩაწერეთ მაღაზიის სახელი."; return; }
    const w = $("s-w").value; if (w && w.length < 8) { $("err").textContent = "პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს."; return; }
    let salt = s.salt, pwHash = s.pwHash;
    if (w) { salt = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => x.toString(16).padStart(2, "0")).join(""); pwHash = await sha(salt + norm(w)); }
    S.shop = {name: $("s-n").value.trim(), tagline: $("s-t").value.trim(), promo: $("s-a").value.trim(), phone: ph, email: $("s-e").value.trim(), bank: $("s-b").value.trim(), holder: $("s-h").value.trim(), iban: $("s-i").value.replace(/\s/g, "").toUpperCase(), note: $("s-o").value.trim(), salt, pwHash};
    $("modal").innerHTML = ""; touch();
  };
}

build(); renderAdmin(); renderAll();
try { art = await window.claude?.use?.("artifact"); } catch (e) {}
})();
