import re, json
from pathlib import Path

ROOT=Path('/home/ubuntu/repos/enac-trainer')
CONTEXT_MARKERS=('partie','on note','on considère','on définit','on pose','pour tout','pour n','pour un','soit ','soient ','si n','k désigne','l’espace','dans cette partie')

def clean(s):
    reps={
        '/greaterorequalslant':'≥','/lessequalslant':'≤','⁄=':'≠','ﬁ':'fi','ﬂ':'fl',
        'N∗':'ℕ*','R∗':'ℝ*','R2':'ℝ²','R3':'ℝ³',' N ':' ℕ ',' R ':' ℝ ',' C ':' ℂ ',
        '\x10':'(','\x11':')','\x08':'','\x00':'','\x01':'','\x12':'(','\x13':')',
        '\uf8eb':'⎛','\uf8ec':'⎜','\uf8ed':'⎝','\uf8f6':'⎞','\uf8f7':'⎟','\uf8f8':'⎠',
    }
    for a,b in reps.items(): s=s.replace(a,b)
    lines=[]
    for ln in s.replace('\r','').split('\n'):
        ln=re.sub(r'[ \t]{2,}',' ',ln).rstrip()
        lines.append(ln)
    out=[]; blank=0
    for ln in lines:
        if not ln.strip():
            blank+=1
            if blank<=1: out.append('')
        else:
            blank=0; out.append(ln)
    return '\n'.join(out).strip()

def prepare_year(year):
    txt=(ROOT/'data'/f'official{year}.txt').read_text()
    # Remove repeated page footers inserted by text extraction.
    txt=re.sub(rf'\nannales-epl\.fr\n\d+\n\nMathématiques EPL/S {year}\nÉnoncé\n','\n',txt)
    txt=re.sub(rf'\nannales-epl\.fr\n\d+\nMathématiques EPL/S {year}\nÉnoncé\n','\n',txt)
    return txt

def detect_context(d):
    lines=d.split('\n')
    for idx,line in enumerate(lines[1:],1):
        stripped=line.strip().lower()
        if stripped.startswith(CONTEXT_MARKERS):
            return idx
    return None

def strip_part_heading(ctx):
    lines=clean(ctx).split('\n') if ctx else []
    lines=[ln for ln in lines if not re.match(r'^\s*PARTIE\b',ln,re.I)]
    return '\n'.join(lines).strip()

def initial_context(txt):
    first=txt.index('Question 1 :')
    before=txt[:first]
    pm=list(re.finditer(r'(?m)^PARTIE\b.*$',before))
    if not pm: return ''
    return clean(before[pm[-1].end():])

def parse_questions():
    allq=[]
    for year, count in [(2026,36),(2025,36),(2024,28)]:
        txt=prepare_year(year)
        ms=list(re.finditer(r'Question (\d+) :',txt))
        if len(ms)<count: raise ValueError(f'{year}: only {len(ms)} questions')
        current_context=initial_context(txt)
        for k,m in enumerate(ms[:count]):
            n=int(m.group(1))
            end=ms[k+1].start() if k+1<len(ms) else len(txt)
            block=txt[m.end():end]
            labs=list(re.finditer(r'(?m)^([ABCD]) -',block))
            if [x.group(1) for x in labs]!=list('ABCD'):
                raise ValueError(f'{year} q{n} labels {[x.group(1) for x in labs]}')
            statement=block[:labs[0].start()].strip()
            options={}
            trailing=''
            for j,lab in enumerate(labs):
                optend=labs[j+1].start() if j+1<len(labs) else len(block)
                val=block[lab.end():optend]
                if lab.group(1)=='D':
                    ci=detect_context(val)
                    if ci is not None:
                        lines=val.split('\n')
                        trailing='\n'.join(lines[ci:])
                        val='\n'.join(lines[:ci])
                options[lab.group(1)]=clean(val)
            q={'id':f'{year}-q{n:02d}','year':year,'number':n,'statement':clean(statement),'context':clean(current_context),'options':options}
            allq.append(q)
            rawctx=trailing.strip()
            if rawctx:
                if re.search(r'(?im)^\s*PARTIE\b',rawctx):
                    current_context=strip_part_heading(rawctx)
                else:
                    addition=strip_part_heading(rawctx)
                    if addition:
                        # Même partie : la nouvelle définition remplace le contexte ponctuel précédent,
                        # sauf lorsque la question précédente était clairement une définition de base.
                        current_context=(current_context+'\n\n'+addition).strip() if current_context else addition
            if year==2024 and n==17:
                current_context=clean(statement)
        assert len([q for q in allq if q['year']==year])==count
    assert len(allq)==100, len(allq)
    return allq

def parse_corrections():
    data={}
    for year in [2026,2025,2024]:
        txt=(ROOT/'data'/f'corr{year}.txt').read_text()
        chunks=re.split(r'(?=Question \d+ :)',txt)
        for ch in chunks:
            m=re.match(r'Question (\d+) :\s*\nA\) (VRAI|FAUX)\s*\nB\) (VRAI|FAUX)\s*\nC\) (VRAI|FAUX)\s*\nD\) (VRAI|FAUX)\s*[\s\S]*?Explication \d+ :\s*',ch)
            if not m: continue
            n=int(m.group(1))
            vals=dict(zip('ABCD',[m.group(i)=='VRAI' for i in range(2,6)]))
            explanation=ch[m.end():].strip()
            explanation=re.sub(r'http\s*:?//www\.maths-france\.fr\s*\n?','',explanation)
            explanation=re.sub(r'\n?\d+\s*/\s*\d+\s*\n','\n',explanation)
            explanation=re.sub(r'\n?\d+ © Jean-Louis Rouget, \d+\. Tous droits réservés\.\s*\n?','\n',explanation)
            data[(year,n)]={'correct':[k for k,v in vals.items() if v],'truth':vals,'explanation':clean(explanation)}
    return data

qs=parse_questions(); corr=parse_corrections()
missing=[]
for q in qs:
    c=corr.get((q['year'],q['number']))
    if not c: missing.append(q['id']); continue
    q.update(c)
if missing: raise ValueError('missing corrections '+str(missing))

sources={
  2026:'https://annales-epl.fr/wp-content/uploads/2026/09/Enonce-Math-EPL-2026.pdf',
  2025:'https://annales-epl.fr/wp-content/uploads/2025/09/Enonce-Math-EPL-2025.pdf',
  2024:'https://annales-epl.fr/wp-content/uploads/2026/03/Enonce-Maths-EPL-2024.pdf'
}
context_map={}
cm=ROOT/'context-map.json'
if cm.exists():
    context_map=json.loads(cm.read_text())
for q in qs:
    q['source']=sources[q['year']]
    q['contextImage']=context_map.get(q['id'])

out=ROOT/'questions.js'
out.write_text('const QUESTIONS = '+json.dumps(qs,ensure_ascii=False,indent=2)+';\n')
print('questions',len(qs),'written',out)
print('no context',sum(not q['context'] for q in qs),'empty statements',[(q['id']) for q in qs if len(q['statement'])<10])
print('multi correct',sum(len(q['correct'])>1 for q in qs),'zero correct',sum(len(q['correct'])==0 for q in qs))
for id in ['2025-q01','2025-q12','2025-q22','2024-q18','2026-q18']:
 q=next(x for x in qs if x['id']==id)
 print('\n',id,'ctx=',repr(q['context'][:240]),'stmt=',repr(q['statement'][:160]),'D=',repr(q['options']['D'][-150:]))
