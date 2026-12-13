// ================= HƯỚNG DẪN TỪNG BƯỚC (lần đầu vào web) =================
const TKEY='fabe_tour_v1';
let TSEEN={};try{TSEEN=JSON.parse(localStorage.getItem(TKEY))||{}}catch(e){}
const tsave=()=>{try{localStorage.setItem(TKEY,JSON.stringify(TSEEN))}catch(e){}};
const ICO=a=>`.icons .dico[onclick*="'${a}'"]`;

const TOURS={
 login:[
  {t:'👋 Chào mừng bạn đến với Fabe!',x:'Đây là một <b>máy tính giả lập</b> có mạng xã hội Fabe, trình duyệt và ứng dụng nhắn tin. Bạn sẽ luyện cách <b>nhận diện và phòng tránh lừa đảo trên mạng</b> qua 3 hoạt động:<ul><li>📝 Duyệt bài đăng vào nhóm (Quản trị viên)</li><li>🔎 Lướt bảng tin, báo cáo bài lừa đảo (Học sinh)</li><li>💬 Trả lời tin nhắn, cuộc gọi của người lạ</li></ul>Mình sẽ hướng dẫn từng bước nhé!'},
  {s:'.accs',t:'Bước 1: Chọn tài khoản',x:'<b>Quản trị viên</b>: kiểm tra các bài viết chờ duyệt, bài nào thật thì duyệt, bài lừa đảo thì từ chối.<br><b>Học sinh</b>: lướt bảng tin, báo cáo bài lừa đảo và luyện trả lời người lạ.<br><br>👉 <b>Bấm vào một tài khoản</b> để vào màn hình chính.',last:'Đã hiểu'}
 ],
 admin:[
  {s:ICO('fabe'),t:'Fabe: mạng xã hội',x:'Mở <b>Fabe</b> → mục <b>📝 Bài viết chờ duyệt</b>. Mỗi bài có thể là thông tin thật hoặc lừa đảo, tin giả.'},
  {s:ICO('browser'),t:'Trình duyệt: kiểm chứng thông tin',x:'Trên mỗi bài, bấm <b>🔎 Kiểm tra trên báo</b>. Trình duyệt sẽ mở bài báo gốc để bạn so sánh <b>ngày đăng, số liệu, nội dung</b>.'},
  {s:ICO('chat'),t:'Tin nhắn: chat với người lạ',x:'Người lạ nhắn tin, gọi điện cho bạn. Chọn cách trả lời, mỗi lựa chọn được chấm 🟢 an toàn, 🟡 cần cân nhắc, 🔴 nguy hiểm.'},
  {s:'#tbhud',t:'Máu ❤ và điểm ⭐',x:'Quyết định đúng: <b>+10 điểm</b>. Quyết định sai: <b>mất 1 ❤</b>. Hết 5 ❤ thì mất toàn bộ điểm, máu được hồi đầy để chơi tiếp.'},
  {s:'#bstart',t:'Đổi tài khoản',x:'Bấm nút Bắt đầu để mở menu ứng dụng hoặc <b>Đổi tài khoản</b> sang Học sinh.'},
  {s:ICO('guide'),t:'Cần xem lại?',x:'Mở <b>Hướng dẫn</b> để đọc lại luật chơi, các dấu hiệu lừa đảo và <b>xem lại các bước này</b> bất cứ lúc nào.'},
  {t:'🚀 Sẵn sàng rồi!',x:'Nhiệm vụ đầu tiên: mở Fabe, vào <b>Bài viết chờ duyệt</b> và duyệt từng bài.<br><br>💡 Mẹo: bài đòi <b>chuyển tiền, mã OTP</b>, có <b>link lạ</b>, hối thúc <b>“chỉ còn 2 giờ”</b> thường là lừa đảo.',last:'Mở Fabe',go:()=>openApp('fabe')}
 ],
 student:[
  {s:ICO('fabe'),t:'Fabe: mạng xã hội',x:'Mở <b>Fabe</b> để lướt <b>Bảng tin</b>. Bảng tin có cả bài thật lẫn bài lừa đảo, tin giả. Thấy bài lừa đảo thì bấm <b>🚩 Báo cáo</b>, bài thật thì chọn <b>✔ Tin đáng tin</b>.'},
  {s:ICO('browser'),t:'Trình duyệt: kiểm chứng thông tin',x:'Chưa chắc chắn? Bấm <b>🔎 Kiểm tra trên báo</b> để mở bài báo gốc, so sánh ngày đăng và nội dung. Trình duyệt còn có trang <b>Báo cáo lừa đảo</b>.'},
  {s:ICO('chat'),t:'Tin nhắn: chat với người lạ',x:'19 tình huống người lạ nhắn tin, gọi điện. Chọn cách trả lời, theo dõi <b>khiên an toàn</b> và đèn 🟢🟡🔴. Có thể bấm <b>🚫 Chặn &amp; báo cáo</b> bất cứ lúc nào, nhưng cẩn thận: có cả tin nhắn thật!'},
  {s:'#tbhud',t:'Máu ❤ và điểm ⭐',x:'Đánh giá đúng: <b>+10 điểm</b>. Sai: <b>mất 1 ❤</b>. Mỗi sao trong Tin nhắn được <b>+5 điểm</b>. Hết 5 ❤ thì mất toàn bộ điểm.'},
  {s:'#bstart',t:'Đổi tài khoản',x:'Bấm nút Bắt đầu để mở menu ứng dụng hoặc <b>Đổi tài khoản</b>.'},
  {s:ICO('guide'),t:'Cần xem lại?',x:'Mở <b>Hướng dẫn</b> để đọc lại luật chơi và <b>xem lại các bước này</b> bất cứ lúc nào.'},
  {t:'🚀 Sẵn sàng rồi!',x:'Bắt đầu với Bảng tin trên Fabe, hoặc thử ngay một tình huống trong Tin nhắn.<br><br>💡 Gặp người lạ khiến bạn lo: <b>dừng trả lời → chụp màn hình → chặn &amp; báo cáo → kể với người tin cậy</b>.',last:'Mở Fabe',go:()=>openApp('fabe'),alt:['Mở Tin nhắn',()=>openApp('chat')]}
 ]
};

let TOV=null;
function tourStart(name){tourClose();const steps=TOURS[name];if(!steps)return;
 TOV=document.createElement('div');TOV.className='tour';TOV.innerHTML='<div class="tspot"></div><div class="tbox"></div>';document.body.appendChild(TOV);
 TOV.addEventListener('click',e=>{if(e.target===TOV)e.stopPropagation()});
 let i=0;const draw=()=>{const st=steps[i],box=TOV.querySelector('.tbox'),sp=TOV.querySelector('.tspot');
  const el=st.s&&[...document.querySelectorAll(st.s)].find(e=>e.offsetParent!==null);
  box.innerHTML=`<div class="tstep">${steps.map((_,k)=>`<i class="${k===i?'on':k<i?'done':''}"></i>`).join('')}<span>${i+1}/${steps.length}</span></div>
   <h3>${st.t}</h3><div class="tx">${st.x}</div>
   <div class="tbtn"><button class="tskip">${i===steps.length-1?'Đóng':'Bỏ qua'}</button><span></span>${i?'<button class="tprev">‹ Trước</button>':''}${st.alt?`<button class="tnext sec" data-alt>${st.alt[0]}</button>`:''}<button class="tnext">${st.last||'Tiếp ›'}</button></div>`;
  if(el){const r=el.getBoundingClientRect(),p=8;Object.assign(sp.style,{display:'block',left:r.left-p+'px',top:r.top-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});TOV.classList.remove('dim')}
  else{sp.style.display='none';TOV.classList.add('dim')}
  // đặt hộp hướng dẫn
  box.style.left=box.style.top='';box.classList.toggle('center',!el);
  if(el){const r=el.getBoundingClientRect(),bw=box.offsetWidth,bh=box.offsetHeight,W=innerWidth,H=innerHeight,g=18;let x,y;
   if(r.right+g+bw<W){x=r.right+g;y=r.top+r.height/2-bh/2}else if(r.bottom+g+bh<H){x=r.left+r.width/2-bw/2;y=r.bottom+g}else{x=r.left+r.width/2-bw/2;y=r.top-g-bh}
   box.style.left=Math.max(10,Math.min(W-bw-10,x))+'px';box.style.top=Math.max(10,Math.min(H-bh-10,y))+'px'}
  box.querySelector('.tskip').onclick=()=>{TSEEN[name]=1;tsave();tourClose()};
  const pv=box.querySelector('.tprev');if(pv)pv.onclick=()=>{i--;draw()};
  const al=box.querySelector('[data-alt]');if(al)al.onclick=()=>{TSEEN[name]=1;tsave();tourClose();st.alt[1]()};
  box.querySelector('.tnext:not([data-alt])').onclick=()=>{if(i<steps.length-1){i++;draw()}else{TSEEN[name]=1;tsave();tourClose();if(st.go)st.go()}}};
 TOV._draw=draw;draw()}
function tourClose(){if(TOV){TOV.remove();TOV=null}}
addEventListener('resize',()=>{if(TOV)TOV._draw()});
addEventListener('keydown',e=>{if(!TOV)return;if(e.key==='Escape')TOV.querySelector('.tskip').click();if(e.key==='ArrowRight'||e.key==='Enter')TOV.querySelector('.tnext:not([data-alt])').click();if(e.key==='ArrowLeft'){const p=TOV.querySelector('.tprev');if(p)p.click()}});

// Gắn vào đăng nhập: lần đầu vào mỗi loại tài khoản sẽ hiện hướng dẫn
{const _login=login;login=function(role){tourClose();_login(role);if(!TSEEN[role])setTimeout(()=>tourStart(role),350)}}
function tourAgain(){tourStart(ME?ME.role:'login')}
// Thêm nút xem lại trong ứng dụng Hướng dẫn
{const _rg=renderGuide;renderGuide=function(el){_rg(el);const d=el.firstElementChild;d.insertAdjacentHTML('afterbegin','<button class="btn pri" style="float:right;margin-left:12px;background:#0866ff;color:#fff" onclick="tourAgain()">▶ Xem lại các bước hướng dẫn</button>')};APPS.guide.render=renderGuide}
// Lần đầu mở web
if(!TSEEN.login)setTimeout(()=>tourStart('login'),400);
