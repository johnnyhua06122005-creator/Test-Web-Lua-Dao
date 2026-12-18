// ================= Trạng thái =================
const Q = {p1:'hỗ trợ Tết 400.000 OTP',p2:'vay nhanh phí bảo hiểm khoản vay',p3:'thuê bao khóa sau 2 giờ xác thực',p4:'tin nhắn phạt nguội giảm 50%',p5:'giấy báo học bổng phí xác nhận',p6:'việc làm online nạp tiền Telegram',p7:'livestream cào thẻ trúng thưởng',p8:'để lại tài sản USDT vyx.cc',p9:'OPPO Find X9 giảm 40% Mỹ Linh',p10:'nhận tiền hộ biên lai',p11:'40.000 tỷ lừa đảo trực tuyến',p12:'mã QR dán đè',p13:'2 phải 4 không',p14:'mạo danh trường đại học quỹ lớp',p15:'livestream cào thẻ trúng thưởng',p16:'giả danh nhà mạng thuê bao khóa',p17:'phạt nguội tin nhắn',p18:'Đại học Y Hà Nội học bổng giả mạo',p19:'Facebook ảo Mỹ Linh OPPO',p20:'USDT để lại tài sản',p21:'lừa đảo trực tuyến tỷ đồng 5 năm'};
const KEY='fabe_v2';
const MAXHP=5,PTS=10;
function freshState(){return {decided:{},userPosts:[],approved:[],likes:{},comments:{},sdec:{},reports:[],hidden:[],hp:{admin:MAXHP,student:MAXHP},pts:{admin:0,student:0}}}
let S=freshState();
try{const s=JSON.parse(localStorage.getItem('fabe_v2'));if(s)S=Object.assign(freshState(),s)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let ME=null; // {role:'admin'|'student', name, ini, col}
const USERS={admin:{role:'admin',name:'Quản trị viên',ini:'QT',col:'#0866ff'},student:{role:'student',name:'Học sinh',ini:'HS',col:'#f5533d'}};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');

// ================= Icon =================
const IC={
 fabe:'<svg viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="11" fill="#0866ff"/><text x="24" y="35" text-anchor="middle" font-family="Segoe UI Variable, Segoe UI, Arial" font-weight="800" font-size="30" fill="#fff">F</text></svg>',
 browser:'<svg viewBox="0 0 48 48"><defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36c2f5"/><stop offset="1" stop-color="#0b6bd6"/></linearGradient></defs><circle cx="24" cy="24" r="21" fill="url(#bg1)"/><ellipse cx="24" cy="24" rx="9" ry="21" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M3 24h42M7 13h34M7 35h34" stroke="#fff" stroke-width="2.4" fill="none"/></svg>',
 guide:'<svg viewBox="0 0 48 48"><rect x="8" y="4" width="32" height="40" rx="4" fill="#ffb900"/><rect x="13" y="12" width="22" height="3" rx="1.5" fill="#fff"/><rect x="13" y="19" width="22" height="3" rx="1.5" fill="#fff"/><rect x="13" y="26" width="15" height="3" rx="1.5" fill="#fff"/></svg>',
 start:'<svg viewBox="0 0 24 24"><rect x="2" y="2" width="9.5" height="9.5" rx="1" fill="#0078d4"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1" fill="#1a86d9"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1" fill="#1a86d9"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1" fill="#3a9be3"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"/></svg>',
 group:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="8" r="3.5"/><circle cx="16.5" cy="9" r="3"/><path d="M1.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6zM13.5 20c.3-2.3-.4-4-1.6-5.2 1.3-.6 2.8-.8 4.6-.8 3.2 0 6 2 6 6z"/></svg>',
 like:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 10v11H3V10zM7 10l4-8c1.7 0 3 1.3 3 3v4h6c1.1 0 2 1 1.8 2.1l-1.5 8A2 2 0 0 1 18.3 21H7"/></svg>',
 cmt:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.1A8.5 8.5 0 1 1 21 12z"/></svg>',
 share:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4l7 7-7 7v-4c-6 0-9 2-11 6 1-6 4-11 11-12z"/></svg>'
};
const av=(ini,col,size=40)=>`<div class="av" style="width:${size}px;height:${size}px;background:${col};font-size:${size*.36}px">${esc(ini)}</div>`;

// ================= Đồng hồ =================
function clock(){const d=new Date();const t=d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});const dd=d.toLocaleDateString('vi-VN');
 $('#lt').textContent=t;$('#ld').textContent=d.toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'});
 $('#tray').innerHTML=t+'<br>'+dd;}
setInterval(clock,10000);

// ================= Đăng nhập =================
function login(role){ME=USERS[role];setTimeout(hud);FV=role==='student'?'feed':'group';GT='disc';$('#login').classList.add('hidden');$('#desk').classList.remove('hidden');$('#sname').textContent=ME.name;$('#sav').innerHTML=av(ME.ini,ME.col,32);
 closeAll();}
function logout(){closeAll();$('#start').classList.add('hidden');$('#desk').classList.add('hidden');$('#login').classList.remove('hidden');}

// ================= Cửa sổ =================
let Z=10;const WINS={};
const APPS={fabe:{title:'Fabe',icon:IC.fabe,w:.62,h:.9,x:.075,y:.02,render:renderFabe},browser:{title:'Trình duyệt',icon:IC.browser,w:.56,h:.88,x:.42,y:.05,render:renderBrowser},guide:{title:'Hướng dẫn',icon:IC.guide,w:.42,h:.7,x:.3,y:.1,render:renderGuide}};
function openApp(id){
 if(WINS[id]){const w=WINS[id];w.classList.remove('hidden');focusWin(id);return w}
 const a=APPS[id],W=innerWidth,H=innerHeight-(parseInt(getComputedStyle(document.body).getPropertyValue('--tbh'))||48);
 const w=document.createElement('div');w.className='win';w.dataset.app=id;
 Object.assign(w.style,{left:Math.round(W*a.x)+'px',top:Math.round(H*a.y)+'px',width:Math.round(Math.max(Math.min(W*a.w,W*.96),Math.min(560,W*.96)))+'px',height:Math.round(Math.min(H*a.h,H*.98))+'px'});
 w.innerHTML=`<div class="wt"><div class="ttl">${a.icon}<span>${a.title}</span></div><div class="wc"><button title="Thu nhỏ" data-a="min">&#x2014;</button><button title="Phóng to" data-a="max">&#x25A2;</button><button class="x" title="Đóng" data-a="close">&#x2715;</button></div></div><div class="wbody"></div><div class="rs"></div>`;
 $('#wins').appendChild(w);WINS[id]=w;
 w.addEventListener('pointerdown',()=>focusWin(id));
 w.querySelector('[data-a=min]').onclick=e=>{e.stopPropagation();w.classList.add('hidden');tbUpdate()};
 w.querySelector('[data-a=max]').onclick=()=>w.classList.toggle('max');
 w.querySelector('[data-a=close]').onclick=e=>{e.stopPropagation();w.remove();delete WINS[id];tbUpdate()};
 const t=w.querySelector('.wt');t.ondblclick=()=>w.classList.toggle('max');
 drag(t,w,false);drag(w.querySelector('.rs'),w,true);
 a.render(w.querySelector('.wbody'));focusWin(id);return w;
}
function drag(h,w,resize){h.addEventListener('pointerdown',e=>{if(e.target.closest('.wc'))return;if(MOBILE||(!resize&&w.classList.contains('max')))return;e.preventDefault();
 const sx=e.clientX,sy=e.clientY,r=w.getBoundingClientRect();document.querySelectorAll('iframe').forEach(f=>f.style.pointerEvents='none');
 const mv=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;if(resize){w.style.width=Math.min(innerWidth-r.left,Math.max(420,r.width+dx))+'px';w.style.height=Math.min(innerHeight-r.top,Math.max(300,r.height+dy))+'px'}else{w.style.left=Math.min(innerWidth-80,Math.max(-r.width+120,r.left+dx))+'px';w.style.top=Math.min(innerHeight-90,Math.max(0,r.top+dy))+'px'}};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);document.querySelectorAll('iframe').forEach(f=>f.style.pointerEvents='')};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);});}
function focusWin(id){for(const k in WINS)WINS[k].classList.toggle('inactive',k!==id);WINS[id].style.zIndex=++Z;tbUpdate(id)}
function closeAll(){for(const k in WINS){WINS[k].remove();delete WINS[k]}tbUpdate()}
function tbUpdate(active){document.querySelectorAll('.tbi[data-app]').forEach(b=>{const w=WINS[b.dataset.app];b.classList.toggle('open',!!w);b.classList.toggle('active',!!w&&b.dataset.app===active&&!w.classList.contains('hidden'))})}
function tbClick(id){const w=WINS[id];if(!w)return openApp(id);if(w.classList.contains('hidden')||w.classList.contains('inactive')){w.classList.remove('hidden');focusWin(id)}else{w.classList.add('hidden');tbUpdate()}}

// ================= FABE =================
let FV='group',GT='disc',FB=null,FQ='';
function allPending(){const base=PENDING.filter(p=>!S.decided[p.id]);const up=S.userPosts.filter(p=>!S.decided[p.id]);return [...up,...base]}
function groupPosts(){const ap=S.approved.map(id=>PENDING.find(p=>p.id===id)||S.userPosts.find(p=>p.id===id)).filter(Boolean);return [...ap.slice().reverse(),...GROUP_POSTS].filter(p=>!S.hidden.includes(p.id))}
function studentFeed(){const g=groupPosts();const out=[];const pp=PENDING.filter(p=>!S.hidden.includes(p.id));let gi=0;pp.forEach((p,i)=>{out.push(Object.assign({},p,{feed:true}));if(i%3===2&&g[gi])out.push(g[gi++])});return out.concat(g.slice(gi))}
function renderFabe(el){FB=el;el.innerHTML=`<div class="fb">
 <div class="fbtop"><div class="fblogo"><div class="lg">F</div><div class="fbsearch"><span class="fsgo" title="Tìm">🔍</span><input id="fsq" placeholder="Tìm kiếm trên Fabe"></div></div>
  <div class="fbnav"><button data-v="feed" title="Trang chủ">${IC.home}</button><button data-v="group" title="Nhóm">${IC.group}<span class="nb hidden" id="nbc"></span></button></div>
  <div class="fbright"><div class="hud" id="hud"></div><button class="circ bell" id="fbell" title="Thông báo"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2.5a1.6 1.6 0 0 1 1.6 1.6v.6A6.5 6.5 0 0 1 18.5 11v4.2l1.8 2.4c.4.6 0 1.4-.7 1.4H4.4c-.7 0-1.1-.8-.7-1.4l1.8-2.4V11a6.5 6.5 0 0 1 4.9-6.3v-.6A1.6 1.6 0 0 1 12 2.5z"/><path d="M9.5 20.2h5a2.5 2.5 0 0 1-5 0z"/></svg><span class="bnum hidden" id="bnum"></span></button><div class="bdrop hidden" id="bdrop"></div>${av(ME.ini,ME.col,40)}</div></div>
 <div class="fbmain"><div class="fbleft" id="fleft"></div><div class="fbcenter" id="fcen"></div></div></div>`;
 el.querySelectorAll('.fbnav button').forEach(b=>b.onclick=()=>{FQ='';FV=b.dataset.v;GT='disc';drawFabe()});
 const fq=el.querySelector('#fsq'),fgo=()=>{FQ=fq.value.trim();drawFabe()};fq.onkeydown=e=>{if(e.key==='Enter')fgo();if(e.key==='Escape'){fq.value='';FQ='';drawFabe()}};el.querySelector('.fsgo').onclick=fgo;
 drawFabe();}
function drawFabe(){if(!FB)return;const n=allPending().length,nr=S.reports.filter(r=>r.status==='new').length;hud();
 FB.querySelectorAll('.fbnav button').forEach(b=>b.classList.toggle('on',b.dataset.v===FV));
 const nb=FB.querySelector('#nbc');nb.textContent=n;nb.classList.toggle('hidden',ME.role!=='admin'||!n);bellDraw();
 const L=FB.querySelector('#fleft');
 L.innerHTML=`<button class="li">${av(ME.ini,ME.col,36)}<span>${ME.name}</span></button>
  <button class="li ${FV==='feed'?'on':''}" data-v="feed"><span class="ii" style="background:#e7f0ff;color:#0866ff">${IC.home.replace('<svg','<svg width="20" height="20"')}</span>Bảng feed</button>
  <div class="sep"></div><div class="lh">Nhóm của bạn</div>
  <button class="li ${FV==='group'&&GT!=='pend'&&GT!=='res'?'on':''}" data-v="group" data-t="disc"><span class="ii" style="background:linear-gradient(135deg,#0866ff,#9ec5ff);color:#fff;border-radius:8px">🛡️</span><span>Sinh viên An toàn mạng<br><small style="color:#65676b;font-weight:400;font-size:12px">${ME.role==='admin'?'Bạn là quản trị viên':'Thành viên'}</small></span></button>
  ${ME.role==='admin'?`<div class="sep"></div><div class="lh">Công cụ quản trị</div>
  <button class="li ${GT==='pend'?'on':''}" data-v="group" data-t="pend"><span class="ii" style="background:#e4e6eb">📝</span>Bài viết chờ duyệt${n?`<span class="cnt">${n}</span>`:''}</button>
  <button class="li ${GT==='res'?'on':''}" data-v="group" data-t="res"><span class="ii" style="background:#e4e6eb">📊</span>Kết quả duyệt bài</button>
  <button class="li ${GT==='rep'?'on':''}" data-v="group" data-t="rep"><span class="ii" style="background:#e4e6eb">🚩</span>Báo cáo từ thành viên${nr?`<span class="cnt">${nr}</span>`:''}</button>`:`<div class="sep"></div><div class="lh">Của bạn</div><button class="li ${GT==='sres'?'on':''}" data-v="feed" data-t="sres"><span class="ii" style="background:#e4e6eb">📊</span>Kết quả đánh giá của bạn</button>`}`;
 L.innerHTML=L.innerHTML.replace('Bảng feed','Bảng feed'.replace('feed','tin'));
 L.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{FQ='';FV=b.dataset.v;GT=b.dataset.t||'disc';drawFabe()});
 const C=FB.querySelector('#fcen');C.scrollTop=0;
 const mt=`<div class="mtabs"><button data-mv="feed" data-mt="disc" class="${FV==='feed'?'on':''}">Bảng tin</button><button data-mv="group" data-mt="disc" class="${FV==='group'&&GT==='disc'?'on':''}">Nhóm</button>${ME.role==='admin'?`<button data-mv="group" data-mt="pend" class="${GT==='pend'&&FV==='group'?'on':''}">Chờ duyệt${n?' ('+n+')':''}</button><button data-mv="group" data-mt="res" class="${GT==='res'&&FV==='group'?'on':''}">Kết quả</button><button data-mv="group" data-mt="rep" class="${GT==='rep'?'on':''}">Báo cáo${nr?' ('+nr+')':''}</button>`:`<button data-mv="feed" data-mt="sres" class="${GT==='sres'?'on':''}">Kết quả</button>`}<button data-mv="guide">Hướng dẫn</button></div>`;
 if(FQ){C.innerHTML=mt+`<div class="col">${fsearchHTML(FQ)}</div>`;
  C.querySelector('[data-fqx]').onclick=()=>{FQ='';FB.querySelector('#fsq').value='';drawFabe()};C.querySelector('[data-fqw]').onclick=()=>{openApp('browser');brGo('search:'+FQ)};
  const pg=C.querySelector('[data-fqp]');if(pg)pg.onclick=()=>{FQ='';FB.querySelector('#fsq').value='';FV='group';GT='pend';drawFabe()};
  C.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{FQ='';FB.querySelector('#fsq').value='';FV=b.dataset.mv;GT=b.dataset.mt;drawFabe()});bindPosts(C);return}
 if(FV==='feed'){C.innerHTML=mt+`<div class="col">${GT==='sres'?sresHTML():(ME.role==='student'?'<div class="task"><h4>Nhiệm vụ</h4><p>Bảng tin có cả tin thật lẫn tin lừa đảo. Đọc từng bài, kiểm tra trên báo nếu chưa chắc, rồi chọn <i>Đáng tin</i> hoặc <i>Báo cáo</i>.</p><small>Đúng +'+PTS+' điểm · Sai mất 1 ❤</small></div>':'')+composer()+(ME.role==='student'?studentFeed():groupPosts()).map(postHTML).join('')}</div>`}
 else{C.innerHTML=mt+groupHead(n)+`<div class="col">${GT==='pend'?pendingHTML():GT==='res'?resultsHTML():GT==='rep'?reportsHTML():composer()+groupPosts().map(postHTML).join('')}</div>`;
  C.querySelectorAll('.gtabs button').forEach(b=>b.onclick=()=>{GT=b.dataset.t;drawFabe()});}
 C.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{if(b.dataset.mv==='guide')return openApp('guide');FQ='';FV=b.dataset.mv;GT=b.dataset.mt;drawFabe()});
 bindPosts(C);}
function bellItems(){const it=[];if(ME.role==='admin'){const nr=S.reports.filter(r=>r.status==='new').length;if(nr)it.push([nr,`Có <b>${nr}</b> báo cáo mới từ thành viên`,()=>{FQ='';FV='group';GT='rep';drawFabe()}])}
 const nc=typeof CHATS!=='undefined'?CHATS.filter(c=>!CBEST[c.id]).length:0;if(nc)it.push([nc,`Có <b>${nc}</b> tin nhắn từ người lạ chưa đọc`,()=>openApp('chat')]);return it}
function bellDraw(){const bn=FB.querySelector('#bnum');if(!bn)return;const it=bellItems(),tot=it.reduce((a,x)=>a+x[0],0);bn.textContent=tot>9?'9+':tot;bn.classList.toggle('hidden',!tot);
 const dd=FB.querySelector('#bdrop');dd.innerHTML=`<h4>Thông báo</h4>${it.length?it.map((x,i)=>`<button data-bi="${i}">${x[1]}</button>`).join(''):'<p>Chưa có thông báo mới.</p>'}`;
 dd.querySelectorAll('[data-bi]').forEach(b=>b.onclick=()=>{dd.classList.add('hidden');it[+b.dataset.bi][2]()});
 FB.querySelector('#fbell').onclick=e=>{e.stopPropagation();dd.classList.toggle('hidden')}}
document.addEventListener('click',e=>{if(FB&&!e.target.closest('#bdrop,#fbell')){const d=FB.querySelector('#bdrop');if(d)d.classList.add('hidden')}});
function groupHead(n){const tabs=[['disc','Thảo luận']];if(ME.role==='admin'){const nr=S.reports.filter(r=>r.status==='new').length;tabs.push(['pend','Chờ duyệt'+(n?` (${n})`:'')],['res','Kết quả'],['rep','Báo cáo'+(nr?` (${nr})`:'')])}
 return `<div class="ghd"><div class="cover"></div><div class="in"><h1>Sinh viên An toàn mạng</h1><div class="meta">🔒 Nhóm Riêng tư · <b>1,3K</b> thành viên</div>
 <div class="gtabs">${tabs.map(t=>`<button data-t="${t[0]}" class="${GT===t[0]?'on':''}">${t[1]}</button>`).join('')}</div></div></div>`}
function fsearchHTML(q){const ws=strip(q).split(/\s+/).filter(Boolean),hit=p=>{const h=strip((p.author||'')+' '+(p.text||''));return ws.every(w=>h.includes(w))};
 const seen={},pool=(ME.role==='student'?studentFeed():groupPosts()).filter(p=>!seen[p.id]&&(seen[p.id]=1)),res=pool.filter(hit),pend=ME.role==='admin'?allPending().filter(hit).length:0;
 return `<div class="card fsr"><h3>Kết quả cho “${esc(q)}”</h3><p>${res.length?`Tìm thấy <b>${res.length}</b> bài viết.`:'Không có bài viết nào khớp.'}${pend?` Có <b>${pend}</b> bài đang chờ duyệt khớp từ khóa.`:''}</p>
 <div class="fsb">${pend?'<button class="btn pri" data-fqp>Xem bài chờ duyệt</button>':''}<button class="btn chk" data-fqw>Tra trên báo</button><button class="btn sec" data-fqx>Xóa tìm kiếm</button></div></div>`+res.map(postHTML).join('')}
function composer(){return `<div class="card comp"><div class="row">${av(ME.ini,ME.col,40)}<div class="fake" data-act="compose">${esc(ME.name)} ơi, bạn đang nghĩ gì thế?</div></div></div>`}
function imgHTML(i){return i?`<div class="pimg" style="background:${i.bg}">${esc(i.t)}</div>`:''}
function postHTML(p){const liked=S.likes[p.id];const lk=(p.likes||Math.floor(3+((p.id.charCodeAt(1)*7)%40)))+(liked?1:0);const cs=(p.comments||[]).concat(S.comments[p.id]||[]);
 return `<div class="card post" data-id="${p.id}"><div class="ph">${av(p.ini,p.col,40)}<div><b>${esc(p.author)}</b>${p.admin?' <span style="color:#65676b;font-size:13px">· Quản trị viên</span>':''}<small>${esc(p.time.includes(':')&&p.time.length<=5?'Hôm nay lúc '+p.time:p.time)} · ${p.feed?'🌐':'🔒'}</small></div>${ME.role==='student'&&p.author!==ME.name?`<button class="more" data-act="more" title="Tùy chọn">⋯</button>`:''}</div>
 <div class="tx">${esc(p.text)}</div>${imgHTML(p.img)}${ME.role==='student'&&p.feed&&!S.sdec[p.id]?`<div class="pact"><button class="btn ok2" data-act="strust">Tin đáng tin</button><button class="btn bad2" data-act="srep">Báo cáo lừa đảo</button><button class="btn chk" data-act="check">Kiểm tra trên báo</button></div>`:''}${sfbk(p)}
 <div class="stats"><span class="lk"><span class="lkic"><svg width="10" height="10" viewBox="0 0 24 24" fill="#fff"><path d="M2 21h4V9H2zm20-11c0-1.1-.9-2-2-2h-6.3l1-4.6V3c0-.4-.2-.8-.4-1.1L13 1 6.6 7.4C6.2 7.8 6 8.3 6 8.8V19c0 1.1.9 2 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7c.1-.2.2-.5.2-.8z"/></svg></span>${lk}</span><span>${cs.length} bình luận</span></div>
 <div class="acts"><button data-act="like" class="${liked?'liked':''}">${IC.like} Thích</button><button data-act="cmt">${IC.cmt} Bình luận</button><button data-act="share">${IC.share} Chia sẻ</button></div>
 <div class="cmts">${cs.map(c=>`<div class="cm">${av(c.a.split(' ').map(x=>x[0]).slice(-2).join(''),'#8a8d91',32)}<div class="bub"><b>${esc(c.a)}</b>${esc(c.t)}</div></div>`).join('')}
 <div class="cin">${av(ME.ini,ME.col,32)}<input placeholder="Viết bình luận..." data-cin="${p.id}"></div></div></div>`}
function pendingHTML(){const list=allPending();
 let h=`<div class="task"><h4>Nhiệm vụ</h4><p>Đọc từng bài đang chờ. So ngày đăng và nội dung với báo, rồi <i>Phê duyệt</i> bài thật hoặc <i>Từ chối</i> bài lừa đảo.</p><small>Đúng +${PTS} điểm · Sai mất 1 ❤</small></div>
 <div class="phead"><h2>Bài viết chờ duyệt · ${list.length}</h2></div>`;
 if(!list.length)h+=`<div class="card empty">🎉 Bạn đã duyệt hết bài hôm nay.<br><br><button class="btn pri" data-act="gores">Xem kết quả</button></div>`;
 for(const p of list){h+=`<div class="card post" data-id="${p.id}"><div class="ph">${av(p.ini,p.col,40)}<div><b>${esc(p.author)}</b><small>Gửi ${p.time.length<=5?'hôm nay lúc '+p.time:p.time} · Đang chờ duyệt</small></div></div><div class="tx">${esc(p.text)}</div>${imgHTML(p.img)}
  <div class="pact"><button class="btn pri" data-act="ok">Phê duyệt</button><button class="btn sec" data-act="no">Từ chối</button>${p.verdict!==undefined?`<button class="btn chk" data-act="check">🔎 Kiểm tra trên báo</button>`:''}</div></div>`}
 return h}
function resultsHTML(){const ids=Object.keys(S.decided).filter(id=>PENDING.find(p=>p.id===id));let ok=0;
 const rows=ids.map(id=>{const p=PENDING.find(x=>x.id===id),d=S.decided[id],right=(d==='ok')===(p.verdict==='real');if(right)ok++;const s=SOURCES[p.src];
  return `<div class="rl"><span class="tag ${right?'g':'r'}">${right?'Đúng':'Sai'}</span><div style="flex:1"><b>${esc(p.author)}</b> — bạn đã <b>${d==='ok'?'phê duyệt':'từ chối'}</b>. Bài này ${p.verdict==='scam'?'<span class="tag r">Lừa đảo</span>':'<span class="tag g">Thông tin đúng</span>'}<br><small style="color:#65676b">Nguồn: ${esc(s.outlet)}, ${esc(s.date)} · <a href="${s.url}" target="_blank" rel="noopener" style="color:#0866ff">mở bài gốc</a></small></div></div>`}).join('');
 return `<div class="score"><div><b>${ids.length}/${PENDING.length}</b>Bài đã duyệt</div><div><b style="color:#1e7e34">${ok}</b>Quyết định đúng</div><div><b style="color:#c62828">${ids.length-ok}</b>Quyết định sai</div></div>
 <div class="card">${rows||'<div class="empty">Chưa duyệt bài nào.</div>'}</div><button class="btn sec" data-act="reset">↺ Làm lại từ đầu</button>`}
function bindPosts(C){
 C.querySelectorAll('[data-act]').forEach(b=>b.onclick=e=>{const card=b.closest('.post'),id=card&&card.dataset.id,a=b.dataset.act;
  if(a==='compose')return compose();
  if(a==='gores'){GT='res';return drawFabe()}
  if(a==='reset'){resetRole();GT='pend';return drawFabe()}
  if(a==='more'||a==='srep')return reportPost(id);
  if(a==='strust'){const p=PENDING.find(x=>x.id===id);S.sdec[id]='trust';LASTMOC=id;score(p.verdict==='real');save();drawFabe();const c=FB.querySelector(`.post[data-id="${id}"]`);if(c)c.scrollIntoView({block:'center'});setTimeout(checkOver,600);return}
  if(a==='rm'||a==='skip'){const r=S.reports.find(x=>x.id===b.dataset.r);r.status=a==='rm'?'removed':'dismissed';if(a==='rm'&&r.post&&!S.hidden.includes(r.post))S.hidden.push(r.post);save();toast(a==='rm'?'Đã gỡ bài viết khỏi nhóm.':'Đã đánh dấu là đã xử lý.');return drawFabe()}
  if(a==='like'){S.likes[id]=!S.likes[id];save();return drawFabe()}
  if(a==='cmt'){card.querySelector('.cin input').focus();return}
  if(a==='share'){return toast('Đã sao chép liên kết bài viết (giả lập).')}
  if(a==='check'){const had=!!WINS.browser;openApp('browser');if(had)newTab('search:'+(Q[id]||''));else brGo('search:'+(Q[id]||''));return}
  if(a==='ok'||a==='no')return decide(card,id,a);});
 C.querySelectorAll('[data-cin]').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'&&i.value.trim()){(S.comments[i.dataset.cin]=S.comments[i.dataset.cin]||[]).push({a:ME.name,t:i.value.trim()});save();drawFabe()}});}
let LASTMOC=null;
function mocHTML(id,right){const go=LASTMOC===id;if(go)setTimeout(()=>{if(LASTMOC===id)LASTMOC=null},50);return `<div class="moc ${right?'ok':'bad'}${go?' go':''}"><div><span>${right?'THÀNH CÔNG':'THẤT BẠI'}</span></div></div>`}
function fbkHTML(p,right,lead,extra){const s=SOURCES[p.src];
 return mocHTML(p.id,right)+`<div class="fbk ${right?'ok':'bad'}"><div class="fh"><span class="pill">${right?'Đúng':'Chưa đúng'}</span><span class="pts">${right?'+'+PTS+' điểm':'−1 ❤'}</span></div>
 <b class="lead">${lead}</b><p>${esc(SHORT[p.id]||p.why)}</p><div class="src">Nguồn: ${esc(s.outlet.split(' (')[0])}, ${esc(s.date.split(' ')[0])} · <a href="${s.url}" target="_blank" rel="noopener">Xem bài gốc</a></div>${extra||''}</div>`}
function decide(card,id,a){S.decided[id]=a;LASTMOC=id;if(a==='ok')S.approved.push(id);save();
 const p=PENDING.find(x=>x.id===id);
 if(!p){toast(a==='ok'?'Đã phê duyệt bài viết.':'Đã từ chối bài viết.');return drawFabe()}
 const right=(a==='ok')===(p.verdict==='real'),s=SOURCES[p.src];score(right);
 card.classList.add('stamped');card.querySelector('.pact').outerHTML=fbkHTML(p,right,p.verdict==='scam'?'Bài lừa đảo, nên từ chối':'Thông tin thật, nên duyệt','<button class="btn sec" data-next>Bài tiếp theo</button>');
 card.querySelector('[data-next]').onclick=()=>{drawFabe();checkOver()};
 const n=allPending().length;const nb=FB.querySelector('#nbc');nb.textContent=n;nb.classList.toggle('hidden',!n);}
function compose(){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox"><div class="mh">Tạo bài viết<button>✕</button></div>
 <div style="display:flex;gap:8px;align-items:center;padding:12px 16px 0">${av(ME.ini,ME.col,40)}<div><b>${esc(ME.name)}</b><br><small style="color:#65676b">Đăng trong: Sinh viên An toàn mạng</small></div></div>
 <textarea placeholder="${esc(ME.name)} ơi, bạn đang nghĩ gì thế?"></textarea><div class="mf"><button class="btn pri">Đăng</button></div></div>`;
 FB.querySelector('.fb').appendChild(m);const ta=m.querySelector('textarea');ta.focus();
 m.querySelector('.mh button').onclick=()=>m.remove();
 m.querySelector('.mf button').onclick=()=>{const t=ta.value.trim();if(!t)return;const now=new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
  const p={id:'u'+Date.now(),author:ME.name,ini:ME.ini,col:ME.col,time:now,text:t,img:null,admin:ME.role==='admin'};
  S.userPosts.push(p);if(ME.role==='admin'){S.decided[p.id]='ok';S.approved.push(p.id)}save();m.remove();
  toast(ME.role==='admin'?'Đã đăng bài viết.':'Bài viết của bạn đang chờ quản trị viên phê duyệt.');drawFabe()};}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;(FB||document.body).querySelector('.fb')?.appendChild(d);setTimeout(()=>d.remove(),3000)}

// ================= MÁU & ĐIỂM =================
function hud(){if(!ME)return;const hp=S.hp[ME.role],pts=S.pts[ME.role],pc=hp/MAXHP*100,col=hp>=3?'#2ecc71':hp==2?'#f39c12':'#e74c3c';
 const bar=`<div class="hpw" title="Máu: ${hp}/${MAXHP}"><span class="hpi">❤</span><div class="hpbar"><div style="width:${pc}%;background:${col}"></div></div><span class="hpn">${hp}/${MAXHP}</span></div><b class="ptn" title="Điểm"><small>Điểm</small> ${pts}</b>`;
 document.querySelectorAll('#hud,#tbhud').forEach(h=>h.innerHTML=bar)}
function score(right){if(right)S.pts[ME.role]+=PTS;else S.hp[ME.role]=Math.max(0,S.hp[ME.role]-1);save();hud();
 document.querySelectorAll('#hud,#tbhud').forEach(h=>{h.classList.remove('pop','hit');void h.offsetWidth;h.classList.add(right?'pop':'hit')})}
function checkOver(){if(S.hp[ME.role]>0)return false;const lost=S.pts[ME.role];S.pts[ME.role]=0;S.hp[ME.role]=MAXHP;save();hud();const m=document.createElement('div');m.className='modal';
 m.innerHTML=`<div class="mbox" style="text-align:center;padding:28px 20px"><div style="font-size:54px">💔</div><h2 style="margin:8px 0">Hết máu rồi!</h2><p style="color:#65676b">Bạn đã quyết định sai ${MAXHP} lần nên mất toàn bộ <b>${lost} điểm</b> đã tích lũy.</p><p style="color:#65676b;margin-top:6px">Máu đã được hồi đầy, bạn tiếp tục làm các bài còn lại nhé. Nhớ tra cứu trên báo uy tín trước khi quyết định!</p><button class="btn pri" style="margin-top:16px">Tiếp tục</button></div>`;
 FB.querySelector('.fb').appendChild(m);m.querySelector('button').onclick=()=>{m.remove();drawFabe()};return true}
function resetRole(){const r=ME.role;S.hp[r]=MAXHP;S.pts[r]=0;if(r==='admin'){S.decided={};S.approved=[];S.hidden=[]}else{S.sdec={}}save()}
function sfbk(p){if(ME.role!=='student'||!p.feed||!S.sdec[p.id])return '';const d=S.sdec[p.id],right=(d==='rep')===(p.verdict==='scam');
 return fbkHTML(p,right,p.verdict==='scam'?'Đây là bài lừa đảo':'Đây là thông tin thật')}
function reportPost(id){if(S.sdec[id])return toast('Bạn đã báo cáo bài viết này rồi.');const p=PENDING.find(x=>x.id===id)||groupPosts().find(x=>x.id===id);
 const reasons=['Lừa đảo, chiếm đoạt tiền','Giả mạo cơ quan, trường học, người quen','Link lạ, đòi mã OTP hoặc thông tin cá nhân','Tin giả','Khác'];
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox"><div class="mh">Báo cáo bài viết<button>✕</button></div><div style="padding:12px 16px">
 <p style="font-weight:600;margin-bottom:8px">Vì sao bạn báo cáo bài viết của ${esc(p.author)}?</p>${reasons.map((r,i)=>`<label class="rad"><input type="radio" name="rr" value="${i}" ${i?'':'checked'}> ${r}</label>`).join('')}
 <textarea placeholder="Ghi chú thêm (không bắt buộc)" style="font-size:15px;min-height:70px;border:1px solid #ced0d4;border-radius:8px;margin-top:8px;padding:8px 10px"></textarea></div>
 <div class="mf"><button class="btn pri">Gửi báo cáo</button></div></div>`;
 FB.querySelector('.fb').appendChild(m);m.querySelector('.mh button').onclick=()=>m.remove();
 m.querySelector('.mf button').onclick=()=>{const why=reasons[+m.querySelector('input[name=rr]:checked').value];
  S.reports.push({id:'r'+Date.now(),kind:'post',post:id,author:p.author,excerpt:p.text.slice(0,140),reason:why,note:m.querySelector('textarea').value.trim(),by:ME.name,time:new Date().toLocaleString('vi-VN'),status:'new'});
  m.remove();if(p.verdict){S.sdec[id]='rep';LASTMOC=id;score(p.verdict==='scam')}else{toast('Đã gửi báo cáo cho quản trị viên.')}save();drawFabe();
  const c=FB.querySelector(`.post[data-id="${id}"]`);if(c)c.scrollIntoView({block:'center'});setTimeout(checkOver,600)}}
function sresHTML(){const ids=Object.keys(S.sdec).filter(id=>PENDING.find(p=>p.id===id));const isR=id=>{const p=PENDING.find(x=>x.id===id);return (S.sdec[id]==='rep')===(p.verdict==='scam')};const ok=ids.filter(isR).length;
 return `<div class="score"><div><b>${ids.length}/${PENDING.length}</b>Bài đã đánh giá</div><div><b style="color:#1e7e34">${ok}</b>Đánh giá đúng</div><div><b style="color:#c62828">${ids.length-ok}</b>Đánh giá sai</div><div><b>${S.pts.student}</b>Điểm</div></div>
 <div class="card">${ids.map(id=>{const p=PENDING.find(x=>x.id===id),r=isR(id);return `<div class="rl"><span class="tag ${r?'g':'r'}">${r?'Đúng':'Sai'}</span><div style="flex:1"><b>${esc(p.author)}</b> — bạn chọn <b>${S.sdec[id]==='rep'?'Báo cáo lừa đảo':'Tin đáng tin'}</b>. Thực tế: ${p.verdict==='scam'?'<span class="tag r">Lừa đảo / tin giả</span>':'<span class="tag g">Thông tin đúng</span>'}<br><small style="color:#65676b">${esc(p.text.slice(0,90))}…</small></div></div>`}).join('')||'<div class="empty">Bạn chưa đánh giá bài nào.</div>'}</div><button class="btn sec" data-act="reset">↺ Làm lại từ đầu</button>`}
function reportsHTML(){const L=S.reports.slice().reverse();
 return `<div class="task"><h4>Báo cáo từ học sinh</h4><p>Xem từng báo cáo, rồi gỡ bài hoặc bỏ qua.</p></div>
 ${L.length?L.map(r=>`<div class="card" style="padding:12px 16px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="tag ${r.status==='new'?'y':r.status==='removed'?'r':'g'}">${r.status==='new'?'Chưa xử lý':r.status==='removed'?'Đã gỡ bài':'Đã xử lý'}</span><b>${esc(r.by)}</b><small style="color:#65676b">${esc(r.time)} · ${r.kind==='post'?'Báo cáo bài viết':r.kind==='chat'?'Báo cáo từ Tin nhắn':'Báo cáo từ Trình duyệt'}</small></div>
  <div style="margin:8px 0;font-size:14px;line-height:1.45">${r.kind==='post'?`Bài của <b>${esc(r.author)}</b>: “${esc(r.excerpt)}…”`:`<b>${esc(r.type)}</b> — Đối tượng: <b>${esc(r.target)}</b>`}<br>Lý do: ${esc(r.reason||'')}${r.note?`<br>Ghi chú: ${esc(r.note)}`:''}</div>
  ${r.status==='new'?`<div style="display:flex;gap:8px">${r.kind==='post'?`<button class="btn pri" data-act="rm" data-r="${r.id}">Gỡ bài viết</button>`:''}<button class="btn sec" data-act="skip" data-r="${r.id}">${r.kind==='post'?'Bỏ qua':'Đánh dấu đã xử lý'}</button></div>`:''}</div>`).join(''):'<div class="card empty">Chưa có báo cáo nào.</div>'}`}

// ================= TRÌNH DUYỆT =================
const SITES=[['VnExpress','https://vnexpress.net','#9f224e','VE'],['Tuổi Trẻ','https://tuoitre.vn','#ed1c24','TT'],['Thanh Niên','https://thanhnien.vn','#0a4a8f','TN'],['Dân trí','https://dantri.com.vn','#1b7a3c','DT'],['Tiền Phong','https://tienphong.vn','#0b5394','TP'],['Nhân Dân','https://nhandan.vn','#b71c1c','ND'],['Báo cáo lừa đảo','fabe://bao-cao','#c62828','!'],['Google','https://www.google.com','#4285f4','G']];
let BR=null,HIST=[],HI=-1,TABS=[],CUR=0;
function saveTab(){if(TABS[CUR]){TABS[CUR].hist=HIST;TABS[CUR].hi=HI}}
function newTab(loc){saveTab();TABS.push({hist:[],hi:-1,title:'Thẻ mới'});CUR=TABS.length-1;HIST=[];HI=-1;brGo(loc||'home')}
function switchTab(i){saveTab();CUR=i;HIST=TABS[i].hist;HI=TABS[i].hi;show(HIST[HI]||'home')}
function closeTab(i){saveTab();TABS.splice(i,1);if(!TABS.length){CUR=0;return newTab()}if(i<CUR||CUR>=TABS.length)CUR--;HIST=TABS[CUR].hist;HI=TABS[CUR].hi;show(HIST[HI]||'home')}
function drawTabs(){const B=BR.querySelector('#btabs');const fi=IC.browser.replace('<svg','<svg width="14" height="14"');
 B.innerHTML=TABS.map((t,i)=>`<div class="brtab ${i===CUR?'on':''}" data-i="${i}">${fi}<span>${esc(t.title)}</span><button class="tx" data-x="${i}" title="Đóng thẻ">✕</button></div>`).join('')+'<button class="tplus" title="Thẻ mới">+</button>';
 B.querySelectorAll('.brtab').forEach(d=>d.onclick=e=>{if(e.target.closest('[data-x]'))return;switchTab(+d.dataset.i)});
 B.querySelectorAll('[data-x]').forEach(b=>b.onclick=e=>{e.stopPropagation();closeTab(+b.dataset.x)});
 B.querySelector('.tplus').onclick=()=>newTab();}
function renderBrowser(el){BR=el;el.innerHTML=`<div class="br"><div class="brtabs" id="btabs"></div>
 <div class="brbar"><button id="bb" title="Quay lại"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button id="bf" title="Tiến tới"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><button id="brl" title="Tải lại"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.5H15"/></svg></button><button id="bh" title="Trang chủ"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg></button>
 <div class="addr"><span id="block"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg></span><input id="burl" placeholder="Tìm kiếm hoặc nhập địa chỉ web"></div></div>
 <div class="bms">${SITES.map(s=>`<a href="${s[1].startsWith('fabe:')?'#':s[1]}" ${s[1].startsWith('fabe:')?`data-in="${s[1]}"`:'target="_blank" rel="noopener"'} title="${s[1].startsWith('fabe:')?'Trang báo cáo trong web':'Mở '+s[0]+' (trang thật, tab mới)'}"><span class="fav" style="background:${s[2]}">${s[3]}</span>${s[0]}</a>`).join('')}</div>
 <div class="brpage" id="bpage"></div></div>`;
 el.querySelector('#bb').onclick=()=>{if(HI>0){HI--;show(HIST[HI])}};
 el.querySelector('#bf').onclick=()=>{if(HI<HIST.length-1){HI++;show(HIST[HI])}};
 el.querySelector('#brl').onclick=()=>show(HIST[HI]);
 el.querySelector('#bh').onclick=()=>brGo('home');
  const u=el.querySelector('#burl');u.onkeydown=e=>{if(e.key==='Enter'){const v=u.value.trim();if(!v)return;
  if(/^https?:\/\//i.test(v)||/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(v))brGo(/^https?:/i.test(v)?v:'https://'+v);else brGo('search:'+v)}};
 el.addEventListener('click',e=>{const t=e.target.closest('[data-in]');if(t){e.preventDefault();brGo(t.dataset.in)}});
 TABS=[];CUR=0;HIST=[];HI=-1;newTab();}
function brGo(loc){if(!BR)return;HIST=HIST.slice(0,HI+1);HIST.push(loc);HI=HIST.length-1;show(loc)}
function show(loc){const P=BR.querySelector('#bpage'),U=BR.querySelector('#burl'),T={set textContent(v){TABS[CUR].title=v;drawTabs()}},L=BR.querySelector('#block');
 BR.querySelector('#bb').disabled=HI<=0;BR.querySelector('#bf').disabled=HI>=HIST.length-1;P.scrollTop=0;
 if(loc==='home'||loc.startsWith('search:')){const q=loc==='home'?'':loc.slice(7);U.value=q;L.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>';T.textContent=q?q+' - Tìm kiếm':'Thẻ mới';
  P.innerHTML=`<div class="home"><h1>Tra cứu tin tức</h1><div class="sub">Tìm bài báo trên các trang tin uy tín của Việt Nam</div>
  <div class="hs">🔍<input id="hq" value="${esc(q)}" placeholder="Nhập từ khóa trong bài viết, ví dụ: hỗ trợ Tết OTP"><button id="hgo">Tìm kiếm</button></div>
  ${q?searchHTML(q):`<div class="sites">${SITES.map(s=>`<a class="site" href="${s[1].startsWith('fabe:')?'#':s[1]}" ${s[1].startsWith('fabe:')?`data-in="${s[1]}"`:'target="_blank" rel="noopener"'}><span class="fav" style="background:${s[2]}">${s[3]}</span>${s[0]}</a>`).join('')}</div><p style="text-align:center;color:#5f6368;font-size:12px;margin-top:10px">Bấm vào tên báo để mở trang thật ở tab mới.</p>`}</div>`;
  const hq=P.querySelector('#hq'),go=()=>{if(hq.value.trim())brGo('search:'+hq.value.trim())};P.querySelector('#hgo').onclick=go;hq.onkeydown=e=>{if(e.key==='Enter')go()};
  P.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>brGo(b.dataset.u));
  P.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>brGo(SOURCES[b.dataset.art].url));return}
 if(loc==='fabe://bao-cao'){U.value='fabe://bao-cao';L.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 7.7-8 9-4.6-1.3-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';T.textContent='Báo cáo lừa đảo';P.innerHTML=reportPageHTML();bindReportPage(P);return}
 U.value=loc;L.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
 const key=Object.keys(SOURCES).find(k=>SOURCES[k].url===loc);
 if(key){const s=SOURCES[key];T.textContent=s.title;P.innerHTML=articleHTML(s);return}
 const ln=document.createElement('a');ln.href=loc;ln.target='_blank';ln.rel='noopener';document.body.appendChild(ln);ln.click();ln.remove();HIST.pop();HI=HIST.length-1;show(HIST[HI]||'home');}
function searchHTML(q){const words=strip(q).split(/\s+/).filter(w=>w.length>1);
 const res=Object.entries(SOURCES).map(([k,s])=>{const hay=strip(s.title+' '+s.kw+' '+s.sum.join(' '));let sc=0;words.forEach(w=>{if(hay.includes(w))sc++});return [k,s,sc]}).filter(r=>r[2]>=Math.max(1,Math.ceil(words.length*.5))).sort((a,b)=>b[2]-a[2]);
 const g=encodeURIComponent(q);
 return `<div class="res"><small style="color:#70757a">Khoảng ${res.length} kết quả trên các báo uy tín</small>
 ${res.map(([k,s])=>`<div class="ri"><small>${esc(s.outlet)} › ${esc(s.url.replace(/^https?:\/\//,'').slice(0,60))}…</small><a data-art="${k}">${esc(s.title)}</a><p><b>${esc(s.date.split(' ')[0])}</b> — ${esc(s.sum[0].slice(0,170))}…</p></div>`).join('')}
 ${res.length?'':'<p style="padding:16px 0;color:#4d5156">Không tìm thấy bài báo nào khớp. Thử từ khóa khác, hoặc tìm trực tiếp trên web thật bên dưới.</p>'}
 <div style="margin-top:18px;font-size:13px;color:#5f6368">Tìm trên web thật (mở tab mới):</div>
 <div class="ext"><a href="https://www.google.com/search?q=${g}" target="_blank" rel="noopener">Google ↗</a><a href="https://www.google.com/search?q=${g}+site%3Avnexpress.net" target="_blank" rel="noopener">Trên VnExpress ↗</a><a href="https://www.google.com/search?q=${g}+site%3Atuoitre.vn" target="_blank" rel="noopener">Trên Tuổi Trẻ ↗</a><a href="https://www.google.com/search?q=${g}+site%3Athanhnien.vn" target="_blank" rel="noopener">Trên Thanh Niên ↗</a></div></div>`}
function articleHTML(s){const name=s.outlet.split(' (')[0];return `<div style="border-bottom:1px solid #e5e5e5"><div class="art" style="padding-bottom:0"><div class="mast" style="color:${s.color};border:0;padding-bottom:6px">${esc(name)}</div>
 <div style="display:flex;gap:18px;font-size:13px;color:#222;padding:8px 0;border-top:1px solid #eee;overflow:hidden;white-space:nowrap">${['Thời sự','Thế giới','Kinh doanh','Pháp luật','Giáo dục','Sức khỏe','Số hóa'].map(c=>`<span style="${c==='Pháp luật'?'color:'+s.color+';font-weight:600':''}">${c}</span>`).join('')}</div></div></div>
 <div class="art" style="padding-top:18px"><div style="font-size:13px;color:#757575;margin-bottom:10px">${esc(name)} › Pháp luật${s.outlet.includes('(')?' · <i>'+esc(s.outlet.slice(s.outlet.indexOf('(')))+'</i>':''}</div>
 <h2>${esc(s.title)}</h2><div class="dt">🕒 Đăng ngày ${esc(s.date)} (GMT+7)</div>
 <ul>${s.sum.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <div class="note">📌 Đây là phần <b>trích ý chính</b> của bài báo. Hãy bấm nút dưới để mở <b>trang gốc trên ${esc(s.outlet.split(' (')[0])}</b> và tự kiểm tra ngày đăng, nội dung đầy đủ.</div>
 <a class="big" href="${s.url}" target="_blank" rel="noopener">Mở bài báo gốc ↗</a>
 <div style="margin-top:14px;font-size:12px;color:#757575;word-break:break-all">${esc(s.url)}</div></div>`}
function frameView(P,url,title){P.innerHTML=`<div style="display:flex;flex-direction:column;height:100%"><div class="framebar">ℹ️ Nếu khung bên dưới trắng hoặc báo lỗi, nghĩa là trang này không cho hiển thị bên trong web khác.<a href="${url}" target="_blank" rel="noopener">Mở trang thật ↗</a></div><iframe src="${url}" title="${esc(title)}" referrerpolicy="no-referrer"></iframe></div>`}

function reportPageHTML(){return `<div class="rp"><div class="rphead"><div class="rplogo">!</div><div><b>Cổng báo cáo lừa đảo</b><small>Trang mô phỏng dành cho lớp học · báo cáo được gửi tới quản trị viên nhóm</small></div></div>
 <div class="rpbody"><h2>Gửi báo cáo lừa đảo</h2><p class="rpsub">Bạn gặp đường link lạ, số điện thoại, tài khoản mạng xã hội hay tin nhắn có dấu hiệu lừa đảo? Hãy báo cáo để mọi người cùng cảnh giác.</p>
 <form id="rpf"><label>Loại báo cáo</label><select name="type"><option>Đường link / trang web giả mạo</option><option>Số điện thoại lừa đảo</option><option>Tài khoản mạng xã hội giả mạo</option><option>Tin nhắn SMS / Zalo lừa đảo</option><option>Khác</option></select>
 <label>Đường link, số điện thoại hoặc tên tài khoản <span style="color:#c62828">*</span></label><input name="target" required placeholder="Ví dụ: dichvucong-phatnguoi.top">
 <label>Thủ đoạn</label><select name="reason"><option>Đòi mã OTP, mật khẩu</option><option>Đòi chuyển tiền, đóng phí trước</option><option>Giả danh công an, nhà mạng, ngân hàng</option><option>Giả danh nhà trường, giảng viên</option><option>Việc nhẹ lương cao, đầu tư</option><option>Trúng thưởng, quà tặng</option><option>Khác</option></select>
 <label>Mô tả thêm</label><textarea name="note" rows="4" placeholder="Bạn nhận được ở đâu, nội dung thế nào…"></textarea>
 <button class="btn pri" type="submit" style="margin-top:14px">Gửi báo cáo</button></form><div id="rpok"></div>
 <div class="rptip"><b>Ngoài đời thật</b>, khi gặp lừa đảo hãy: báo người thân; gọi Công an <b>113</b>; báo tin nhắn rác tới <b>156</b> hoặc <b>5656</b>.</div></div></div>`}
function bindReportPage(P){P.querySelector('#rpf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const t=String(f.get('target')||'').trim();if(!t)return;
 const code='BC-'+String(Date.now()).slice(-6);S.reports.push({id:'r'+Date.now(),kind:'web',type:f.get('type'),target:t,reason:f.get('reason'),note:String(f.get('note')||'').trim(),by:ME.name,time:new Date().toLocaleString('vi-VN'),status:'new',code});save();
 e.target.classList.add('hidden');P.querySelector('#rpok').innerHTML=`<div class="fbk ok" style="margin:16px 0 0"><h4>✅ Đã gửi báo cáo (mã ${code})</h4>Cảm ơn bạn! Quản trị viên sẽ xem xét báo cáo này.<div style="margin-top:10px"><button class="btn sec" id="rpnew">Gửi báo cáo khác</button></div></div>`;
 P.querySelector('#rpnew').onclick=()=>show('fabe://bao-cao');if(FB)drawFabe()}}

// ================= HƯỚNG DẪN =================
function renderGuide(el){el.innerHTML=`<div class="guide">
<h2>Hướng dẫn</h2>
<h3>Quản trị viên</h3><p>Vào Fabe, mở <i>Bài viết chờ duyệt</i>. Bài nào thật thì duyệt, bài lừa đảo thì từ chối. Chưa chắc thì bấm <i>Kiểm tra trên báo</i>.</p>
<h3>Học sinh</h3><p>Lướt Bảng tin, chọn <i>Đáng tin</i> hoặc <i>Báo cáo</i> cho từng bài. Vào <i>Tin nhắn</i> để luyện trả lời người lạ.</p>
<h3>Điểm và máu</h3><p>Điểm hiện ở góc trái thanh dưới cùng.</p><ul><li>Đánh giá đúng 1 bài: +10 điểm</li><li>Tin nhắn: trả lời an toàn được 5 đến 15 điểm. Chơi lại chỉ được cộng thêm khi lần sau làm tốt hơn.</li><li>Đánh giá sai: mất 1 ❤. Hết 5 ❤ thì điểm về 0, máu đầy lại và chơi lại.</li></ul>
<h3>Dấu hiệu lừa đảo</h3><ul><li>Đòi mã OTP, mật khẩu</li><li>Bắt đóng phí trước để nhận thưởng, học bổng, khoản vay</li><li>Hối thúc: "chỉ còn 2 giờ", "hôm nay là hết"</li><li>Link lạ, không phải đuôi .gov.vn hay .edu.vn</li><li>Việc nhẹ mà lương cao</li></ul>
<h3>Khi gặp lừa đảo</h3><p>Dừng trả lời, chụp màn hình, chặn và báo cáo, kể với người lớn. Gọi 113 nếu bị đe dọa. Báo tin nhắn rác tới 156 hoặc 5656.</p>
<p><a href="#" onclick="event.preventDefault();openApp('browser');newTab('fabe://bao-cao')">Mở trang Báo cáo lừa đảo</a></p></div>`}

// ================= Responsive =================
let MOBILE=false;
function fit(){const m=innerWidth<820||(matchMedia('(pointer:coarse)').matches&&innerWidth<1024);
 if(m!==MOBILE){MOBILE=m;document.body.classList.toggle('m',m);if(FB)drawFabe()}
 if(!MOBILE)for(const k in WINS){const w=WINS[k],r=w.getBoundingClientRect(),H=innerHeight-48;
  if(r.width>innerWidth)w.style.width=innerWidth*.96+'px';if(r.height>H)w.style.height=H*.98+'px';
  const r2=w.getBoundingClientRect();if(r2.right>innerWidth)w.style.left=Math.max(0,innerWidth-r2.width)+'px';if(r2.bottom>H)w.style.top=Math.max(0,H-r2.height)+'px'}}
addEventListener('resize',fit);fit();
function iconOpen(id,e){if(MOBILE||e.type==='dblclick')openApp(id)}
// ================= Khởi động =================
document.addEventListener('click',e=>{const st=$('#start');if(!st.classList.contains('hidden')&&!e.target.closest('#start')&&!e.target.closest('#bstart'))st.classList.add('hidden')});
clock();
