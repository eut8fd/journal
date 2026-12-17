p='template.html';h=open(p).read()
def R(a,b,cnt=1):
    global h
    n=h.count(a);assert n==cnt,(n,a[:90]);h=h.replace(a,b)
R("let USER=-1,TEACH=null;","let USER=-1,TEACH=null,PARENT=-1;")
R("function applyAuth(){USER=-1;TEACH=null;","function applyAuth(){USER=-1;TEACH=null;PARENT=-1;if(AUTH&&AUTH.r==='p'&&AUTH.i>=0&&AUTH.i<STUD.length)PARENT=AUTH.i;")
R("if(!TEACH&&USER<0)AUTH=null}","if(!TEACH&&USER<0&&PARENT<0)AUTH=null}")
R("if(USER>=0)t.push(['me','Мой кабинет']);","if(USER>=0)t.push(['me','Мой кабинет']);if(PARENT>=0)t.push(['parent','Кабинет родителя']);")
R("""$('login').textContent=USER>=0?(STUD[USER][0].split(' ')[1]||STUD[USER][0]):TEACH?TEACH.name.split(' ')[0]:'Войти';$('login').classList.toggle('me',USER>=0||!!TEACH);""","""$('login').textContent=USER>=0?(STUD[USER][0].split(' ')[1]||STUD[USER][0]):TEACH?TEACH.name.split(' ')[0]:PARENT>=0?'Родитель':'Войти';$('login').classList.toggle('me',USER>=0||!!TEACH||PARENT>=0);""")
# login form 3 roles
R("""<button style="flex:1" data-lt="s" class="'+(r==='s'?'on':'')+'">Я студент</button><button style="flex:1" data-lt="t" class="'+(r==='t'?'on':'')+'">Я преподаватель</button></div>'+(r==='s'?""","""<button style="flex:1" data-lt="s" class="'+(r==='s'?'on':'')+'">Студент</button><button style="flex:1" data-lt="p" class="'+(r==='p'?'on':'')+'">Родитель</button><button style="flex:1" data-lt="t" class="'+(r==='t'?'on':'')+'">Преподаватель</button></div>'+(r==='p'?'<form id="flog" data-r="p"><label>Ваш ребёнок<select id="lu" required><option value="">Выберите ученика…</option>'+STUD.map((s,i)=>'<option value="'+i+'">'+esc(s[0])+'</option>').join('')+'</select></label><label>Код родителя, например ABCD-1234<input type="text" id="lp" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" required></label><p class="mut xs" id="lerr">Код родителя выдаёт куратор, он отличается от кода ученика и открывает только данные вашего ребёнка.</p><div class="btns"><button class="btn pri" type="submit">Войти</button></div></form>':r==='s'?""")
R("""if(r==='s'){ok=ACC.students[+u]===await sha('dc02:s'+u+':'+p);if(ok)AUTH={r:'s',i:+u}}""","""if(r==='s'){ok=ACC.students[+u]===await sha('dc02:s'+u+':'+p);if(ok)AUTH={r:'s',i:+u}}
 else if(r==='p'){const c=p.toUpperCase().replace(/[^A-Z0-9]/g,'');const cc=c.slice(0,4)+'-'+c.slice(4);ok=ACC.parents[+u]===await sha('dc02:p'+u+':'+cc);if(ok)AUTH={r:'p',i:+u}}""")
R("""const dest=AUTH.r==='s'?'me':'teacher';""","""const dest=AUTH.r==='s'?'me':AUTH.r==='p'?'parent':'teacher';""")
R("""bad(r==='s'?'Код не подходит. Проверьте ФИО и код.':'Неверный логин или пароль.')""","""bad(r==='t'?'Неверный логин или пароль.':'Код не подходит. Проверьте ФИО и код.')""")
R("""(r==='s'?'Вход для студента':'Раздел для преподавателей')+'</h1><p class="mut">'+(r==='s'?""","""(r==='s'?'Вход для студента':r==='p'?'Кабинет родителя':'Раздел для преподавателей')+'</h1><p class="mut">'+(r==='p'?'Следите за учёбой своего ребёнка: посещаемость по дням, оценки, динамика, несданные работы и советы, о чём поговорить дома.':r==='s'?""")
R("""$('login').onclick=()=>{if(USER>=0)location.hash='me';else if(TEACH)location.hash='teacher';""","""$('login').onclick=()=>{if(USER>=0)location.hash='me';else if(TEACH)location.hash='teacher';else if(PARENT>=0)location.hash='parent';""")
# journal cells editable
R("""STUD.map((s,i)=>{const q=stats(i).subs.find(z=>z.s===st.subj);const p=q?q.p:0,g=grade(p);return '<tr><td class="n">'+esc(s[0])+'</td>""","""STUD.map((s,i)=>{const q=stats(i).subs.find(z=>z.s===st.subj);const p=q?q.p:0,g=grade(p);return '<tr><td class="n"><button class="lnk" data-stu="'+i+'">'+esc(s[0])+'</button></td>""")
R("""  if(!x.graded)return '<td>'+(o.a==='n'?'<span class="c-n">н</span>':'•')+'</td>';
  if(o.a==='n'&&!o.made)return '<td>'+(status(i,x)==='done'?'<span class="c-o" title="Сдано, ждёт проверки">о?</span>':'<span class="c-n">н</span>')+'</td>';
  return '<td class="'+(o.s<50?'c-low':'')+'">'+(o.made?'<span class="c-o">о</span>':'')+o.s+'</td>'}""","""  const cb=v=>'<td><button class="jc" data-cell="'+i+'|'+x.id+'">'+v+'</button></td>';
  if(!x.graded)return cb(o.a==='n'?'<span class="c-n">н</span>':'•');
  if(o.a==='n'&&!o.made)return cb(status(i,x)==='done'?'<span class="c-o" title="Сдано, ждёт проверки">о?</span>':'<span class="c-n">н</span>');
  return cb('<span class="'+(o.s<50?'c-low':'')+'">'+(o.made?'<span class="c-o">о</span>':'')+o.s+'</span>')}""")
R("""Нажмите на дату, чтобы выставить отметки · '""","""Нажмите на клетку, чтобы поставить оценку, на дату — чтобы отметить всю группу, на фамилию — карточка ученика · '""")
# teacher roster names
R("""<td><b>'+esc(s[0])+'</b>'+(o.ed?""","""<td><button class="lnk" data-stu="'+i+'"><b>'+esc(s[0])+'</b></button>'+(o.ed?""")
# handlers
R(""" if(t=q('[data-add]')){openAdd(t.dataset.add);return}""",""" if(t=q('[data-add]')){openAdd(t.dataset.add);return}
 if(t=q('[data-cell]')){if(TEACH){const [si,id]=t.dataset.cell.split('|');const x=ALL.find(z=>z.id===id);if(canT(x.s))cellDlg(+si,id)}return}
 if(t=q('[data-stu]')){if(TEACH)stuDlg(+t.dataset.stu);return}
 if(t=q('[data-cp]')){$('ca').value=t.dataset.cp;t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));if(t.dataset.cp==='n'&&$('cs'))$('cs').value='';return}
 if(t=q('[data-qs]')){$('cs').value=t.dataset.qs;$('ca').value='p';document.querySelectorAll('[data-cp]').forEach(b=>b.classList.toggle('on',b.dataset.cp==='p'));return}""")
# view + funcs
R("""\nteacher(){return teacherView()},""","""\nteacher(){return teacherView()},\nparent(){return parentView()},""")
R("function courseItem(x,compact){",open('new5.js').read()+"\nfunction courseItem(x,compact){")
R("""if(USER<0)return TEACH?""","""if(USER<0&&PARENT>=0)return parentView();if(USER<0)return TEACH?""")
# home feature + cta
R("""['#teacher','file','--srop','Для преподавателей','Отдельный вход: журнал, отметки посещаемости, баллы и материалы.']]""","""['#parent','user','--lec','Для родителей','Свой код: посещаемость ребёнка по дням, оценки, динамика и советы.'],['#teacher','file','--srop','Для преподавателей','Отдельный вход: журнал, оценки прямо в клетках, карточки учеников.']]""")
R(""":TEACH?'<a class="btn lite" href="#teacher">Кабинет преподавателя</a>'""",""":TEACH?'<a class="btn lite" href="#teacher">Кабинет преподавателя</a>':PARENT>=0?'<a class="btn lite" href="#parent">Кабинет родителя</a>'""")
R('<a href="#me">Кабинет студента</a><a href="#teacher">Для преподавателей</a>','<a href="#me">Кабинет студента</a><a href="#parent">Для родителей</a><a href="#teacher">Для преподавателей</a>')
R("footer{background:var(--band2)","""/* v5 */
.ring.mid{width:5.5rem;height:5.5rem}.ring.mid::after{font-size:1.2rem;font-family:Unbounded,sans-serif}
.lnk{background:none;border:0;padding:.3rem 0;font:inherit;color:inherit;cursor:pointer;text-align:left;min-height:2rem}
.lnk:hover{color:var(--ac);text-decoration:underline}
.jc{background:none;border:0;font:inherit;color:inherit;cursor:pointer;min-width:2.4rem;min-height:2.2rem;border-radius:.4rem}
.jc:hover{background:var(--ac2);outline:1px solid var(--ac)}
.cal{width:auto;border-collapse:separate;border-spacing:.25rem}.cal th,.cal td{border:0;padding:0;font-size:.75rem}
.cd{display:block;width:1.5rem;height:1.5rem;border-radius:.35rem}
.bars{display:flex;align-items:flex-end;gap:.3rem;height:11rem;padding-top:1rem}
.bcol{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:.2rem;min-width:1.2rem}
.bcol i{display:block;width:100%;border-radius:.35rem .35rem 0 0}
.wk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem;margin-top:.8rem}
.wk div{background:var(--bg);border-radius:.8rem;padding:.7rem}
.wk b{display:block;font-family:Unbounded,sans-serif;font-size:1.4rem}.wk span{font-size:.8rem;color:var(--mut)}
footer{background:var(--band2)""")
open(p,'w').write(h);print('patched5')
