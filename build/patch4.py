import re
p='template.html';h=open(p).read()
def R(a,b,cnt=1):
    global h
    n=h.count(a)
    assert n==cnt,(n,a[:80])
    h=h.replace(a,b)
def RL(start,end,new):
    """replace from line starting with start up to (not incl) line starting with end"""
    global h
    i=h.index(start);j=h.index(end,i+1);h=h[:i]+new+h[j:]

# nav static -> dynamic
i=h.index('<nav class="tabs" id="tabs">');j=h.index('</nav>',i)
h=h[:i]+'<nav class="tabs" id="tabs">'+h[j:]

# auth/edit state
R("let USER=LS.get('dc02-user',-1);if(!(USER>=0&&USER<STUD.length))USER=-1;","""const ACC=__ACC__;
let AUTH=LS.get('dc02-auth',null);try{localStorage.removeItem('dc02-user')}catch(e){}
let USER=-1,TEACH=null;
function applyAuth(){USER=-1;TEACH=null;if(AUTH&&AUTH.r==='s'&&AUTH.i>=0&&AUTH.i<STUD.length)USER=AUTH.i;if(AUTH&&AUTH.r==='t')TEACH=ACC.teachers.find(t=>t.login===AUTH.l)||null;if(!TEACH&&USER<0)AUTH=null}
applyAuth();
let EDIT=LS.get('dc02-edits',{});
function applyEdits(){for(const k in EDIT){const [si,id]=k.split('|');const o=REC[+si]&&REC[+si][id];if(!o)continue;const e=EDIT[k];o.a=e.a;o.s=e.s==null?(e.a==='n'?0:o.s):e.s;o.made=e.a==='n'&&o.s>0;o.ed=1}}
applyEdits();
const canT=s=>!!TEACH&&(TEACH.subj.includes('*')||TEACH.subj.includes(s));
function setEdit(si,id,a,s){const x=ALL.find(z=>z.id===id);const o=REC[si][id];const e={a:a||o.a,s:s===undefined?(x.graded?o.s:null):s};if(x.graded&&e.s!=null)e.s=Math.max(0,Math.min(100,Math.round(e.s)));EDIT[si+'|'+id]=e;LS.set('dc02-edits',EDIT);applyEdits()}""")

# router
R("""const st={w:curWeek(),subj:'Математика',cs:'Физика',cf:'past'};""","""const st={w:curWeek(),subj:'Математика',cs:'Физика',cf:'past',sm:null,dd:null,hl:'',ts:'',tl:'',lt:'s'};
function nav(){const t=[['home','Главная'],['schedule','Расписание'],['subjects','Предметы'],['course','Лекции и задания']];if(USER>=0)t.push(['me','Мой кабинет']);if(TEACH){t.push(['teacher','Кабинет преподавателя']);t.push(['journal','Журнал'])}return t}""")
R("""document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
 $('login').textContent=USER>=0?STUD[USER][0].split(' ')[1]||STUD[USER][0]:'Войти';$('login').classList.toggle('me',USER>=0);""","""$('tabs').innerHTML=nav().map(t=>'<a href="#'+t[0]+'" class="'+(t[0]===v?'on':'')+'">'+t[1]+'</a>').join('');
 $('login').textContent=USER>=0?(STUD[USER][0].split(' ')[1]||STUD[USER][0]):TEACH?TEACH.name.split(' ')[0]:'Войти';$('login').classList.toggle('me',USER>=0||!!TEACH);""")

# home tweaks
R("""(USER>=0?'<a class="btn lite" href="#me">Мой кабинет</a>':'<button class="btn lite" data-act="login">Войти в кабинет</button>')""","""(USER>=0?'<a class="btn lite" href="#me">Мой кабинет</a>':TEACH?'<a class="btn lite" href="#teacher">Кабинет преподавателя</a>':'<button class="btn lite" data-act="login">Войти</button>')""")
R("""'<main class="wrap"><div class="grid g3">'+[['#schedule'""","""'<main class="wrap">'+nowBar()+'<div class="grid g3">'+[['#schedule'""")
R("""['#journal','file','--srop','Журнал','Баллы и пропуски всех студентов по каждому предмету и дате.'],['#me','user','--fiz','Мой кабинет','Вход для студента: свои оценки, долги, отметки о сдаче и достижения.']]""","""['#me','user','--fiz','Кабинет студента','Вход по личному коду: свои оценки, дедлайны, трекер предметов и достижения.'],['#teacher','file','--srop','Для преподавателей','Отдельный вход: журнал, отметки посещаемости, баллы и материалы.']]""")
R("""ranked.slice(3).map((s,k)=>""","""(TEACH?ranked.slice(3):[]).map((s,k)=>""")
R("""'<p class="mut xs" style="margin-top:.8rem">Шкала: 90–100% — «5», 70–89% — «4», 50–69% — «3», 0–49% — «2».</p></div>'+
 '<div><div class="card"><h2>Настроение""","""(TEACH?'':'<p class="mut sm">Полный рейтинг и журнал видят только преподаватели. Свои баллы — в кабинете студента.</p>')+'<p class="mut xs" style="margin-top:.8rem">Шкала: 90–100% — «5», 70–89% — «4», 50–69% — «3», 0–49% — «2».</p></div>'+
 '<div><div class="card"><h2>Настроение""")

# schedule replace
RL("schedule(){","subjects(){","""schedule(){
 const L=ALL.filter(x=>x.wk===st.w);const tc={};L.forEach(x=>tc[x.ty]=(tc[x.ty]||0)+1);
 const mode=st.sm||(matchMedia('(max-width:760px)').matches?'day':'grid');
 let ctrl='<div class="ctrl"><button class="btn sq" data-act="wp" '+(st.w<=1?'disabled':'')+' aria-label="Предыдущая неделя">‹</button><select id="wsel" aria-label="Неделя">'+Array.from({length:WEEKS},(_,i)=>'<option value="'+(i+1)+'"'+(i+1==st.w?' selected':'')+'>Неделя '+(i+1)+' · '+fd(wd(i+1,0))+' – '+fd(wd(i+1,5))+'</option>').join('')+'</select><button class="btn sq" data-act="wn" '+(st.w>=WEEKS?'disabled':'')+' aria-label="Следующая неделя">›</button><button class="btn pri" data-act="wt">Сегодня</button>'+
  '<div class="seg" role="group" aria-label="Вид">'+[['grid','Сетка недели'],['day','По дням']].map(m=>'<button data-sm="'+m[0]+'" class="'+(mode===m[0]?'on':'')+'">'+m[1]+'</button>').join('')+'</div>'+
  '<select id="shl" aria-label="Выделить предмет"><option value="">Все предметы</option>'+SUBJ.map(s=>'<option'+(s===st.hl?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select></div>';
 let body='';
 if(mode==='grid'){const used=SLOT.filter(s=>L.some(x=>x.p===s[0]));
  body='<div class="card scroll" style="padding:.5rem"><table class="sg"><thead><tr><th class="n">Пара</th>'+[0,1,2,3,4,5].map(d=>{const dt=wd(st.w,d),t=same(dt,TODAY);return '<th class="'+(t?'td':'')+'"><span class="mut">'+DN[d]+'</span><br><b style="color:var(--ink);font-size:.9rem">'+fd(dt)+(t?' · сегодня':'')+'</b></th>'}).join('')+'</tr></thead><tbody>'+
  (used.length?used.map(s=>'<tr><td class="n"><b>'+s[0]+' пара</b><br><span class="mut xs">'+s[1]+'–'+s[2]+'</span></td>'+[0,1,2,3,4,5].map(d=>{const x=L.find(z=>z.d===d&&z.p===s[0]);return '<td class="'+(same(wd(st.w,d),TODAY)?'td':'')+'">'+(x?slot(x):'')+'</td>'}).join('')+'</tr>').join(''):'<tr><td colspan="7" class="empty">На этой неделе пар нет</td></tr>')+'</tbody></table></div>';}
 else{const dd=st.dd!=null?st.dd:(st.w===curWeek()?Math.min(5,(TODAY.getDay()+6)%7):0);
  body='<div class="chips">'+[0,1,2,3,4,5].map(d=>{const dt=wd(st.w,d),n=L.filter(x=>x.d===d).length;return '<button class="chip'+(d===dd?' on':'')+'" data-dd="'+d+'">'+DN[d].slice(0,2)+', '+fd(dt)+(n?' · '+n:'')+(same(dt,TODAY)?' · сегодня':'')+'</button>'}).join('')+'</div>';
  const arr=L.filter(x=>x.d===dd&&(!st.hl||x.s===st.hl)).sort((a,b)=>a.p-b.p);
  body+='<div style="max-width:46rem">'+(arr.length?'<p class="mut sm">'+DN[dd]+': '+pl(arr.length,['пара','пары','пар'])+', с '+arr[0].t[0]+' до '+arr[arr.length-1].t[1]+'</p>'+arr.map((x,k)=>{let gap='';if(k){const g=mins(x.t[0])-mins(arr[k-1].t[1]);gap='<div class="gap">'+(g>=30?'Большой перерыв · '+g+' мин':'Перемена · '+g+' мин')+'</div>'}return gap+lesCard(x,USER)}).join(''):'<div class="empty">В этот день пар нет. Отдыхаем!</div>')+'</div>';}
 return '<main class="wrap">'+ptitle('Расписание','Неделя '+st.w+' из '+WEEKS+', '+(st.w%2?'нечётная':'чётная')+' · '+fd(wd(st.w,0))+' – '+fd(wd(st.w,5))+' · '+pl(L.length,['пара','пары','пар']))+(st.w===curWeek()?nowBar():'')+ctrl+
 '<div class="legend" style="margin-bottom:1rem">'+Object.keys(tc).map(t=>'<span style="--c:var('+TC[t]+')"><i></i>'+t+' · '+tc[t]+'</span>').join('')+'</div>'+body+'<p class="mut xs" style="margin-top:.8rem">Нажмите на пару, чтобы открыть тему, лекцию и задание.'+(USER>=0?' На прошедших парах видны ваши отметки.':'')+'</p></main>';
},
""")

# journal gate + teacher cells
R("""journal(){
 const L=PAST.filter(x=>x.s===st.subj).reverse();""","""journal(){
 if(!TEACH)return gate('t');
 const subs=TEACH.subj.includes('*')?SUBJ:TEACH.subj;if(!subs.includes(st.subj))st.subj=subs[0];
 const L=PAST.filter(x=>x.s===st.subj).reverse();""")
R("""SUBJ.map(s=>'<option'+(s===st.subj?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select><span class="mut sm">'""","""subs.map(s=>'<option'+(s===st.subj?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select><span class="mut sm">Нажмите на дату, чтобы выставить отметки · '""")
R("""'<th><button class="dh" data-l="'+x.id+'" title=""","""'<th><button class="dh" data-tl="'+x.id+'" title=""")
R("""(i===USER?' <span class="pill gb4">вы</span>':'')""","""""")

# me: gate + extras
R("""if(USER<0)return '<main class="wrap" style="max-width:34rem">'+'<div class="card" style="margin-top:1rem"><h1 style="font-size:1.8rem">Вход в кабинет</h1><p class="mut">Выберите себя и введите код группы. В кабинете ваши оценки, долги, отметки о сдаче и достижения.</p>'+loginForm()+'</div></main>';""","""if(USER<0)return TEACH?'<main class="wrap"><div class="card"><h2>Вы вошли как преподаватель</h2><p>Кабинет студента открывается по личному коду студента.</p><a class="btn pri" href="#teacher">Кабинет преподавателя</a></div></main>':gate('s');""")
R("""'<section class="blk card"><h2>Достижения · '""","""'<section class="blk grid"><div class="card"><h2>Дедлайны</h2>'+deadlines(i)+'</div><div class="card"><h2>Челлендж недели</h2>'+challenge(i,S)+'</div></section>'+
 '<section class="blk"><h2>Трекер предметов</h2><div class="grid g3">'+tracker(i,S)+'</div></section>'+
 '<section class="blk card"><h2>Достижения · '""")

# course: material button only for teachers
R("""(compact?'':'<div class="btns" style="margin-top:.5rem"><button class="btn" data-add="'+x.id+'" style="min-height:2.3rem">+ Прикрепить материал</button></div>')""","""(compact||!canT(x.s)?'':'<div class="btns" style="margin-top:.5rem"><button class="btn" data-add="'+x.id+'" style="min-height:2.3rem">+ Прикрепить материал</button>'+(past?'<button class="btn" data-tl="'+x.id+'" style="min-height:2.3rem">Отметки в журнале</button>':'')+'</div>')""")
R("""else prog='<div class="tip">Войдите в кабинет, чтобы отмечать задания: «не начато», «в работе», «сдано».<span style="display:inline-block;margin-left:.6rem"><button class="btn pri" data-act="login" style="min-height:2.3rem">Войти</button></span></div>';""","""else if(!TEACH)prog='<div class="tip">Войдите по личному коду, чтобы отмечать задания: «не начато», «в работе», «сдано».<span style="display:inline-block;margin-left:.6rem"><button class="btn pri" data-act="login" style="min-height:2.3rem">Войти</button></span></div>';""")

# login replace
RL("function loginForm(){","/* dialogs */","""function loginForm(r){r=r||st.lt;st.lt=r;return '<div class="seg" style="display:flex;margin-bottom:1rem" role="tablist"><button style="flex:1" data-lt="s" class="'+(r==='s'?'on':'')+'">Я студент</button><button style="flex:1" data-lt="t" class="'+(r==='t'?'on':'')+'">Я преподаватель</button></div>'+(r==='s'?
 '<form id="flog" data-r="s"><label>Ваше ФИО<select id="lu" required><option value="">Выберите себя…</option>'+STUD.map((s,i)=>'<option value="'+i+'">'+esc(s[0])+'</option>').join('')+'</select></label><label>Личный код, 6 цифр<input type="password" id="lp" inputmode="numeric" autocomplete="off" maxlength="6" required></label><p class="mut xs" id="lerr">Код выдаёт куратор. Никому его не сообщайте. Забыли код — спросите куратора.</p><div class="btns"><button class="btn pri" type="submit">Войти</button></div></form>'
 :'<form id="flog" data-r="t"><label>Логин<input type="text" id="lu" autocomplete="username" autocapitalize="off" spellcheck="false" required></label><label>Пароль<input type="password" id="lp" autocomplete="current-password" required></label><p class="mut xs" id="lerr">Логин и пароль выдаёт администратор журнала.</p><div class="btns"><button class="btn pri" type="submit">Войти</button></div></form>')}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let FAIL=LS.get('dc02-fail',{n:0,t:0});
function bindLogin(){const f=$('flog');if(!f||f.dataset.b)return;f.dataset.b=1;f.onsubmit=async e=>{e.preventDefault();const err=$('lerr');const bad=m=>{err.textContent=m;err.style.color='var(--g2)'};
 if(FAIL.t>Date.now()){bad('Слишком много попыток. Подождите '+Math.ceil((FAIL.t-Date.now())/1000)+' с.');return}
 if(!(window.crypto&&crypto.subtle)){bad('Вход работает только по https. Откройте сайт по защищённой ссылке.');return}
 const r=f.dataset.r,u=$('lu').value.trim(),p=$('lp').value.trim();if(u===''||!p)return;let ok=false;
 if(r==='s'){ok=ACC.students[+u]===await sha('dc02:s'+u+':'+p);if(ok)AUTH={r:'s',i:+u}}
 else{const t=ACC.teachers.find(z=>z.login===u.toLowerCase());ok=!!t&&t.h===await sha('dc02:t'+t.login+':'+p);if(ok)AUTH={r:'t',l:t.login}}
 if(!ok){FAIL.n++;if(FAIL.n>=5)FAIL={n:0,t:Date.now()+60000};LS.set('dc02-fail',FAIL);bad(r==='s'?'Код не подходит. Проверьте ФИО и код.':'Неверный логин или пароль.');return}
 FAIL={n:0,t:0};LS.set('dc02-fail',FAIL);LS.set('dc02-auth',AUTH);applyAuth();if($('dlg').open)$('dlg').close();const dest=AUTH.r==='s'?'me':'teacher';if(location.hash==='#'+dest)route();else location.hash=dest;if(AUTH.r==='s')setTimeout(confetti,300)}}
function gate(r){return '<main class="wrap" style="max-width:34rem"><div class="card" style="margin-top:1rem"><h1 style="font-size:1.7rem">'+(r==='s'?'Вход для студента':'Раздел для преподавателей')+'</h1><p class="mut">'+(r==='s'?'Войдите по своему личному коду: увидите свои оценки, дедлайны, трекер предметов и достижения.':'Журнал и отметки доступны только преподавателям. Войдите по логину и паролю.')+'</p>'+loginForm(r)+'</div></main>'}

""")
R("""if(a==='logout'){USER=-1;LS.set('dc02-user',-1);location.hash='home'}}""","""if(a==='logout'){AUTH=null;LS.set('dc02-auth',null);applyAuth();location.hash='home'}
  if(a==='allp'){PAST.find(z=>z.id===st.tl)&&STUD.forEach((s,i)=>{if(REC[i][st.tl].a==='n')setEdit(i,st.tl,'p',undefined)});route()}}""")
R("""if(a==='login')openDlg('<h2 style="margin-top:.2rem">Вход в кабинет</h2>'+loginForm());""","""if(a==='login')openDlg('<h2 style="margin-top:.2rem">Вход</h2>'+loginForm());""")
R("""$('login').onclick=()=>{if(USER>=0)location.hash='me';else openDlg('<h2 style="margin-top:.2rem">Вход в кабинет</h2>'+loginForm())};""","""$('login').onclick=()=>{if(USER>=0)location.hash='me';else if(TEACH)location.hash='teacher';else openDlg('<h2 style="margin-top:.2rem">Вход</h2>'+loginForm())};""")
# extra click handlers
R(""" if(t=q('[data-add]')){openAdd(t.dataset.add);return}""",""" if(t=q('[data-add]')){openAdd(t.dataset.add);return}
 if(t=q('[data-lt]')){st.lt=t.dataset.lt;if($('dlg').open)openDlg('<h2 style="margin-top:.2rem">Вход</h2>'+loginForm(st.lt));else route();return}
 if(t=q('[data-sm]')){st.sm=t.dataset.sm;route();return}
 if(t=q('[data-dd]')){st.dd=+t.dataset.dd;route();return}
 if(t=q('[data-tl]')){const x=ALL.find(z=>z.id===t.dataset.tl);if(x&&TEACH){st.ts=x.s;st.tl=x.id;if($('dlg').open)$('dlg').close();if(location.hash==='#teacher')route();else location.hash='teacher'}return}
 if(t=q('[data-ea]')){const [si,v]=t.dataset.ea.split(':');setEdit(+si,st.tl,v,v==='n'?0:undefined);const y=scrollY;route();scrollTo(0,y);return}""")
R(""" if(a==='wp'){st.w--;route()}if(a==='wn'){st.w++;route()}if(a==='wt'){st.w=curWeek();route()}""",""" if(a==='wp'){st.w--;st.dd=null;route()}if(a==='wn'){st.w++;st.dd=null;route()}if(a==='wt'){st.w=curWeek();st.dd=null;route()}""")
R("""document.addEventListener('change',e=>{const t=e.target;if(t.id==='wsel'){st.w=+t.value;route()}""","""document.addEventListener('change',e=>{const t=e.target;if(t.id==='wsel'){st.w=+t.value;st.dd=null;route()}if(t.id==='shl'){st.hl=t.value;route()}if(t.id==='tsel'){st.ts=t.value;st.tl='';route()}if(t.id==='tlsel'){st.tl=t.value;route()}if(t.dataset.es!==undefined){const v=t.value.trim();setEdit(+t.dataset.es,st.tl,undefined,v===''?null:+v);const y=scrollY;route();scrollTo(0,y)}""")
R("""window.addEventListener('hashchange',()=>{route();scrollTo(0,0)});""","""window.addEventListener('hashchange',()=>{route();scrollTo(0,0)});
setInterval(()=>{const e=$('nowbar');if(e)e.outerHTML=nowBar()},30000);""")
# openL for teacher
R("""'+courseItem(x)+'<div class="btns"><button class="btn pri" data-course=""","""'+courseItem(x)+'<div class="btns">'+(canT(x.s)&&x.date<=TODAY?'<button class="btn pri" data-tl="'+x.id+'">Выставить отметки</button>':'')+'<button class="btn'+(canT(x.s)?'':' pri')+'" data-course=""")

# new functions + teacher view, inserted before "function courseItem"
NEW=open('new4.js').read()
R("function courseItem(x,compact){",NEW+"\nfunction courseItem(x,compact){")
R("""\nme(){\n""","""\nteacher(){return teacherView()},\nme(){\n""")

# CSS
R("footer{background:var(--band2)","""/* v4 */
.seg button.on:not([data-s]){background:var(--ac2);color:var(--ac)}
.sg{table-layout:fixed;min-width:60rem;font-size:.85rem}
.sg th,.sg td{white-space:normal;vertical-align:top;padding:.35rem;text-align:left}
.sg th{text-align:center;font-weight:600}
.sg td.n,.sg th.n{width:6.6rem}
.sg .td{background:var(--ac2)}
.sl{display:flex;flex-direction:column;gap:.15rem;width:100%;min-height:4.8rem;text-align:left;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 11%,var(--card));border-radius:.6rem;padding:.45rem .55rem;cursor:pointer;font:inherit;color:inherit}
.sl:hover{outline:2px solid var(--c)}
.sl b{font-size:.84rem;line-height:1.2}.sl span{font-size:.72rem;color:var(--mut);line-height:1.25}
.sl .ty{color:var(--c);font-weight:800}
.sl.dim{opacity:.22}
.gap{font-size:.78rem;color:var(--mut);text-align:center;margin:.1rem 0 .5rem;font-weight:700}
.nowbar{display:grid;gap:.8rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));align-items:center;margin-bottom:1.2rem;border-left:4px solid var(--g5)}
.nowbar .k{font-size:.75rem;font-weight:800;color:var(--mut);text-transform:none}
.dl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.6rem;align-items:center;padding:.55rem 0;border-bottom:1px solid var(--bd);text-align:left;width:100%;background:none;border-left:0;border-right:0;border-top:0;font:inherit;color:inherit;cursor:pointer}
.dl:last-child{border-bottom:0}
.trk{display:flex;gap:.8rem;align-items:center;text-decoration:none;color:inherit;cursor:pointer;text-align:left;font:inherit;width:100%}
.ros td{text-align:left}
.ros input{width:5rem;min-height:2.5rem;text-align:center}
.tbadge{display:inline-flex;align-items:center;justify-content:center;min-width:1.6rem;height:1.6rem;border-radius:50%;background:var(--ac2);color:var(--ac);font-weight:800;font-size:.8rem}
footer{background:var(--band2)""")
open(p,'w').write(h)
print('patched')
