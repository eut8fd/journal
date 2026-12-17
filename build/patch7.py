p='template.html';h=open(p).read()
def R(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:80]);h=h.replace(a,b)
R("</style>\n</head>",open('pitch.css').read()+"</style>\n</head>")
R('<canvas id="conf" aria-hidden="true"></canvas>','<canvas id="conf" aria-hidden="true"></canvas>\n<a id="pzbtn" href="#pitch"><i></i>Презентация</a>\n<div id="pitch"></div>')
R(""" const h=(location.hash||'#home').slice(1);""",""" const h=(location.hash||'#home').slice(1);
 if(h==='pitch'){openPitch();return}if(document.body.classList.contains('pz-on'))closePitch();""")
R(""" $('app').innerHTML=V[v]();""",""" $('app').innerHTML=V[v]();$('pzbtn').style.display=v==='home'?'inline-flex':'none';""")
R("window.addEventListener('hashchange',",open('pitch.js').read()+"\nwindow.addEventListener('hashchange',")
open(p,'w').write(h);print('patched7')
