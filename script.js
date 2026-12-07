{
const ic={
cal:'<rect x="6" y="9" width="28" height="25" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M6 16h28M13 5v7M27 5v7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="25" cy="26" r="3.5" fill="var(--red)"/>',
won:'<rect x="5" y="8" width="30" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M11 15h18M11 21h12M11 27h8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M27 21h2M25 27h4" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/>',
ppl:'<circle cx="14" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M5 33c1-7 5-10 9-10s8 3 9 10" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="27" cy="16" r="4" fill="var(--red)"/><path d="M22 33c1-6 3-8 5-8s5 2 6 8" fill="none" stroke="var(--red)" stroke-width="2.5"/>',
gal:'<rect x="5" y="7" width="30" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M5 27l9-9 7 7 4-4 10 10" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="27" cy="14" r="3" fill="var(--red)"/>',
map:'<path d="M20 35s11-11 11-19a11 11 0 0 0-22 0c0 8 11 19 11 19z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="20" cy="16" r="4" fill="var(--red)"/>',
edit:'<rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M13 27l2-6 10-10 4 4-10 10z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M23 13l4 4" stroke="var(--red)" stroke-width="2.5"/>'};
const feats=[
['cal','온라인 예약','디자이너, 시술, 날짜와 시간을 손님이 직접 선택합니다. 네이버 예약이나 카카오톡 채널로 연결하는 방식도 고를 수 있습니다.'],
['won','시술 가격표','커트, 펌, 염색, 클리닉을 분류별로 정리하고 기장 추가나 디자이너별 가격 차이도 표시합니다.'],
['ppl','디자이너 소개','디자이너마다 경력, 전문 시술, 대표 작업 사진, 쉬는 요일을 한 화면에 보여줍니다.'],
['gal','스타일 갤러리','시술 전후 사진을 스타일별로 모아 손님이 원하는 머리를 고르고 바로 예약하게 합니다.'],
['map','위치와 영업시간','지도, 주차 안내, 가까운 역 출구, 정기 휴무일을 첫 화면 가까이에 둡니다.'],
['edit','직접 수정하는 관리 화면','가격 변경이나 이벤트 공지를 휴대폰에서 바로 고칠 수 있습니다. 사용법은 화면 공유로 알려드립니다.']];
document.getElementById('featGrid').innerHTML=feats.map(f=>`<div><svg viewBox="0 0 40 40" aria-hidden="true">${ic[f[0]]}</svg><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');

const tpls=[
['모던 블랙','#1c1c1c','#ffffff','#e9e4dd','#d9302a','남성 커트, 바버샵, 젠더리스 살롱'],
['로즈 블러시','#f6dcd2','#3b1f1c','#e7b7a6','#b84a3c','여성 펌·컬러 중심의 동네 미용실'],
['내추럴 우드','#e9e0d2','#2e2a22','#b89c78','#5a6b3a','두피 케어, 천연 염색 전문 살롱'],
['비비드 컬러','#2b2bd9','#ffffff','#ff8fb1','#ffe14d','탈색과 하이톤 컬러 전문 샵']];
document.getElementById('tpl').innerHTML=tpls.map(t=>`<figure><div class="mini" style="background:${t[1]};color:${t[2]}"><div class="mb"></div><div class="mc"><div class="tt">${t[0].split(' ')[0]}<br>Hair</div><i style="background:${t[3]}"></i><i style="background:${t[4]};height:10px;align-self:end"></i><i style="background:${t[3]};opacity:.6"></i></div></div><figcaption><b>${t[0]}</b><span>${t[5]}</span></figcaption></figure>`).join('');
const tp=document.getElementById('tpl');
const move=d=>{const w=tp.firstElementChild.getBoundingClientRect().width+20;tp.scrollBy({left:d*w,behavior:'smooth'})};
document.getElementById('prev').addEventListener('click',()=>move(-1));
document.getElementById('next').addEventListener('click',()=>move(1));
tp.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}});

const steps=[['1일차','상담','전화나 화상으로 가게 분위기, 손님층, 필요한 기능을 듣습니다.'],['3일차','시안','기본 디자인에 가게 로고와 사진을 얹은 첫 화면을 보여드립니다.'],['10일차','제작','가격표, 디자이너, 갤러리, 예약 기능을 채우고 두 번까지 수정합니다.'],['14일차','오픈','도메인을 연결하고 네이버·구글 검색 등록과 관리 화면 사용법을 안내합니다.']];
document.getElementById('steps').insertAdjacentHTML('beforeend',steps.map(s=>`<div><span class="d">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join(''));

const plans=[
['스타터','49만원','',false,['한 페이지 소개형 사이트','가격표, 위치, 영업시간','네이버 예약·카톡 채널 연결 버튼','수정 1회'],'1인 원장님 샵에 맞습니다.'],
['살롱','99만원','',true,['최대 6페이지','디자이너 소개 최대 5명','스타일 갤러리와 관리 화면','자체 온라인 예약','수정 2회'],'디자이너가 2명 이상인 매장에 맞습니다.'],
['프리미엄','180만원~','',false,['맞춤 디자인','디자이너 인원 제한 없음','예약금 결제 연동','매장 사진 촬영 1회','오픈 후 3개월 무료 관리'],'여러 지점이나 브랜드를 운영하는 경우.']];
document.getElementById('plans').innerHTML=plans.map(p=>`<div class="plan${p[3]?' best':''}">${p[3]?'<span class="tag">가장 많이 선택</span>':''}<h3>${p[0]}</h3><div class="price">${p[1]} <small>1회 제작비</small></div><p class="small">${p[5]}</p><ul>${p[4].map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn${p[3]?' main':''}" href="#contact" data-plan="${p[0]}">${p[0]} 상담하기</a></div>`).join('');
document.querySelectorAll('[data-plan]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('f-plan').value=a.dataset.plan}));

const faq=[['매달 내야 하는 비용이 있나요?','호스팅과 도메인 유지비로 둘째 해부터 월 9,900원이 듭니다. 첫해는 제작비에 포함되어 있습니다.'],['이미 쓰고 있는 네이버 예약을 그대로 쓸 수 있나요?','네. 자체 예약 대신 네이버 예약이나 카카오톡 채널로 바로 연결하는 버튼을 넣을 수 있습니다.'],['사진이 별로 없는데 괜찮을까요?','휴대폰으로 찍은 사진도 밝기와 색을 보정해 사용합니다. 프리미엄 요금제에는 매장 촬영이 포함됩니다.'],['오픈 후 가격이 바뀌면 어떻게 하나요?','관리 화면에서 직접 바꾸실 수 있고, 어려우시면 문자로 보내주시면 대신 수정해 드립니다.'],['검색하면 우리 가게 홈페이지가 나오나요?','오픈 시 네이버 서치어드바이저와 구글 서치 콘솔에 등록합니다. 검색 노출 순위는 보장하지 않습니다.']];
document.getElementById('faqList').innerHTML=faq.map((f,i)=>`<details${i===0?' open':''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

const need=['온라인 예약','가격표','디자이너 소개','스타일 갤러리','예약금 결제','매장 촬영'];
document.getElementById('chips').innerHTML=need.map((n,i)=>`<label for="c${i}"><input type="checkbox" id="c${i}" value="${n}">${n}</label>`).join('');

const slots=[...document.querySelectorAll('#slots span:not(.off)')];
let si=0;
const pick=()=>{slots.forEach((s,i)=>s.classList.toggle('on',i===si));si=(si+1)%slots.length};
pick();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const tick=setInterval(pick,1800)}

const $=id=>document.getElementById(id);
const KEY='hairpage-draft';
const fields=['f-name','f-tel','f-area','f-plan','f-msg'];
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');fields.forEach(f=>{if(d[f])$(f).value=d[f]})}catch(e){}
$('form').addEventListener('input',()=>{try{const d={};fields.forEach(f=>d[f]=$(f).value);localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}});
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('f-name').value.trim(),t=$('f-tel').value.trim();
  if(!n||!t){$('err').textContent='매장 이름과 연락처를 적어주세요.';(n?$('f-tel'):$('f-name')).focus();return}
  $('err').textContent='';
  const ch=[...document.querySelectorAll('#chips input:checked')].map(c=>c.value).join(', ')||'미정';
  $('out').textContent=`[헤어페이지 상담 신청]\n매장: ${n}\n연락처: ${t}\n지역: ${$('f-area').value.trim()||'-'}\n요금제: ${$('f-plan').value}\n필요 기능: ${ch}\n요청 사항: ${$('f-msg').value.trim()||'-'}`;
  $('done').style.display='block';
  $('done').scrollIntoView({behavior:'smooth',block:'nearest'});
});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('out').textContent);$('copied').textContent='복사했습니다.'}catch(e){$('copied').textContent='복사가 막혀 있습니다. 내용을 직접 선택해 복사해 주세요.'}});
}
