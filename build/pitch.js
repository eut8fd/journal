/* ===== pitch ===== */
const PZ={i:0,n:16};
const PZNAME=()=>{try{return localStorage.getItem('dc02-pitch-name')||'Владислав Осипов'}catch(e){return 'Владислав Осипов'}};
const pzIco={user:ICO.user,cal:ICO.cal,book:ICO.book,grid:ICO.grid,file:ICO.file,
 teach:'<path d="M3 5h18v11H3zM8 20h8M12 16v4M7 9h6M7 12h4"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 lock:'<path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"/>',
 bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
 db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
 phone:'<path d="M8 3h8v18H8zM11 18h2"/>',
 arrow:'<path d="M4 12h15M13 6l6 6-6 6"/>',
 check:'<path d="m5 12 4 4 10-10"/>'};
const pzI=(k,s)=>'<svg viewBox="0 0 24 24" width="'+(s||38)+'" height="'+(s||38)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+pzIco[k]+'</svg>';
function pzRays(cx,cy,r1,r2,n,op,cls){let l='';for(let k=0;k<n;k++){const a=Math.PI*2*k/n;l+='<line x1="'+(cx+Math.cos(a)*r1).toFixed(1)+'" y1="'+(cy+Math.sin(a)*r1).toFixed(1)+'" x2="'+(cx+Math.cos(a)*r2).toFixed(1)+'" y2="'+(cy+Math.sin(a)*r2).toFixed(1)+'"/>'}
 return '<svg class="pz-rays '+(cls||'')+'" style="left:'+(cx-r2)+'px;top:'+(cy-r2)+'px;transform-origin:'+r2+'px '+r2+'px" width="'+(r2*2)+'" height="'+(r2*2)+'" viewBox="'+(cx-r2)+' '+(cy-r2)+' '+(r2*2)+' '+(r2*2)+'" aria-hidden="true"><g stroke="rgba(255,255,255,'+op+')" stroke-width="2">'+l+'</g></svg>'}
function pzSnap(fn,ctx,pre){const sv=[USER,TEACH,PARENT,st.sm,st.cf,st.ts,st.tl];USER=ctx.u==null?-1:ctx.u;TEACH=ctx.t||null;PARENT=ctx.p==null?-1:ctx.p;if(pre)pre();let h='';
 try{const tabs=nav().map(t=>'<a class="'+(t[0]===ctx.v?'on':'')+'">'+t[1]+'</a>').join('');const lg=document.querySelector('header.top .logo');const nm=USER>=0?(STUD[USER][0].split(' ')[1]):TEACH?TEACH.name.split(' ')[0]:PARENT>=0?'Родитель':'Войти';
  h='<header class="top"><div class="wrap"><div class="bar">'+(lg?lg.outerHTML:'')+'<div class="tools"><span class="btn sq">A−</span><span class="btn sq">A+</span><span class="btn sq">☾</span><span class="btn'+(nm!=='Войти'?' me':'')+'">'+esc(nm)+'</span></div></div><nav class="tabs">'+tabs+'</nav></div></header>'+fn()}catch(e){h='<div class="empty">—</div>'}
 [USER,TEACH,PARENT,st.sm,st.cf,st.ts,st.tl]=sv;return h.replace(/ id="[^"]*"/g,'').replace(/<(button|a) /g,'<$1 tabindex="-1" ')}
function pzMock(html,w,h,vw,top){return '<div class="pz-scr" style="width:'+w+'px;height:'+h+'px"><div class="pz-zoom" style="width:'+vw+'px;transform:scale('+(w/vw)+');margin-top:-'+(top||0)+'px">'+html+'</div></div>'}
function pzLaptop(html,x,y,w,h,vw,top){return '<div class="pz-lap" style="left:'+x+'px;top:'+y+'px;width:'+(w+28)+'px"><div class="lid">'+pzMock(html,w,h,vw,top)+'</div><div class="base"></div></div>'}
function pzTablet(html,x,y,w,h,vw,top,rot){return '<div class="pz-tab" style="left:'+x+'px;top:'+y+'px;'+(rot?'transform:rotate('+rot+'deg)':'')+'">'+pzMock(html,w,h,vw,top)+'</div>'}

function pzSlides(){
 const logo=(document.querySelector('header.top .logo img')||{}).src||'';
 const name=esc(PZNAME());
 const nS=STUD.length,nSub=SUBJ.length,nT=ACC.teachers.length-1,nP=PHYS.length;
 const best=ALLS().sort((a,b)=>b.overall-a.overall)[0].i;
 const num=k=>'<div class="pz-n">'+k+' / '+PZ.n+'</div>';
 const brand='<div class="pz-brand"><img src="'+logo+'" alt="">Электронный журнал 26-DCPS-02</div>';
 const S=[];
 // 1 cover
 S.push('<section class="pz-slide">'+pzRays(1010,330,150,330,64,.22,'pz-spin')+'<div class="pz-glow" style="width:420px;height:420px;left:800px;top:120px;background:#3b8cff"></div>'+
  '<div style="position:absolute;left:870px;top:190px;width:280px;height:280px;border-radius:64px;background:#fff;display:grid;place-items:center;box-shadow:0 40px 80px -24px rgba(0,0,0,.6)" class="pz-pop"><img src="'+logo+'" alt="Эмблема Digital College" width="236" height="236"></div>'+
  '<div class="pz-pad" style="right:500px"><div class="pz-k">Демо-день</div><h1 class="pz-h" style="font-size:64px">Электронный журнал <span class="pz-hl">26-DCPS-02</span></h1><p class="pz-p" style="margin-top:26px">Оценки, посещаемость и материалы группы в одном месте — для студентов, преподавателей и родителей.</p></div>'+
  '<div style="position:absolute;left:72px;bottom:58px"><div style="font:800 34px/1.1 Unbounded,sans-serif" contenteditable="true" spellcheck="false" data-pzname title="Нажмите, чтобы изменить имя">'+name+'</div><div style="font-size:26px;opacity:.75;margin-top:12px">26-DCPS-02 · Демо-день · Digital College · 2026</div></div></section>');
 // 2 problem
 const bub=(t,x,y,r,d)=>'<div class="pz-up '+d+'" style="position:absolute;left:'+x+'px;top:'+y+'px;transform:rotate('+r+'deg)"><div style="background:#fff;color:#0b2446;border-radius:28px 28px 28px 6px;padding:20px 28px;font:800 30px/1.1 Manrope,sans-serif;box-shadow:0 24px 40px -18px rgba(0,0,0,.6);white-space:nowrap">'+t+'</div></div>';
 S.push('<section class="pz-slide dk"><div class="pz-pad" style="right:600px"><div class="pz-k">Проблема</div><h2 class="pz-h">Пропустил пару — и потерялся</h2><p class="pz-p" style="margin-top:30px">Представьте студента, который заболел на два дня. Что было на парах? Что задали и к какому сроку?</p></div>'+
  '<div style="position:absolute;left:780px;top:170px;width:330px;height:330px;border-radius:50%;background:radial-gradient(circle,#1d4f8f,#0b2446 70%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.12)"></div><div style="position:absolute;left:880px;top:236px;font:800 190px/1 Unbounded,sans-serif;color:#facc15" class="pz-pop">?</div>'+
  bub('Какая была тема?',690,90,-4,'pz-d1')+bub('Что задали?',1010,190,5,'pz-d2')+bub('Когда сдавать?',660,470,3,'pz-d3')+bub('Сколько у меня баллов?',860,560,-3,'pz-d4')+num(2)+'</section>');
 // 3 who
 const card=(ic,c,t,d,cl)=>'<div class="pz-card '+(cl||'')+'"><div class="pz-ic" style="--c:'+c+'">'+pzI(ic)+'</div><b>'+t+'</b><span>'+d+'</span></div>';
 S.push('<section class="pz-slide lt"><div class="pz-pad"><div class="pz-k">Для кого</div><h2 class="pz-h">Три роли — один журнал</h2><div class="pz-row" style="grid-template-columns:repeat(3,1fr);margin-top:56px">'+
  card('user','#00579f','Студент','Свои баллы, оценка по каждому предмету, долги и дедлайны.','pz-up pz-d1')+card('teach','#0d9488','Преподаватель','Посещаемость и баллы прямо в клетках журнала.','pz-up pz-d2')+card('heart','#ea580c','Родитель','Учёба своего ребёнка по личному коду.','pz-up pz-d3')+'</div></div>'+num(3)+'</section>');
 // 4 scattered
 const isl=(ic,t,x,y,c)=>'<div class="pz-card" style="position:absolute;left:'+x+'px;top:'+y+'px;display:flex;align-items:center;gap:18px;padding:20px 26px"><div class="pz-ic" style="--c:'+c+';width:60px;height:60px">'+pzI(ic,32)+'</div><b style="margin:0;font-size:28px">'+t+'</b></div>';
 S.push('<section class="pz-slide"><svg style="position:absolute;left:640px;top:120px" width="560" height="560" aria-hidden="true"><g stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-dasharray="8 10" fill="none"><path d="M120 60 Q 280 200 280 250"/><path d="M460 90 Q 300 180 280 250"/><path d="M170 470 Q 220 320 280 250"/><path d="M420 360 Q 330 300 280 250"/></g></svg>'+
  '<div style="position:absolute;left:870px;top:320px;width:100px;height:100px;border-radius:50%;background:#facc15;color:#0b2446;display:grid;place-items:center;font:800 56px/1 Unbounded,sans-serif;box-shadow:0 0 0 16px rgba(250,204,21,.18)">?</div>'+
  isl('cal','Расписание',600,110,'#2563eb')+isl('star','Оценки',975,170,'#16a34a')+isl('file','Задания',940,470,'#ca8a04')+isl('eye','Посещаемость',600,580,'#0d9488')+
  '<div class="pz-pad" style="right:680px"><div class="pz-k">Как бывает сейчас</div><h2 class="pz-h">Всё нужное — в разных местах</h2><p class="pz-p" style="margin-top:30px">Чтобы понять, как у тебя дела, приходится собирать картину по кусочкам.</p></div>'+num(4)+'</section>');
 // 5 idea
 const node=(t,x,y,c,ic)=>'<div style="position:absolute;left:'+x+'px;top:'+y+'px;display:flex;align-items:center;gap:14px;background:#fff;color:#0b1b33;border-radius:999px;padding:12px 24px 12px 12px;font:800 26px/1 Manrope,sans-serif;box-shadow:0 18px 34px -18px rgba(0,40,100,.45)"><span class="pz-ic" style="--c:'+c+';width:52px;height:52px;border-radius:50%">'+pzI(ic,28)+'</span>'+t+'</div>';
 S.push('<section class="pz-slide lt"><div class="pz-pad" style="right:640px"><div class="pz-k">Моя идея</div><h2 class="pz-h">Одно место для всей группы</h2><p class="pz-p" style="margin-top:30px">Расписание, журнал, материалы и кабинеты — в одном сайте. Каждый входит под своей ролью и видит только своё.</p></div>'+
  '<svg style="position:absolute;left:660px;top:80px" width="560" height="560" aria-hidden="true"><circle cx="280" cy="280" r="215" fill="none" stroke="#c7d6ea" stroke-width="3" stroke-dasharray="6 10"/><circle cx="280" cy="280" r="130" fill="#e3edf9"/></svg>'+
  '<div style="position:absolute;left:860px;top:280px;width:160px;height:160px;border-radius:44px;background:#fff;display:grid;place-items:center;box-shadow:0 30px 60px -20px rgba(0,40,100,.45)"><img src="'+logo+'" width="132" height="132" alt=""></div>'+
  node('Расписание',700,90,'#2563eb','cal')+node('Журнал',1010,170,'#16a34a','grid')+node('Материалы',1000,560,'#ca8a04','book')+node('Кабинеты',690,560,'#ea580c','user')+num(5)+'</section>');
 // 6 principles
 const pr=(n,t,d,c)=>'<div class="pz-card" style="display:grid;grid-template-columns:90px 1fr;gap:24px;align-items:center;padding:26px 32px"><div style="font:800 72px/1 Unbounded,sans-serif;color:'+c+'">'+n+'</div><div><b style="margin:0 0 6px">'+t+'</b><span>'+d+'</span></div></div>';
 S.push('<section class="pz-slide">'+pzRays(1180,80,60,260,48,.14)+'<div class="pz-pad"><div class="pz-k">Принципы</div><h2 class="pz-h">Три правила приложения</h2><div class="pz-row" style="margin-top:40px;width:900px">'+
  pr('1','Понятно сразу','Главное видно на первом экране, без поиска по меню.','#facc15')+pr('2','Каждому своё','Вход по ролям и личным кодам: чужие оценки не видны.','#7db3ff')+pr('3','Учиться — весело','Уровни, достижения, челлендж недели и настроение группы.','#4ade80')+'</div></div>'+num(6)+'</section>');
 // 7 meet
 S.push('<section class="pz-slide dk">'+pzRays(640,300,170,520,96,.16,'pz-spin')+'<div class="pz-glow" style="width:520px;height:520px;left:380px;top:40px;background:#2f7ff0;opacity:.45"></div>'+
  '<div class="pz-pop" style="position:absolute;left:510px;top:110px;width:260px;height:260px;border-radius:64px;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 14px rgba(255,255,255,.08),0 50px 90px -30px rgba(0,0,0,.8)"><img src="'+logo+'" width="220" height="220" alt="Эмблема Digital College"></div>'+
  '<div class="pz-up pz-d2" style="position:absolute;left:0;right:0;top:420px;text-align:center"><div class="pz-k" style="justify-content:center">Знакомьтесь</div><h2 class="pz-h" style="font-size:66px">Электронный журнал <span class="pz-hl">26-DCPS-02</span></h2><p class="pz-p" style="margin:22px auto 0;text-align:center;max-width:none">Вся учёба группы — на одном экране.</p></div>'+num(7)+'</section>');
 // 8 how it works
 const step=(n,t,d,ic,c)=>'<div class="pz-step pz-card"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div class="pz-num">'+n+'</div><div class="pz-ic" style="--c:'+c+'">'+pzI(ic)+'</div></div><b>'+t+'</b><span>'+d+'</span></div>';
 const arr='<div class="pz-arrow" style="display:grid;place-items:center;color:#00579f">'+pzI('arrow',48)+'</div>';
 S.push('<section class="pz-slide lt"><div class="pz-pad"><div class="pz-k">Как это работает</div><h2 class="pz-h">Три шага до своей информации</h2><div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr;gap:10px;margin-top:50px;align-items:stretch">'+
  step('1','Войти','Студент и родитель — по коду, преподаватель — по логину.','lock','#00579f')+arr+step('2','Увидеть своё','Расписание, баллы, долги и дедлайны.','eye','#0d9488')+arr+step('3','Действовать','Сдать задание, поставить балл, похвалить ребёнка.','bolt','#ea580c')+'</div></div>'+num(8)+'</section>');
 // 9 main screen
 const home=pzSnap(()=>V.home(),{v:'home'});
 const call=(n,t,x,y)=>'<div class="pz-call" style="left:'+x+'px;top:'+y+'px"><em>'+n+'</em><span>'+t+'</span></div>';
 S.push('<section class="pz-slide"><div class="pz-glow" style="width:600px;height:400px;left:60px;top:220px;background:#3b8cff;opacity:.35"></div><div class="pz-pad" style="bottom:auto"><div class="pz-k">Главный экран</div><h2 class="pz-h" style="font-size:56px">Всё важное с первого взгляда</h2></div>'+
  pzLaptop(home,92,226,700,404,1280,0)+call('1','Что идёт сейчас и что дальше',870,250)+call('2','Средний балл и посещаемость группы',870,360)+call('3','Доска почёта и настроение дня',870,470)+call('4','Вход для каждой роли',870,580)+num(9)+'</section>');
 // 10 student
 const me=pzSnap(()=>V.me(),{v:'me',u:best});
 const pt=(ic,t,c)=>'<div style="display:flex;gap:20px;align-items:center;margin-bottom:22px"><div class="pz-ic" style="--c:'+c+';width:64px;height:64px;flex:none">'+pzI(ic,34)+'</div><span style="font-size:28px;line-height:1.25">'+t+'</span></div>';
 S.push('<section class="pz-slide lt"><div class="pz-pad" style="right:640px"><div class="pz-k">Возможность 1</div><h2 class="pz-h">Кабинет студента</h2><div style="margin-top:40px">'+pt('star','Общий процент и оценка по каждому предмету','#00579f')+pt('cal','Дедлайны и трекер предметов','#ca8a04')+pt('bolt','Уровни, достижения и челлендж недели','#16a34a')+'</div></div>'+
  pzTablet(me,690,96,500,500,1100,0,2)+num(10)+'</section>');
 // 11 teacher
 const P0=PAST.filter(x=>x.s==='Физика');const tch=ACC.teachers.find(t=>t.subj.includes('Физика'));
 const tv=pzSnap(()=>teacherView(),{v:'teacher',t:tch},()=>{st.ts='Физика';st.tl=P0.length?P0[P0.length-1].id:''});
 S.push('<section class="pz-slide dk"><div class="pz-pad" style="bottom:auto"><div class="pz-k">Возможность 2</div><h2 class="pz-h" style="font-size:56px">Кабинет преподавателя</h2></div>'+
  pzLaptop(tv,72,206,760,420,1280,360)+
  '<div style="position:absolute;left:910px;top:200px;width:310px;display:grid;gap:18px">'+['«Был» или «Н» и балл в один клик','Карточка ученика со всей историей','Меняет только свои предметы'].map((t,k)=>'<div class="pz-card pz-up pz-d'+(k+1)+'" style="padding:22px 24px"><span style="opacity:1;font-weight:700">'+t+'</span></div>').join('')+'</div>'+num(11)+'</section>');
 // 12 AI
 const flow=(lab,t,ic,c,cl)=>'<div class="pz-card '+cl+'" style="padding:28px"><div style="display:flex;align-items:center;gap:16px"><div class="pz-ic" style="--c:'+c+';width:64px;height:64px">'+pzI(ic,34)+'</div><div style="font:800 26px/1 Manrope,sans-serif;color:#facc15">'+lab+'</div></div><span style="margin-top:18px;font-size:28px;opacity:1">'+t+'</span></div>';
 const ar2='<div style="display:grid;place-items:center;color:#facc15">'+pzI('arrow',52)+'</div>';
 S.push('<section class="pz-slide">'+pzRays(640,700,80,420,72,.1)+'<div class="pz-pad"><div class="pz-k">Сила ИИ</div><h2 class="pz-h">ИИ — мой соавтор</h2><div style="display:grid;grid-template-columns:1fr 64px 1fr 64px 1fr;gap:8px;margin-top:46px">'+
  flow('Я ввёл','Задачу словами, фото ведомости, ссылку на расписание','chat','#2563eb','pz-up pz-d1')+ar2+flow('ИИ сделал','Написал код, разобрал расписание, создал лекции и тестовые данные','code','#9333ea','pz-up pz-d2')+ar2+flow('Я получил','Готовый сайт с кабинетами для трёх ролей','check','#16a34a','pz-up pz-d3')+'</div>'+
  '<p style="margin:34px 0 0;font-size:26px;opacity:.75">Советы в кабинетах считаются по понятным правилам из оценок.</p></div>'+num(12)+'</section>');
 // 13 demo
 S.push('<section class="pz-slide dk">'+pzRays(640,360,200,640,120,.1,'pz-spin')+'<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="pz-pop" style="font:800 250px/1 Unbounded,sans-serif;letter-spacing:-.03em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.35)">ДЕМО</div><div class="pz-up pz-d2" style="font:700 40px/1.2 Manrope,sans-serif;margin-top:20px;display:inline-flex;align-items:center;gap:18px"><span style="width:20px;height:20px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 10px rgba(239,68,68,.25)"></span>Сейчас покажу вживую</div></div></div>'+num(13)+'</section>');
 // 14 before after
 const ba=(t,a,b)=>'<div style="display:grid;grid-template-columns:230px 1fr 1fr;gap:20px;align-items:center;padding:20px 0;border-bottom:1px solid #d5e0ee"><b style="font:800 26px/1.2 Manrope,sans-serif">'+t+'</b><span style="font-size:26px;color:#8a3b3b;display:flex;gap:12px;align-items:center"><i style="font-style:normal;font-weight:800">✕</i>'+a+'</span><span style="font-size:26px;color:#0f6b3a;font-weight:700;display:flex;gap:12px;align-items:center"><i style="font-style:normal">✓</i>'+b+'</span></div>';
 S.push('<section class="pz-slide lt"><div class="pz-pad"><div class="pz-k">Было → стало</div><h2 class="pz-h">Без журнала и с ним</h2><div style="margin-top:30px"><div style="display:grid;grid-template-columns:230px 1fr 1fr;gap:20px;font:800 26px/1 Manrope,sans-serif;color:#61677a;padding-bottom:6px"><span></span><span>Без приложения</span><span style="color:#00579f">С журналом</span></div>'+
  ba('Пропустил пару','Спрашиваешь у одногруппников','Лекция и задание у даты')+ba('Оценки','Узнаёшь, когда спросишь','Процент и оценка в кабинете')+ba('Родители','Узнают на собрании','Календарь посещаемости по коду')+'</div></div>'+num(14)+'</section>');
 // 15 how built
 const ver=['Журнал','Лендинг','Курс','Входы','Родители','Логотип'];
 const tech=[['code','HTML, CSS, JavaScript'],['lock','Вход по личным кодам'],['phone','Работает в браузере'],['db','Готовая схема сервера']];
 S.push('<section class="pz-slide"><div class="pz-pad"><div class="pz-k">Как сделано</div><h2 class="pz-h">Собрано диалогом с ИИ</h2><p class="pz-p" style="margin-top:22px;max-width:none">Код написал ИИ-ассистент по моим запросам. Моя часть — идея, требования, проверка каждой версии и исправления.</p>'+
  '<div style="display:flex;align-items:center;gap:10px;margin-top:34px">'+ver.map((v,k)=>'<span class="pz-chip" style="--c:'+['#facc15','#7db3ff','#4ade80','#f97316','#f472b6','#fff'][k]+'"><i></i>'+v+'</span>').join('<span style="opacity:.5">'+pzI('arrow',24)+'</span>')+'</div>'+
  '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:40px">'+tech.map(t=>'<div class="pz-card" style="padding:22px;display:flex;gap:14px;align-items:center"><div class="pz-ic" style="--c:#00579f;width:56px;height:56px;flex:none">'+pzI(t[0],30)+'</div><span style="opacity:1;font-weight:700;font-size:26px">'+t[1]+'</span></div>').join('')+'</div></div>'+num(15)+'</section>');
 // 16 final
 const nx=(n,t)=>'<div style="display:flex;gap:18px;align-items:flex-start;margin-bottom:24px"><span style="flex:none;width:52px;height:52px;border-radius:50%;background:#facc15;color:#0b2446;display:grid;place-items:center;font:800 26px/1 Unbounded,sans-serif">'+n+'</span><span style="font-size:28px;line-height:1.25">'+t+'</span></div>';
 S.push('<section class="pz-slide dk">'+pzRays(960,360,140,470,80,.13,'pz-spin')+'<div class="pz-pad" style="right:640px"><div class="pz-k">Что дальше</div>'+nx('1','Сервер: оценки защищены и видны каждому по роли')+nx('2','Преподаватели ведут журнал и загружают материалы')+nx('3','Другие группы курса — их расписание уже есть')+'</div>'+
  '<div style="position:absolute;left:700px;top:150px;width:520px;text-align:center"><div class="pz-pop" style="width:150px;height:150px;margin:0 auto 26px;border-radius:40px;background:#fff;display:grid;place-items:center"><img src="'+logo+'" width="124" height="124" alt=""></div><div class="pz-h" style="font-size:72px">Спасибо!</div><div class="pz-h pz-hl" style="font-size:60px;margin-top:6px">Вопросы?</div><div style="font-size:26px;margin-top:26px;opacity:.85">Электронный журнал 26-DCPS-02<br><b data-pzname2>'+name+'</b></div></div>'+num(16)+'</section>');
 return S.join('');
}
function pzFit(){const d=document.querySelector('#pitch .pz-deck');if(!d)return;const s=Math.min(innerWidth/1280,(innerHeight-64)/720);d.style.transform='scale('+s+')'}
function pzGo(i){PZ.i=Math.max(0,Math.min(PZ.n-1,i));document.querySelectorAll('#pitch .pz-slide').forEach((s,k)=>s.classList.toggle('on',k===PZ.i));const c=document.querySelector('#pitch .ct');if(c)c.textContent=(PZ.i+1)+' / '+PZ.n}
function openPitch(){let p=$('pitch');if(!p){p=document.createElement('div');p.id='pitch';document.body.appendChild(p)}
 p.innerHTML='<div class="pz-stage"><div class="pz-deck">'+pzSlides()+'</div></div><div class="pz-toast" id="pztoast">Если окно печати не открылось, откройте сайт в отдельной вкладке браузера, зайдите в «Презентацию» и нажмите Cmd+P (Ctrl+P).</div><div class="pz-ui"><button data-pz="back">← В приложение</button><button data-pz="prev" aria-label="Предыдущий слайд">‹</button><span class="ct"></span><button data-pz="next" aria-label="Следующий слайд">›</button><button data-pz="fs">Полный экран</button><button data-pz="pdf" class="pri">Скачать PDF</button></div>';
 document.body.classList.add('pz-on');pzFit();pzGo(PZ.i);
 p.querySelectorAll('[data-pzname]').forEach(e=>e.addEventListener('input',()=>{const v=e.textContent.trim();try{localStorage.setItem('dc02-pitch-name',v)}catch(x){}p.querySelectorAll('[data-pzname2]').forEach(z=>z.textContent=v)}))}
function closePitch(){document.body.classList.remove('pz-on');const p=$('pitch');if(p)p.innerHTML=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pz]');if(!b)return;const a=b.dataset.pz;
 if(a==='back')location.hash='home';if(a==='prev')pzGo(PZ.i-1);if(a==='next')pzGo(PZ.i+1);
 if(a==='fs'){try{document.fullscreenElement?document.exitFullscreen():$('pitch').requestFullscreen().catch(()=>{})}catch(x){}}
 if(a==='pdf'){const t=$('pztoast');if(t){t.style.display='block';setTimeout(()=>t.style.display='none',7000)}try{window.print()}catch(x){}}});
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('pz-on'))return;if(e.target.isContentEditable)return;
 if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();pzGo(PZ.i+1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();pzGo(PZ.i-1)}if(e.key==='Home')pzGo(0);if(e.key==='End')pzGo(PZ.n-1);if(e.key==='Escape'&&!document.fullscreenElement)location.hash='home'});
window.addEventListener('resize',pzFit);
