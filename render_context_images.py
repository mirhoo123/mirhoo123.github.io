import fitz, re, json, io, unicodedata
from pathlib import Path
from PIL import Image

ROOT=Path('/home/ubuntu/repos/enac-trainer')
OUT=ROOT/'contexts'
OUT.mkdir(exist_ok=True)
X0,X1=52,543
TOP,BOTTOM=58,785
SCALE=2.2
CONTEXT_MARKERS=('partie','on note','on considère','on définit','on pose','pour tout','pour n','pour un','soit ','soient ','si n','k désigne','l’espace','dans cette partie')

def norm(s):
    s=unicodedata.normalize('NFC',s).replace('ﬁ','fi').replace('ﬂ','fl').lower()
    return re.sub(r'\s+',' ',s).strip()

def trim_vertical(im,pad=18):
    mask=im.convert('L').point(lambda px:255 if px<245 else 0)
    bbox=mask.getbbox()
    if not bbox:return im
    return im.crop((0,max(0,bbox[1]-pad),im.width,min(im.height,bbox[3]+pad)))

def render_page_clip(page,rect):
    pix=page.get_pixmap(matrix=fitz.Matrix(SCALE,SCALE),clip=rect,alpha=False)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')

def stitch(segments,out):
    segments=[trim_vertical(im) for im in segments if im.height>10]
    if not segments:raise ValueError('empty image')
    w=max(im.width for im in segments); h=sum(im.height for im in segments)
    canvas=Image.new('RGB',(w,h),'white'); y=0
    for im in segments:canvas.paste(im,(0,y)); y+=im.height
    canvas.save(out,'WEBP',quality=88,method=6)

def render_span(doc,sp,y0,ep,y1,out):
    segments=[]
    if sp==ep:
        segments.append(render_page_clip(doc[sp],fitz.Rect(X0,max(TOP,y0),X1,min(BOTTOM,y1))))
    else:
        if y0<BOTTOM:segments.append(render_page_clip(doc[sp],fitz.Rect(X0,max(TOP,y0),X1,BOTTOM)))
        for pi in range(sp+1,ep):segments.append(render_page_clip(doc[pi],fitz.Rect(X0,TOP,X1,BOTTOM)))
        if y1>TOP+2:segments.append(render_page_clip(doc[ep],fitz.Rect(X0,TOP,X1,min(BOTTOM,y1))))
    stitch(segments,out)

def detect_context(d):
    lines=d.split('\n')
    for idx,line in enumerate(lines[1:],1):
        if line.strip().lower().startswith(CONTEXT_MARKERS):return idx
    return None

def question_positions(doc):
    pos={}
    for pi,page in enumerate(doc):
        for n in range(1,37):
            hits=page.search_for(f'Question {n} :')
            if hits:pos[n]=(pi,hits[0].y0)
    return pos

def blocks(doc):
    out=[]
    for pi,p in enumerate(doc):
        for b in p.get_text('blocks'):
            x0,y0,x1,y1,txt,*_=b
            out.append({'page':pi,'y0':y0,'y1':y1,'text':txt.strip()})
    return out

def parse_events(year,count):
    txt=(ROOT/'data'/f'official{year}.txt').read_text()
    txt=re.sub(rf'\nannales-epl\.fr\n\d+\n\nMathématiques EPL/S {year}\nÉnoncé\n','\n',txt)
    ms=list(re.finditer(r'Question (\d+) :',txt))
    events=[]
    # Contexte initial avant Q1.
    first=txt.index('Question 1 :')
    before=txt[:first]
    pm=list(re.finditer(r'(?m)^PARTIE\b.*$',before))
    if pm and before[pm[-1].end():].strip():
        events.append({'after':0,'key':'initial','text':before[pm[-1].start():].strip()})
    for k,m in enumerate(ms[:count]):
        n=int(m.group(1)); end=ms[k+1].start() if k+1<len(ms) else len(txt)
        block=txt[m.end():end]
        labs=list(re.finditer(r'(?m)^([ABCD]) -',block))
        if len(labs)<4:continue
        val=block[labs[3].end():]
        ci=detect_context(val)
        if ci is not None:
            lines=val.split('\n')
            raw='\n'.join(lines[ci:]).strip()
            if raw:events.append({'after':n,'key':f'q{n:02d}','text':raw})
    return events

def find_context_start(doc,ev,qs,bl,year):
    n=ev['after']
    nextn=n+1
    if n==0:
        start_page,start_y=0,0
    else:
        start_page,start_y=qs[n]
    end_page,end_y=qs[nextn] if nextn in qs else (len(doc)-1,BOTTOM)
    lines=[ln.strip() for ln in ev['text'].split('\n') if ln.strip()]
    phrase=norm(lines[0] if lines else 'partie')[:42]
    candidates=[]
    for b in bl:
        after=(b['page']>start_page or (b['page']==start_page and b['y0']>=start_y))
        before=(b['page']<end_page or (b['page']==end_page and b['y0']<end_y))
        if after and before and norm(b['text']).startswith(phrase[:24]):
            candidates.append(b)
    if not candidates and lines:
        words=' '.join(norm(lines[0]).split()[:3])
        for b in bl:
            after=(b['page']>start_page or (b['page']==start_page and b['y0']>=start_y))
            before=(b['page']<end_page or (b['page']==end_page and b['y0']<end_y))
            if after and before and norm(b['text']).startswith(words):candidates.append(b)
    if not candidates:
        print('no match',year,ev['key'],repr(lines[0] if lines else ''))
        return None
    b=candidates[-1] if len(candidates)>1 else candidates[0]
    return b['page'],max(TOP,b['y0']-7),end_page,end_y-5

mapping={}
start_map={}
for year,count in [(2026,36),(2025,36),(2024,28)]:
    doc=fitz.open(str(ROOT/'data'/f'official{year}.pdf'))
    qs=question_positions(doc); bl=blocks(doc)
    events=parse_events(year,count)
    rendered={}
    for ev in events:
        located=find_context_start(doc,ev,qs,bl,year)
        if not located:continue
        if ev['after']>0:start_map[f'{year}-q{ev["after"]:02d}']=located
        name=f'{year}-{ev["key"]}.webp'
        try:
            render_span(doc,*located,OUT/name)
            rendered[ev['key']]=f'contexts/{name}'
        except Exception as e:print('render error',year,ev['key'],e)
    active=None
    events_by_after={ev['after']:ev['key'] for ev in events if ev['key'] in rendered}
    # Les contextes avant Q1 sont actifs dès Q1.
    if 'initial' in events_by_after.get(0,''):active='initial'
    if 0 in events_by_after:active=events_by_after[0]
    for n in range(1,count+1):
        if active:mapping[f'{year}-q{n:02d}']=f'contexts/{year}-{active}.webp'
        if n in events_by_after:active=events_by_after[n]
    print(year,'events',len(events),'rendered',len(rendered),'assigned',sum(1 for k in mapping if k.startswith(str(year))))

# Définitions partagées qui sont écrites dans l'énoncé de la première question d'une série liée.
def render_statement_context(year, source_q):
    doc=fitz.open(str(ROOT/'data'/f'official{year}.pdf'))
    qs=question_positions(doc)
    if source_q not in qs:return None
    sp,sy=qs[source_q]
    page=doc[sp]
    qend=sy+15
    ay=None
    for b in page.get_text('blocks'):
        x0,y0,x1,y1,txt,*_=b
        if y0>sy and txt.strip().startswith('A -'):
            ay=y0-5;break
    if ay is None or ay<=qend+5:return None
    name=f'{year}-statement-q{source_q:02d}.webp'
    render_span(doc,sp,qend,sp,ay,OUT/name)
    return f'contexts/{name}'

manual_links={2024:{3:[4],5:[6,7,8],17:[18],22:[23]}}
for year,links in manual_links.items():
    for source,targets in links.items():
        img=render_statement_context(year,source)
        if img:
            for target in targets:
                mapping[f'{year}-q{target:02d}']=img

(ROOT/'context-map.json').write_text(json.dumps(mapping,indent=2))
(ROOT/'context-start-map.json').write_text(json.dumps(start_map,indent=2))
print('total assigned',len(mapping))
