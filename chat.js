// ================= TIN NHẮN: CHAT VỚI NGƯỜI LẠ =================
const CKEY='fabe_chat_v1';
let CB=null,CF='all',CS=null,CTOK=0;
let CBEST={};try{CBEST=JSON.parse(localStorage.getItem(CKEY))||{}}catch(e){}
const csave=()=>{try{localStorage.setItem(CKEY,JSON.stringify(CBEST))}catch(e){}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const LV={g:{c:'safe',n:'An toàn',e:'🟢',d:5},y:{c:'warn',n:'Cần cân nhắc',e:'🟡',d:-15},r:{c:'bad',n:'Nguy hiểm',e:'🔴',d:-40}};
const MODE={text:'💬 Tin nhắn',call:'📞 Cuộc gọi đến',video:'📹 Cuộc gọi video'};

IC.chat='<svg viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="11" fill="#ff4d5e"/><rect x="8" y="13" width="32" height="23" rx="3" fill="#fff"/><path d="M9 15l15 11 15-11" fill="none" stroke="#ff4d5e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="27" r="6" fill="#ffd84d" stroke="#1b1340" stroke-width="1.6"/><path d="M21.3 27l1.9 1.9 3.6-3.8" fill="none" stroke="#1b1340" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
APPS.chat={title:'Tin nhắn',icon:IC.chat,w:.6,h:.9,x:.2,y:.03,render:renderChat};

function renderChat(el){CB=el;CS=null;CTOK++;drawChatList()}
function cbp(b){return b.pts!=null?b.pts:(b.stars||0)*5}
function cstat(){const ids=CHATS.map(c=>c.id),done=ids.filter(i=>CBEST[i]);return {done:done.length,pts:done.reduce((a,i)=>a+cbp(CBEST[i]),0)}}
function drawChatList(){if(!CB)return;CS=null;CTOK++;const st=cstat();
 const cats=Object.entries(CHAT_CATS).filter(([k])=>CHATS.some(c=>c.cat===k));
 const list=CHATS.filter(c=>CF==='all'||c.cat===CF);
 CB.innerHTML=`<div class="ch"><div class="chhome">
  <div class="chhero"><div><h2>Bạn sẽ trả lời thế nào?</h2><p>Người lạ nhắn tin, gọi điện cho bạn. Mỗi câu trả lời dẫn tới một kết cục khác. Thanh khiên cho biết bạn đang an toàn hay gặp nguy.</p></div>
   <div class="chstat"><div><b>${st.done}/${CHATS.length}</b>đã chơi</div><div><b>${st.pts}</b>điểm</div></div></div>
  <div class="chacts"><button class="btn pri" id="chrand">Chơi ngẫu nhiên</button>${st.done?'<button class="btn sec" id="chreset">↺ Chơi lại từ đầu</button>':''}</div>
  <div class="chcats"><button data-c="all" class="${CF==='all'?'on':''}">Tất cả <em>${CHATS.length}</em></button>${cats.map(([k,v])=>`<button data-c="${k}" class="${CF===k?'on':''}">${v.n} <em>${CHATS.filter(c=>c.cat===k).length}</em></button>`).join('')}</div>
  <div class="chgrid">${list.map(c=>{const b=CBEST[c.id];return `<button class="chcard" data-id="${c.id}" style="--cc:${c.col}"><span class="chico">${c.ico}</span>${b?`<span class="chbadge ${b.end}">${cbp(b)} điểm</span>`:'<span class="chbadge new">Mới</span>'}<b>${esc(c.title)}</b><small>${CHAT_CATS[c.cat].n} · ${MODE[c.mode].slice(MODE[c.mode].indexOf(' ')+1)}</small></button>`}).join('')}</div>
  <div class="chtip">Gặp người lạ làm bạn lo: dừng trả lời, chụp màn hình, chặn và báo cáo, rồi kể với người thân hoặc thầy cô. Bị đe dọa hay mất tiền thì gọi 113.</div>
 </div></div>`;
 CB.querySelectorAll('.chcats button').forEach(b=>b.onclick=()=>{CF=b.dataset.c;drawChatList()});
 CB.querySelectorAll('.chcard').forEach(b=>b.onclick=()=>chatStart(b.dataset.id));
 CB.querySelector('#chrand').onclick=()=>{const left=CHATS.filter(c=>!CBEST[c.id]);const pool=left.length?left:CHATS;chatStart(pool[Math.floor(Math.random()*pool.length)].id)};
 const rs=CB.querySelector('#chreset');if(rs)rs.onclick=()=>{if(!rs.dataset.ok){rs.dataset.ok=1;rs.textContent='Bấm lần nữa để xóa hết kết quả';return}CBEST={};csave();drawChatList()};
}

function chatStart(id){const c=CHATS.find(x=>x.id===id);if(!c||!CB)return;const tok=++CTOK;
 CS={c,shield:100,picks:[],tok,busy:false};
 const now=new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
 CB.innerHTML=`<div class="ch"><div class="chroom">
  <div class="chhead" style="--cc:${c.col}"><button class="chback" title="Danh sách">‹</button><div class="chav"><svg class="anon" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#c9c3e6"/><circle cx="24" cy="19" r="8.5" fill="#6a6490"/><path d="M8.5 40.5c2.6-7.6 8.6-11.5 15.5-11.5s12.9 3.9 15.5 11.5A23.9 23.9 0 0 1 24 48a23.9 23.9 0 0 1-15.5-7.5z" fill="#6a6490"/><text x="24" y="23.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#c9c3e6">?</text></svg><i></i></div><div class="chwho"><b>${esc(c.name)}</b><small id="chsub">${c.mode==='text'?'Người lạ · không có bạn chung':MODE[c.mode]+' · số lạ'}</small></div>
   <button class="chblock" id="chblock" title="Chặn và báo cáo">🚫 Chặn &amp; báo cáo</button></div>
  <div class="chbar"><div class="chlight" id="chlight"><i></i><i></i><i></i></div>🛡️<div class="chmeter"><div id="chfill"></div></div><span id="chpct">An toàn 100%</span><span class="chdelta" id="chdelta"></span></div>
  <div class="chbody"><div class="chlog" id="chlog"><div class="chday">Hôm nay · ${now}</div></div><div class="chpanel" id="chpanel"></div></div>
  <div class="chstamp" id="chstamp"></div></div></div>`;
 CB.querySelector('.chback').onclick=drawChatList;
 CB.querySelector('#chblock').onclick=chatBlock;
 meter();
 if(c.mode!=='text')incoming(c);else playNode('s',tok);
}
function incoming(c){const P=CB.querySelector('#chpanel');
 P.innerHTML=`<div class="chcall ${c.mode}"><div class="chring"><svg class="anon" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#c9c3e6"/><circle cx="24" cy="19" r="8.5" fill="#6a6490"/><path d="M8.5 40.5c2.6-7.6 8.6-11.5 15.5-11.5s12.9 3.9 15.5 11.5A23.9 23.9 0 0 1 24 48a23.9 23.9 0 0 1-15.5-7.5z" fill="#6a6490"/><text x="24" y="23.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#c9c3e6">?</text></svg></div><b>${esc(c.name)}</b><span>${MODE[c.mode].slice(MODE[c.mode].indexOf(' ')+1)}…</span><div class="chcallbtn"><div><button class="no" title="Từ chối"><i class="ph down"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></i></button><small>Từ chối</small></div><div><button class="yes" title="Nghe">${c.mode==='video'?'<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><rect x="2" y="6" width="13" height="12" rx="2.5"/><path d="M16.5 10.5 22 7v10l-5.5-3.5z"/></svg>':'<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'}</button><small>Nghe</small></div></div></div>`;
 P.querySelector('.no').onclick=()=>{addLog(`<div class="chsys">📵 Bạn đã từ chối cuộc gọi</div>`);note('g',c.decline||'Không nghe cuộc gọi lạ là lựa chọn an toàn.');CS.picks.push({t:'Từ chối cuộc gọi lạ',lv:'g'});chatEnd({end:'safe',t:'Bạn đã không mắc bẫy!',x:c.decline||'Không nghe cuộc gọi lạ là lựa chọn an toàn.'})};
 P.querySelector('.yes').onclick=()=>{addLog(`<div class="chsys">${c.mode==='video'?'📹':'📞'} Bạn đã nghe máy</div>`);let s=0;const sub=CB.querySelector('#chsub');const t=setInterval(()=>{if(!CS||CS.c!==c||CS.done)return clearInterval(t);s++;sub.textContent=`${c.mode==='video'?'📹':'📞'} Đang gọi · ${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`},1000);playNode('s',CS.tok)};
}
function addLog(h){const L=CB.querySelector('#chlog');L.insertAdjacentHTML('beforeend',h);L.scrollTop=L.scrollHeight;return L.lastElementChild}
function msgHTML(m){if(typeof m==='string')return `<div class="chm in">${esc(m)}</div>`;
 if(m.sys)return `<div class="chsys"><small>Diễn biến</small>${esc(m.sys)}</div>`;
 if(m.link)return `<div class="chm in lnk"><div class="chlink"><span>🔗</span><div><b>${esc(m.link[0])}</b><u>${esc(m.link[1])}</u></div></div></div>`;
 if(m.pic)return `<div class="chm in pic"><div class="chpic">${esc(m.pic)}</div></div>`;return ''}
async function playNode(key,tok){if(!CS||tok!==CS.tok)return;const c=CS.c,n=c.nodes[key];if(!n)return chatEnd({end:'warn',t:'Kết thúc',x:''});
 if(n.end)return chatEnd(n);const P=CB.querySelector('#chpanel');
 P.innerHTML=`<div class="chwait">${c.mode==='text'?'✍️ Đang nhập…':'🔊 Đang nghe người gọi nói…'}</div>`;
 for(const m of n.say){const typing=typeof m==='string'||m.link||m.pic;
  if(typing){const t=addLog(`<div class="chm in typing"><i></i><i></i><i></i></div>`);await sleep(Math.min(1900,500+(typeof m==='string'?m.length*14:500)));if(!CS||tok!==CS.tok)return;t.remove()}else await sleep(450);
  if(!CS||tok!==CS.tok)return;addLog(msgHTML(m));await sleep(250)}
 if(n.rush){const ps=['Nhanh lên!','Có làm không thì bảo?','??','Trả lời đi chứ 😠'];const k=1+Math.floor(Math.random()*2);
  for(let i=0;i<k;i++){await sleep(700);if(!CS||tok!==CS.tok)return;addLog(`<div class="chm in rush">${ps[(i+key.length)%ps.length]}</div>`)}
  await sleep(500);if(!CS||tok!==CS.tok)return;
  addLog(`<div class="chnote pause"><b>⏸️ Dừng lại để suy nghĩ</b> – Kẻ gian luôn tạo áp lực thời gian để bạn không kịp nghĩ. Bạn có quyền không trả lời ngay.</div>`);
  for(let s=5;s>0;s--){P.innerHTML=`<div class="chbreath"><div class="chring2">${s}</div>Hít một hơi thật sâu…<br><small>Đọc lại tin nhắn: có đòi tiền, đòi mã OTP, link lạ hay hối thúc không?</small></div>`;await sleep(1000);if(!CS||tok!==CS.tok)return}
 }
 showChoices(n,tok)}
function showChoices(n,tok){const P=CB.querySelector('#chpanel');const ch=n.ch.map((x,i)=>({x,i})).sort(()=>Math.random()-.5);
 P.innerHTML=`${n.rush?'<div class="chok">⏸️ Bạn đã dừng lại. Giờ hãy bình tĩnh chọn.</div>':''}<div class="chq">Bạn sẽ trả lời thế nào?</div>${ch.map((o,j)=>`<button class="chopt" data-i="${o.i}"><em>${'ABCD'[j]}.</em>${esc(o.x[0])}${ME&&ME.test?`<span class="tlv ${o.x[1]}">${{g:'An toàn',y:'Cân nhắc',r:'Nguy hiểm'}[o.x[1]]}</span>`:''}</button>`).join('')}`;
 P.querySelectorAll('.chopt').forEach(b=>b.onclick=()=>pick(n.ch[+b.dataset.i],tok))}
async function pick(o,tok){if(!CS||tok!==CS.tok||CS.busy)return;CS.busy=true;const [t,lv,why,next]=o,L=LV[lv];
 CB.querySelector('#chpanel').innerHTML='';
 addLog(`<div class="chm out">${esc(t)}<span class="chtag ${L.c}">${lv==='g'?'✔':lv==='r'?'✖':'!'} ${L.n}</span></div>`);
 CS.picks.push({t,lv,why});shieldAdd(L.d);stamp(lv);await sleep(1300);if(!CS||tok!==CS.tok)return;
 note(lv,why);CS.busy=false;await sleep(700);playNode(next,tok)}
function note(lv,why){const L=LV[lv];addLog(`<div class="chnote ${L.c}"><b>${L.e} ${L.n}</b> – ${esc(why)}</div>`)}
function shieldAdd(d){CS.shield=Math.max(0,Math.min(100,CS.shield+d));meter();const D=CB.querySelector('#chdelta');D.textContent=(d>0?'+':'')+d+'%';D.className='chdelta show '+(d>0?'up':'down');setTimeout(()=>D.className='chdelta',1200)}
function meter(){const s=CS.shield,f=CB.querySelector('#chfill');f.style.width=s+'%';f.style.background=s>=70?'linear-gradient(90deg,#1abc9c,#2ecc71)':s>=40?'linear-gradient(90deg,#f39c12,#f1c40f)':'linear-gradient(90deg,#c0392b,#e74c3c)';
 CB.querySelector('#chpct').textContent='An toàn '+s+'%';const l=CB.querySelectorAll('#chlight i');l.forEach(x=>x.className='');l[s>=70?0:s>=40?1:2].className='on'}
function stamp(lv){const S2=CB.querySelector('#chstamp'),L=LV[lv];S2.className='chstamp show '+L.c;S2.innerHTML=`<div>${lv==='g'?'✔ AN TOÀN':lv==='r'?'✖ NGUY HIỂM':'! CÂN NHẮC'}<small>${lv==='g'?'Lựa chọn đúng':lv==='r'?'Cảnh báo!':'Chưa tốt nhất'}</small></div>`;setTimeout(()=>S2.className='chstamp',1100)}
function chatBlock(){if(!CS||CS.done)return;const c=CS.c;CS.tok=++CTOK;CS.busy=false;
 if(c.legit){CS.picks.push({t:'Chặn & báo cáo',lv:'y',why:'Tin nhắn này là thật.'});shieldAdd(-15);note('y','Đây là tin nhắn thật, không có dấu hiệu lừa đảo. Hãy dựa vào dấu hiệu cụ thể trước khi chặn.');
  return chatEnd({end:'warn',t:'Cẩn thận quá mức rồi!',x:'Tin nhắn này không đòi tiền, không có link lạ, không hối thúc. Báo cáo nhầm có thể khiến bạn bỏ lỡ thông báo quan trọng.'})}
 CS.picks.push({t:'Chặn & báo cáo',lv:'g'});
 addLog(`<div class="chm out">🚫 Đã chặn và báo cáo tài khoản này<span class="chtag safe">✔ An toàn</span></div>`);shieldAdd(5);stamp('g');
 note('g','Chặn và báo cáo là cách nhanh nhất để cắt đứt liên lạc với kẻ gian. Đừng quên kể với người thân và giữ lại ảnh chụp màn hình.');
 const bad=CS.picks.some(p=>p.lv==='r');
 if(S.reports&&ME){S.reports.push({id:'r'+Date.now(),kind:'chat',type:'Tài khoản nhắn tin lừa đảo',target:c.name,reason:c.title,by:ME.name,time:new Date().toLocaleString('vi-VN'),status:'new'});save()}
 setTimeout(()=>chatEnd({end:bad?'warn':'safe',t:bad?'Suýt nữa thì nguy!':'Bạn đã cắt đứt kẻ gian!',x:bad?'Bạn đã chặn được kẻ gian, nhưng trước đó đã có lựa chọn nguy hiểm. Hãy kể ngay với người thân.':'Bạn nhận ra dấu hiệu lừa đảo và chặn kịp thời.'}),1400)}
function chatEnd(n){if(!CS||CS.done)return;CS.done=true;const c=CS.c,s=CS.shield;
 const award=n.end==='bad'?0:n.end==='safe'&&s>=90?15:s>=60?10:5;
 const safe=CS.picks.filter(p=>p.lv==='g').length,tot=CS.picks.length;
 const old=CBEST[c.id];let gain=0;if(!old||award>cbp(old)){gain=award-(old?cbp(old):0);CBEST[c.id]={pts:award,end:n.end,shield:s};csave();
  if(ME&&gain>0){S.pts[ME.role]+=gain;save();hud()}}
 const idx=CHATS.indexOf(c),next=CHATS.find((x,i)=>i>idx&&!CBEST[x.id])||CHATS.find(x=>!CBEST[x.id]);
 const face={safe:'😎',warn:'😥',bad:'😱'}[n.end],lab={safe:['An toàn','Lựa chọn đúng'],warn:['Suýt gặp nguy','Cần cân nhắc'],bad:['Nguy hiểm','Đã mắc bẫy']}[n.end];
 const P=CB.querySelector('#chpanel');P.innerHTML='';
 const box=document.createElement('div');box.className='chend';box.innerHTML=`<div class="chcard2">${n.end==='bad'?'<div class="moc bad go"><div><span>THẤT BẠI</span></div></div>':'<div class="moc ok go"><div><span>THÀNH CÔNG</span></div></div>'}<h3>${esc(n.t)}</h3><p>${esc(n.x)}</p>
  <div class="chnums"><div><b>+${award}</b>điểm</div><div><b>${safe}/${tot}</b>lựa chọn an toàn</div><div><b>${s}%</b>khiên an toàn</div></div>
  ${gain?`<div class="chgain">+${gain} điểm vào tài khoản ${esc(ME?ME.name:'')}</div>`:''}
  <details><summary>Xem lại ${tot} lựa chọn của bạn</summary>${CS.picks.map(p=>`<div class="chrev ${LV[p.lv].c}">${LV[p.lv].e} ${esc(p.t)}${p.why?`<small>${esc(p.why)}</small>`:''}</div>`).join('')}</details>
  <div class="chlesson"><b>Bài học</b>${esc(c.lesson)}</div>
  <div class="chsteps"><span>Dừng trả lời</span><span>Chụp màn hình</span><span>Chặn &amp; báo cáo</span><span>Kể với người tin cậy</span></div>
  <small class="chhelp">Công an: <b>113</b> · Báo tin nhắn rác: <b>156</b> / <b>5656</b> · Báo cáo web lừa đảo: <b>canhbao.ncsc.gov.vn</b></small>
  <div class="chbtns">${next?`<button class="btn pri" data-a="next">Tiếp: ${esc(next.title)}</button>`:''}<button class="btn sec" data-a="again">Chơi lại</button><button class="btn sec" data-a="list">Tình huống khác</button></div></div>`;
 CB.querySelector('.chroom').appendChild(box);
 box.querySelector('[data-a=again]').onclick=()=>chatStart(c.id);box.querySelector('[data-a=list]').onclick=drawChatList;
 const nb=box.querySelector('[data-a=next]');if(nb)nb.onclick=()=>chatStart(next.id);
 CB.querySelector('#chblock').disabled=true}
