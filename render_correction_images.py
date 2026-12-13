import fitz
from pathlib import Path
from PIL import Image
import io, json

ROOT=Path('/home/ubuntu/repos/enac-trainer')
OUT=ROOT/'corrections'
OUT.mkdir(exist_ok=True)
X0,X1=35,577
TOP,BOTTOM=42,760
SCALE=2.0

def trim_vertical(im, pad=18):
    mask=im.convert('L').point(lambda px: 255 if px < 245 else 0)
    bbox=mask.getbbox()
    if not bbox: return im
    return im.crop((0,max(0,bbox[1]-pad),im.width,min(im.height,bbox[3]+pad)))

def render_page_clip(page, rect):
    pix=page.get_pixmap(matrix=fitz.Matrix(SCALE,SCALE),clip=rect,alpha=False)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')

def positions(doc):
    pos={}
    for pi,page in enumerate(doc):
        for n in range(1,37):
            hits=page.search_for(f'Question {n} :')
            if hits: pos[n]=(pi,hits[0])
    return pos

def render_question(doc,pos,n,out):
    sp,srect=pos[n]
    if n+1 in pos:
        ep,erect=pos[n+1]
        end_page,end_y=ep,erect.y0-7
    else:
        end_page,end_y=sp,BOTTOM
    segments=[]
    if sp==end_page:
        rect=fitz.Rect(X0,max(TOP,srect.y0-8),X1,min(BOTTOM,end_y))
        segments.append(trim_vertical(render_page_clip(doc[sp],rect)))
    else:
        if srect.y0 - 8 < BOTTOM:
            segments.append(trim_vertical(render_page_clip(doc[sp],fitz.Rect(X0,max(TOP,srect.y0-8),X1,BOTTOM))))
        for pi in range(sp+1,end_page):
            segments.append(trim_vertical(render_page_clip(doc[pi],fitz.Rect(X0,TOP,X1,BOTTOM))))
        if end_y > TOP + 2:
            segments.append(trim_vertical(render_page_clip(doc[end_page],fitz.Rect(X0,TOP,X1,min(BOTTOM,end_y)))))
    segments=[im for im in segments if im.height>10]
    w=max(im.width for im in segments)
    h=sum(im.height for im in segments)
    canvas=Image.new('RGB',(w,h),'white')
    y=0
    for im in segments:
        canvas.paste(im,(0,y)); y+=im.height
    canvas.save(out,'WEBP',quality=86,method=6)
    return canvas.size

mapping={}
for year in [2026,2025,2024]:
    doc=fitz.open(str(ROOT/'data'/f'corr{year}.pdf'))
    pos=positions(doc)
    count=28 if year==2024 else 36
    for n in range(1,count+1):
        name=f'{year}-q{n:02d}.webp'
        render_question(doc,pos,n,OUT/name)
        mapping[f'{year}-q{n:02d}']=f'corrections/{name}'
print('rendered',len(mapping))
(ROOT/'correction-map.json').write_text(json.dumps(mapping,indent=2))
