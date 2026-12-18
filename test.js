// ================= TÀI KHOẢN ADMIN KIỂM THỬ =================
// Dành cho giáo viên/nhóm làm web kiểm tra nội dung: mở sẵn đáp án, không mất máu,
// và khi đăng xuất thì mọi thao tác trong lúc kiểm thử được xóa, không ảnh hưởng tài khoản thật.
const TEST_PASS='Abcd@123';
USERS.test={role:'admin',test:true,name:'Admin',ini:'AD',col:'#1b1340'};
let TSNAP=null;
function testLogin(){const m=document.createElement('div');m.className='tlogin';
 m.innerHTML=`<form class="tlbox"><b>Admin</b><p>Nhập mật khẩu để đăng nhập.</p><label class="tpw"><input type="password" placeholder="Mật khẩu" autocomplete="off"><button type="button" class="teye" title="Hiện mật khẩu"></button></label><small></small><div><button type="button" class="btn sec" data-x>Hủy</button><button class="btn pri">Đăng nhập</button></div></form>`;
 document.body.appendChild(m);const f=m.querySelector('form'),i=m.querySelector('input'),er=m.querySelector('small');i.focus();
 const EYE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYEX='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>',ey=m.querySelector('.teye');ey.innerHTML=EYE;
 ey.onclick=()=>{const show=i.type==='password';i.type=show?'text':'password';ey.innerHTML=show?EYEX:EYE;ey.title=show?'Ẩn mật khẩu':'Hiện mật khẩu';i.focus()};
 m.querySelector('[data-x]').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()};
 f.onsubmit=e=>{e.preventDefault();if(i.value!==TEST_PASS){er.textContent='Sai mật khẩu.';i.select();return}m.remove();
  TSNAP={s:localStorage.getItem('fabe_v2'),c:localStorage.getItem(CKEY)};S=freshState();CBEST={};
  document.body.classList.add('testmode');login('test');FV='group';GT='pend';setTimeout(()=>{openApp('fabe');drawFabe()},50)}}
// không mất máu khi sai
{const _sc=score;score=function(r){if(ME&&ME.test){if(r)S.pts.admin+=PTS;save();hud();return}_sc(r)}}
// hiện đáp án trên mọi bài có đáp án
{const _df=drawFabe;drawFabe=function(){_df();if(!ME||!ME.test||!FB)return;
 FB.querySelectorAll('.post[data-id]').forEach(c=>{if(c.querySelector('.tkey,.fbk'))return;const p=PENDING.find(x=>x.id===c.dataset.id);if(!p||!p.verdict)return;
  const k=document.createElement('div');k.className='tkey '+p.verdict;k.innerHTML=`<b>Đáp án: ${p.verdict==='scam'?'LỪA ĐẢO, nên từ chối':'ĐÁNG TIN, nên duyệt'}</b><span>${esc(SHORT[p.id]||p.why||'')}</span>`;
  const a=c.querySelector('.pact');a?c.insertBefore(k,a):c.appendChild(k)})}}
// đăng xuất: trả lại dữ liệu như trước khi kiểm thử
{const _lo=logout;logout=function(){const t=ME&&ME.test;_lo();if(!t)return;document.body.classList.remove('testmode');
 try{TSNAP.s==null?localStorage.removeItem('fabe_v2'):localStorage.setItem('fabe_v2',TSNAP.s);TSNAP.c==null?localStorage.removeItem(CKEY):localStorage.setItem(CKEY,TSNAP.c)}catch(e){}
 S=freshState();try{const s=JSON.parse(localStorage.getItem('fabe_v2'));if(s)S=Object.assign(freshState(),s)}catch(e){}
 try{CBEST=JSON.parse(localStorage.getItem(CKEY))||{}}catch(e){CBEST={}}ME=null;TSNAP=null}}
