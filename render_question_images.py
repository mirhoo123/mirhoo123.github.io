import fitz
from pathlib import Path
from PIL import Image
import io, json

ROOT=Path('/home/ubuntu/repos/enac-trainer')
OUT=ROOT/'images'
OUT.mkdir(exist_ok=True)
X0,X1=52,543
TOP,BOTTOM=58,785
SCALE=2.2

def trim_vertical(im, pad=18):
    mask=im.convert('L').point(lambda px: 255 if px < 245 else 0)
    bbox=mask.getbbox()
    if not bbox: return im
    top=max(0,bbox[1]-pad)
    bottom=min(im.height,bbox[3]+pad)
    return im.crop((0,top,im.width,bottom))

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

def render_question(doc,pos,n,out,year,start_map):
    sp,srect=pos[n]
    if n+1 in pos:
        ep,erect=pos[n+1]
        end_page,end_y=ep,erect.y0-7
    else:
        end_page,end_y=sp,BOTTOM
    ctx=start_map.get(f'{year}-q{n:02d}')
    if ctx:
        cpage,cy,_,_=ctx
        if (cpage<end_page) or (cpage==end_page and cy<end_y):
            end_page,end_y=cpage,cy-2
    segments=[]
    if sp==end_page:
        rect=fitz.Rect(X0,max(TOP,srect.y0-8),X1,min(BOTTOM,end_y))
        segments.append(trim_vertical(render_page_clip(doc[sp],rect)))
    else:
        rect=fitz.Rect(X0,max(TOP,srect.y0-8),X1,BOTTOM)
        segments.append(trim_vertical(render_page_clip(doc[sp],rect)))
        for pi in range(sp+1,end_page):
            segments.append(trim_vertical(render_page_clip(doc[pi],fitz.Rect(X0,TOP,X1,BOTTOM))))
        if end_y>TOP+2:
            rect=fitz.Rect(X0,TOP,X1,min(BOTTOM,end_y))
            segments.append(trim_vertical(render_page_clip(doc[end_page],rect)))
    w=max(im.width for im in segments)
    h=sum(im.height for im in segments)
    canvas=Image.new('RGB',(w,h),'white')
    y=0
    for im in segments:
        canvas.paste(im,(0,y)); y+=im.height
    canvas.save(out,'WEBP',quality=88,method=6)
    return canvas.size

mapping={}
start_map=json.loads((ROOT/'context-start-map.json').read_text()) if (ROOT/'context-start-map.json').exists() else {}
for year in [2026,2025,2024]:
    doc=fitz.open(str(ROOT/'data'/f'official{year}.pdf'))
    pos=positions(doc)
    count=28 if year==2024 else 36
    for n in range(1,count+1):
        name=f'{year}-q{n:02d}.webp'
        size=render_question(doc,pos,n,OUT/name,year,start_map)
        mapping[f'{year}-q{n:02d}']=f'images/{name}'
print('rendered',len(mapping))
print('sample sizes',list(mapping.items())[:2])
(ROOT/'image-map.json').write_text(__import__('json').dumps(mapping,indent=2))
