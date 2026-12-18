// ================= HƯỚNG DẪN TỪNG BƯỚC (lần đầu vào web) =================
const TKEY='fabe_tour_v1';
let TSEEN={};try{TSEEN=JSON.parse(localStorage.getItem(TKEY))||{}}catch(e){}
const tsave=()=>{try{localStorage.setItem(TKEY,JSON.stringify(TSEEN))}catch(e){}};
const ICO=a=>`.icons .dico[onclick*="'${a}'"]`;

const TOURS={
 login:[
  {t:'Chào mừng bạn đến với Fabe',x:'Đây là một <b>máy tính giả lập</b> có mạng xã hội Fabe, trình duyệt và ứng dụng nhắn tin. Bạn sẽ luyện cách <b>nhận diện và phòng tránh lừa đảo trên mạng</b> qua 3 hoạt động:<ul><li>Duyệt bài đăng vào nhóm (Quản trị viên)</li><li>Lướt bảng tin, báo cáo bài lừa đảo (Học sinh)</li><li>Trả lời tin nhắn, cuộc gọi của người lạ</li></ul>Mình đi qua từng bước nhé.'},
  {s:'.accs',t:'Bước 1: Chọn tài khoản',x:'<b>Quản trị viên</b>: duyệt bài thật, từ chối bài lừa đảo.<br><b>Học sinh</b>: lướt bảng tin, báo cáo bài lừa đảo, trả lời người lạ.<br><b>Bấm vào một tài khoản</b> để bắt đầu.',last:'Đã hiểu'}
 ],
 admin:[
  {s:ICO('fabe'),t:'1. Mở Fabe',x:'Vào mục <b>Bài viết chờ duyệt</b> để xem các bài cần duyệt.'},
  {s:ICO('browser'),t:'2. Kiểm tra',x:'Chưa chắc thật hay giả? Bấm <b>Kiểm tra trên báo</b> để so với bài gốc.'},
  {s:'#tbhud',t:'3. Điểm và máu',x:'<ul><li>Đánh giá đúng 1 bài: <b>+10 điểm</b></li><li>Tin nhắn: trả lời an toàn được <b>5 đến 15 điểm</b></li><li>Đánh giá sai: mất <b>1</b> <b style="color:#d93025">❤</b>. Hết 5 <b style="color:#d93025">❤</b> thì điểm về 0 và chơi lại.</li></ul>'},
  {t:'Bắt đầu thôi',x:'Bài thật thì <b>Phê duyệt</b>. Bài lừa đảo thì <b>Từ chối</b>.',last:'Mở Fabe',go:()=>openApp('fabe')}
 ],
 student:[
  {s:ICO('fabe'),t:'1. Mở Fabe',x:'Lướt <b>Bảng tin</b>. Mỗi bài chọn <b>Đáng tin</b> hoặc <b>Báo cáo</b>.'},
  {s:ICO('browser'),t:'2. Kiểm tra',x:'Chưa chắc? Bấm <b>Kiểm tra trên báo</b> để so với bài gốc.'},
  {s:ICO('chat'),t:'3. Tin nhắn',x:'Luyện trả lời khi <b>người lạ</b> nhắn tin hoặc gọi điện.'},
  {s:'#tbhud',t:'4. Điểm và máu',x:'<ul><li>Đánh giá đúng 1 bài: <b>+10 điểm</b></li><li>Tin nhắn: trả lời an toàn được <b>5 đến 15 điểm</b></li><li>Đánh giá sai: mất <b>1</b> <b style="color:#d93025">❤</b>. Hết 5 <b style="color:#d93025">❤</b> thì điểm về 0 và chơi lại.</li></ul>',last:'Mở Fabe',go:()=>openApp('fabe'),alt:['Mở Tin nhắn',()=>openApp('chat')]}
 ]
};

let TOV=null;
const TSZ_L=[{n:'Vừa',f:16,w:440,c:540},{n:'Lớn',f:18,w:520,c:640},{n:'Rất lớn',f:20.5,w:600,c:760}];
const TSZ=1;
function tsize(){const L=TSZ_L[TSZ];TOV.style.setProperty('--tf',L.f+'px');TOV.style.setProperty('--tw',L.w+'px');TOV.style.setProperty('--tc',L.c+'px')}
function tourStart(name){tourClose();const steps=TOURS[name];if(!steps)return;
 TOV=document.createElement('div');TOV.className='tour';TOV.innerHTML='<div class="tspot"></div><div class="tbox"></div>';document.body.appendChild(TOV);
 TOV.addEventListener('click',e=>{if(e.target===TOV)e.stopPropagation()});
 let i=0;const draw=()=>{const st=steps[i],box=TOV.querySelector('.tbox'),sp=TOV.querySelector('.tspot');
  const el=st.s&&[...document.querySelectorAll(st.s)].find(e=>e.offsetParent!==null);
  box.innerHTML=`<div class="tstep">${steps.map((_,k)=>`<i class="${k===i?'on':k<i?'done':''}"></i>`).join('')}<span>${i+1}/${steps.length}</span></div>
   <h3>${st.t}</h3><div class="tx">${st.x}</div>
   ${name!=='login'?`<label class="tno"><input type="checkbox" ${TSEEN['no_'+name]?'checked':''}> Không hiện lại khi đăng nhập</label>`:''}<div class="tbtn"><button class="tskip">${i===steps.length-1?'Đóng':'Bỏ qua'}</button><span></span>${i?'<button class="tprev">‹ Trước</button>':''}${st.alt?`<button class="tnext sec" data-alt>${st.alt[0]}</button>`:''}<button class="tnext">${st.last||'Tiếp ›'}</button></div>`;
  if(el){const r=el.getBoundingClientRect(),p=8;Object.assign(sp.style,{display:'block',left:r.left-p+'px',top:r.top-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});TOV.classList.remove('dim')}
  else{sp.style.display='none';TOV.classList.add('dim')}
  // đặt hộp hướng dẫn
  box.style.left=box.style.top='';box.classList.toggle('center',!el);
  if(el){const r=el.getBoundingClientRect(),bw=box.offsetWidth,bh=box.offsetHeight,W=innerWidth,H=innerHeight,g=18;let x,y;
   const sb=H-r.bottom-g-10,sa=r.top-g-10;box.style.maxHeight='';
   if(r.right+g+bw<W){x=r.right+g;y=r.top+r.height/2-bh/2}else if(bh<=sb){x=r.left+r.width/2-bw/2;y=r.bottom+g}else if(bh<=sa){x=r.left+r.width/2-bw/2;y=r.top-g-bh}
   else{const up=sa>=sb,sp2=Math.max(sa,sb);box.style.maxHeight=Math.max(180,sp2)+'px';const bh2=box.offsetHeight;x=r.left+r.width/2-bw/2;y=up?r.top-g-bh2:r.bottom+g}
   box.style.left=Math.max(10,Math.min(W-bw-10,x))+'px';box.style.top=Math.max(10,Math.min(H-bh-10,y))+'px'}
  const no=box.querySelector('.tno input');if(no)no.onchange=()=>{TSEEN['no_'+name]=no.checked?1:0;tsave()};
  box.querySelector('.tskip').onclick=()=>{TSEEN[name]=1;tsave();tourClose()};
  const pv=box.querySelector('.tprev');if(pv)pv.onclick=()=>{i--;draw()};
  const al=box.querySelector('[data-alt]');if(al)al.onclick=()=>{TSEEN[name]=1;tsave();tourClose();st.alt[1]()};
  box.querySelector('.tnext:not([data-alt])').onclick=()=>{if(i<steps.length-1){i++;draw()}else{TSEEN[name]=1;tsave();tourClose();if(st.go)st.go()}}};
 TOV._draw=draw;tsize();draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(TOV)draw()})}
function tourClose(){if(TOV){TOV.remove();TOV=null}}
addEventListener('resize',()=>{if(TOV)TOV._draw()});
addEventListener('keydown',e=>{if(!TOV)return;if(e.key==='Escape')TOV.querySelector('.tskip').click();if(e.key==='ArrowRight'||e.key==='Enter')TOV.querySelector('.tnext:not([data-alt])').click();if(e.key==='ArrowLeft'){const p=TOV.querySelector('.tprev');if(p)p.click()}});

// Gắn vào đăng nhập: lần đầu vào mỗi loại tài khoản sẽ hiện hướng dẫn
{const _login=login;login=function(role){tourClose();_login(role);if(!TSEEN['no_'+role])setTimeout(()=>tourStart(role),350)}}
function tourAgain(){tourStart(ME?ME.role:'login')}
// Thêm nút xem lại trong ứng dụng Hướng dẫn
{const _rg=renderGuide;renderGuide=function(el){_rg(el);const d=el.firstElementChild;d.insertAdjacentHTML('afterbegin','<button class="btn pri" style="float:right;margin-left:12px;background:#0866ff;color:#fff" onclick="tourAgain()">▶ Xem lại các bước hướng dẫn</button>')};APPS.guide.render=renderGuide}
// Lần đầu mở web
if(!TSEEN.login)setTimeout(()=>tourStart('login'),400);
