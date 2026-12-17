const SLOT=[[1,'08:00','09:20'],[2,'09:30','10:50'],[3,'11:00','12:20'],[4,'13:00','14:20'],[5,'14:30','15:50'],[6,'16:00','17:20'],[7,'17:30','18:50']];
const mins=s=>{const a=s.split(':');return +a[0]*60+ +a[1]};
function nowBar(){
 const n=new Date(),T=new Date(n.getFullYear(),n.getMonth(),n.getDate()),nm=n.getHours()*60+n.getMinutes();
 const today=ALL.filter(x=>same(x.date,T));const cur=today.find(x=>nm>=mins(x.t[0])&&nm<mins(x.t[1]));
 const nxt=today.find(x=>mins(x.t[0])>nm)||ALL.find(x=>x.date>T);
 const left=Math.max(0,Math.ceil((new Date(2027,0,1)-T)/864e5));
 let a;
 if(cur){const p=Math.round((nm-mins(cur.t[0]))/80*100);a='<div><div class="k">Сейчас идёт · '+cur.p+' пара</div><b>'+esc(cur.s)+'</b> <span class="mut sm">· '+room(cur)+' · до '+cur.t[1]+', осталось '+(mins(cur.t[1])-nm)+' мин</span><div class="track"><i style="width:'+p+'%;background:var(--g5)"></i></div></div>'}
 else if(today.length&&nm<mins(today[today.length-1].t[1]))a='<div><div class="k">Сейчас</div><b>Перемена</b> <span class="mut sm">· можно выдохнуть</span></div>';
 else if(today.length)a='<div><div class="k">Сегодня</div><b>Пары закончились</b> <span class="mut sm">· время для домашки и отдыха</span></div>';
 else a='<div><div class="k">Сегодня</div><b>Пар нет</b> <span class="mut sm">· выходной</span></div>';
 const b=nxt?'<div><div class="k">Дальше</div><b>'+esc(nxt.s)+'</b> <span class="mut sm">· '+(same(nxt.date,T)?'сегодня в '+nxt.t[0]+', через '+(mins(nxt.t[0])-nm)+' мин':DN[nxt.d].toLowerCase()+', '+fd(nxt.date)+' в '+nxt.t[0])+' · '+room(nxt)+'</span></div>':'';
 return '<div class="card nowbar" id="nowbar">'+a+b+'<div><div class="k">До каникул</div><b class="disp" style="font-size:1.3rem">'+pl(left,['день','дня','дней'])+'</b></div></div>';
}
function slot(x){
 let mk='';if(x.date<=TODAY){if(USER>=0){const o=REC[USER][x.id];mk=o.a==='n'?'<span class="c-n">пропуск</span>':x.graded?'<span style="color:'+col(o.s)+';font-weight:800">'+o.s+' баллов</span>':'<span>был(а)</span>'}else{mk='<span>были '+REC.filter(r=>r[x.id].a==='p').length+' из '+STUD.length+'</span>'}}
 return '<button class="sl'+(st.hl&&x.s!==st.hl?' dim':'')+'" style="--c:var('+TC[x.ty]+')" data-l="'+x.id+'"><b>'+esc(short(x.s))+'</b><span><span class="ty">'+x.ty+'</span> · '+room(x)+'</span><span>'+esc(x.tc)+'</span>'+mk+'</button>';
}
function deadlines(i){
 const L=PAST.filter(x=>status(i,x)!=='done'||(x.due>=TODAY&&x.graded&&status(i,x)!=='done')).sort((a,b)=>a.due-b.due);
 const up=ALL.filter(x=>x.date>TODAY&&x.date<=new Date(TODAY.getTime()+3*864e5)&&x.ty!=='Лекция');
 if(!L.length&&!up.length)return '<div class="tip ok">Все задания сданы. Вы машина!</div>';
 return L.slice(0,6).map(x=>{const d=Math.round((x.due-TODAY)/864e5);const s=status(i,x);return '<button class="dl" data-l="'+x.id+'"><span><b>'+esc(short(x.s))+'</b> <span class="mut sm">· '+esc(x.topic)+'</span><br><span class="xs mut">'+(s==='work'?'в работе · ':'')+'занятие '+fd(x.date)+'</span></span><span class="pill '+(d<0?'gb2':d<=2?'gb3':'gb4')+'">'+(d<0?'просрочено '+(-d)+' дн.':d===0?'сегодня':'через '+d+' дн.')+'</span></button>'}).join('')+(L.length>6?'<p class="mut sm" style="margin-top:.5rem">И ещё '+(L.length-6)+'. Все — в «Лекциях и заданиях», фильтр «Не сдано».</p>':'')+
 (up.length?'<p class="k mut xs" style="margin:.8rem 0 .2rem;font-weight:800">Скоро пары с заданиями</p>'+up.slice(0,3).map(x=>'<div class="sm">'+DN[x.d].slice(0,2)+', '+fd(x.date)+' · '+esc(short(x.s))+' · '+x.ty+'</div>').join(''):'');
}
function challenge(i,S){
 const W=PAST.filter(x=>x.wk===curWeek());const att=W.filter(x=>REC[i][x.id].a==='p').length;const all=ALL.filter(x=>x.wk===curWeek()).length;
 const p1=all?Math.round(att/all*100):0;const miss=W.length-att;
 const dn=Math.min(2,S.done);
 return '<div class="tip'+(miss?'':' ok')+'"><b>Ни одного пропуска на неделе</b><br><span class="sm">Был(а) на '+att+' из '+all+' пар'+(miss?' · уже '+pl(miss,['пропуск','пропуска','пропусков'])+', но следующую неделю можно сделать идеальной':' · пока идеально, держитесь!')+'</span><div class="track"><i style="width:'+p1+'%;background:var(--g5)"></i></div><span class="xs mut">Награда: +100 XP и значок «Без пропусков»</span></div>'+
 '<div class="tip"><b>Закрыть 2 долга</b><br><span class="sm">'+(S.debts.length?'Отмечено сданных: '+dn+' из 2':'Долгов нет — челлендж выполнен автоматически')+'</span><div class="track"><i style="width:'+(S.debts.length?dn*50:100)+'%;background:var(--sun)"></i></div><span class="xs mut">Награда: +50 XP</span></div>';
}
function tracker(i,S){
 return SUBJ.map(s=>{const P=PAST.filter(x=>x.s===s);if(!P.length)return'';const d=P.filter(x=>status(i,x)==='done').length;const pc=Math.round(d/P.length*100);const q=S.subs.find(z=>z.s===s);const p=q?q.p:0;const todo=P.length-d;
  return '<button class="card trk" data-course="'+esc(s)+'"><span class="ring" style="--p:'+pc+';--c:'+(todo?'var(--g3)':'var(--g5)')+'" data-v="'+pc+'%"></span><span><b>'+esc(short(s))+'</b><br><span class="sm" style="color:'+col(p)+';font-weight:800">'+Math.round(p)+'% · «'+grade(p).g+'»</span><br><span class="xs mut">'+(todo?'не сдано: '+todo:'всё сдано')+'</span></span></button>'}).join('');
}
function teacherView(){
 if(!TEACH)return gate('t');
 const subs=TEACH.subj.includes('*')?SUBJ:TEACH.subj.filter(s=>SUBJ.includes(s));
 if(!subs.includes(st.ts))st.ts=subs[0];
 const P=PAST.filter(x=>x.s===st.ts);let x=P.find(z=>z.id===st.tl);if(!x){x=P[P.length-1];st.tl=x?x.id:''}
 const S=ALLS();const sv=S.map(q=>q.subs.find(z=>z.s===st.ts)).filter(Boolean);const avg=sv.length?sv.reduce((a,b)=>a+b.p,0)/sv.length:0;
 let pr=0,tt=0;P.forEach(z=>REC.forEach(r=>{tt++;if(r[z.id].a==='p')pr++}));
 const debt=STUD.map((s,i)=>({i,n:P.filter(z=>needs(i,z)&&status(i,z)!=='done').length,w:P.filter(z=>needs(i,z)&&status(i,z)==='done').length})).filter(z=>z.n||z.w).sort((a,b)=>b.n-a.n);
 let ros='';
 if(x){const here=REC.filter(r=>r[x.id].a==='p').length;
  ros='<div class="card"><div class="ptitle" style="margin-bottom:.6rem"><div><h2 style="margin:0">'+DN[x.d]+', '+fd(x.date)+' · '+x.t[0]+'</h2><p class="mut sm" style="margin:.2rem 0 0">'+x.ty+' · '+esc(x.topic)+' · присутствуют '+here+' из '+STUD.length+'</p></div><div class="btns"><button class="btn" data-act="allp">Все присутствовали</button><button class="btn" data-add="'+x.id+'">+ Материал</button></div></div>'+
  '<div class="scroll"><table class="ros"><thead><tr><th>№</th><th>Студент</th><th>Посещение</th>'+(x.graded?'<th>Балл 0–100</th>':'')+'<th>Задание</th><th>Итог по предмету</th></tr></thead><tbody>'+
  STUD.map((s,i)=>{const o=REC[i][x.id];const q=S[i].subs.find(z=>z.s===st.ts);const p=q?q.p:0;const sts=status(i,x);
   return '<tr><td><span class="tbadge">'+(i+1)+'</span></td><td><b>'+esc(s[0])+'</b>'+(o.ed?' <span class="pill gb4">изм.</span>':'')+'</td><td><div class="seg"><button data-ea="'+i+':p" class="'+(o.a==='p'?'on':'')+'">Был</button><button data-ea="'+i+':n" class="'+(o.a==='n'?'on':'')+'" style="'+(o.a==='n'?'color:var(--g2)':'')+'">Н</button></div></td>'+
   (x.graded?'<td><input type="number" min="0" max="100" inputmode="numeric" data-es="'+i+'" value="'+(o.a==='n'&&!o.made?'':o.s)+'" aria-label="Балл '+esc(s[0])+'" placeholder="—"></td>':'')+
   '<td>'+(o.a==='n'&&!o.made?(sts==='done'?'<span class="pill gb4">сдано, проверить</span>':sts==='work'?'<span class="pill gb3">в работе</span>':'<span class="pill gb2">долг</span>'):'<span class="pill gb5">на паре</span>')+'</td><td><b style="color:'+col(p)+'">'+Math.round(p)+'%</b> «'+grade(p).g+'»</td></tr>'}).join('')+'</tbody></table></div>'+
  '<p class="mut xs" style="margin-top:.6rem">Изменения сохраняются сразу. Пропуск с выставленным баллом считается отработанным.</p></div>'}
 return '<section class="hero" style="padding:1.6rem 0 1.8rem"><div class="wrap"><span class="tag"><i></i>Кабинет преподавателя</span><h1 style="font-size:clamp(1.6rem,3.6vw,2.4rem)">Здравствуйте, '+esc(TEACH.name)+'</h1><div class="kpis" style="margin-top:1rem"><div class="kpi"><b>'+Math.round(avg)+'%</b><span>средний балл по предмету</span></div><div class="kpi"><b>'+(tt?Math.round(pr/tt*100):0)+'%</b><span>посещаемость</span></div><div class="kpi"><b>'+P.length+'</b><span>пар проведено</span></div><div class="kpi"><b>'+debt.reduce((a,b)=>a+b.n,0)+'</b><span>несданных работ</span></div></div><div class="btns" style="margin-top:1rem"><a class="btn lite" href="#journal">Журнал предмета</a><button class="btn ghost" data-act="logout">Выйти</button></div></div></section>'+
 '<main class="wrap"><div class="ctrl"><select id="tsel" aria-label="Предмет">'+subs.map(s=>'<option'+(s===st.ts?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select><select id="tlsel" aria-label="Занятие">'+P.slice().reverse().map(z=>'<option value="'+z.id+'"'+(z.id===st.tl?' selected':'')+'>'+fd(z.date)+' · '+z.t[0]+' · '+z.ty+' · '+esc(z.topic)+'</option>').join('')+'</select></div>'+
 (x?ros:'<div class="empty">По этому предмету пар ещё не было.</div>')+
 '<section class="blk card"><h2>Долги по предмету</h2>'+(debt.length?debt.map(z=>'<div class="rk" style="grid-template-columns:minmax(0,1fr) auto"><span class="nm">'+esc(STUD[z.i][0])+'</span><span>'+(z.n?'<span class="pill gb2">долгов: '+z.n+'</span> ':'')+(z.w?'<span class="pill gb4">на проверку: '+z.w+'</span>':'')+'</span></div>').join(''):'<div class="tip ok">Долгов нет</div>')+'</section></main>';
}
