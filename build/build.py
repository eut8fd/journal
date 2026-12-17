import json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
from phys import PHYS

B = os.path.dirname(__file__)
OUT = sys.argv[1]
os.makedirs(OUT + '/files/fizika', exist_ok=True)
e = html.escape

tpl = open(B + '/template.html').read()
tpl = tpl.replace('__DATA__', open(B + '/data.js').read()).replace('__PHYS__', json.dumps(PHYS, ensure_ascii=False)).replace('__ACC__', open(B + '/accounts.json').read())
open(OUT + '/index.html', 'w').write(tpl)

CSS = """:root{color-scheme:light dark}body{margin:0;font:17px/1.6 Manrope,system-ui,sans-serif;background:light-dark(#f4f5fb,#0e1018);color:light-dark(#141726,#eceef6)}
.w{max-width:760px;margin:0 auto;padding:28px 18px 60px}.top{background:#004682;color:#fff}.top .w{padding:22px 18px}
.top small{opacity:.85;font-weight:700}h1{font:800 30px/1.15 Unbounded,Manrope,sans-serif;margin:6px 0 0}h2{font:700 20px/1.2 Unbounded,Manrope,sans-serif;margin:28px 0 10px}
.f{display:flex;flex-wrap:wrap;gap:8px}.f span{font-family:ui-monospace,Menlo,monospace;background:light-dark(#e6f0fa,#14263f);color:light-dark(#00579f,#7db3ff);padding:6px 12px;border-radius:8px;font-weight:700}
.box{background:light-dark(#fff,#171a26);border:1px solid light-dark(#e3e5ef,#2a2f42);border-radius:14px;padding:16px 20px}
a{color:#00579f}.note{font-size:14px;opacity:.7;margin-top:30px}"""
HEAD = '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{t}</title><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&family=Unbounded:wght@700;800&display=swap" rel="stylesheet"><style>' + CSS + '</style></head><body>'

for i, (t, txt, fs, qs, ts) in enumerate(PHYS, 1):
    n = f'{i:02d}'
    lec = HEAD.replace('{t}',f'Лекция {i}. {t}') + f'<div class="top"><div class="w"><small>Физика · 1 курс · Кулмырзаева Р.П. · учебный материал (пример)</small><h1>Лекция {i}. {e(t)}</h1></div></div><div class="w">'
    lec += f'<h2>Конспект</h2><p>{e(txt)}</p><h2>Главные формулы</h2><div class="f">' + ''.join(f'<span>{e(f)}</span>' for f in fs) + '</div>'
    lec += '<h2>Вопросы для самопроверки</h2><div class="box"><ol>' + ''.join(f'<li>{e(q)}</li>' for q in qs) + '</ol></div>'
    lec += f'<h2>Что сделать после лекции</h2><p>Перепишите конспект своими словами, выучите формулы и ответьте на вопросы письменно. Затем откройте <a href="zadachi-{n}.html">задачи к уроку {i}</a>.</p><p class="note">Тестовый материал для демонстрации электронного журнала группы 26-DCPS-02.</p></div></body></html>'
    open(f'{OUT}/files/fizika/lekciya-{n}.html', 'w').write(lec)
    zd = HEAD.replace('{t}',f'Задачи к уроку {i}. {t}') + f'<div class="top"><div class="w"><small>Физика · задачи к уроку {i}</small><h1>{e(t)}: задачи</h1></div></div><div class="w">'
    zd += '<h2>Формулы</h2><div class="f">' + ''.join(f'<span>{e(f)}</span>' for f in fs) + '</div><h2>Задачи</h2><div class="box"><ol>' + ''.join(f'<li>{e(q)}</li>' for q in ts) + '</ol></div>'
    zd += f'<h2>Как сдать</h2><p>Оформите решение: «Дано — Найти — Решение — Ответ». Сфотографируйте или загрузите файл и отправьте преподавателю. В журнале отметьте задание как «Сдано».</p><p><a href="lekciya-{n}.html">← Вернуться к лекции {i}</a></p><p class="note">Ответы указаны в скобках для самопроверки.</p></div></body></html>'
    open(f'{OUT}/files/fizika/zadachi-{n}.html', 'w').write(zd)

sh = HEAD.replace('{t}','Физика — шпаргалка') + '<div class="top"><div class="w"><small>Физика · 1 семестр</small><h1>Шпаргалка: все формулы семестра</h1></div></div><div class="w">'
for i, (t, txt, fs, qs, ts) in enumerate(PHYS[:-1], 1):
    sh += f'<h2>{i}. {e(t)}</h2><div class="f">' + ''.join(f'<span>{e(f)}</span>' for f in fs) + f'</div><p><a href="lekciya-{i:02d}.html">Лекция {i}</a></p>'
sh += '<p class="note">Тестовый материал для демонстрации.</p></div></body></html>'
open(f'{OUT}/files/fizika/shpargalka.html', 'w').write(sh)
print('ok')
