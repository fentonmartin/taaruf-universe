
import sys
from PIL import Image, ImageDraw, ImageFont
import numpy as np
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert("RGB"); a=np.asarray(im).astype(np.float32)
mx=a.max(2); mn=a.min(2); sat=mx-mn; lum=a.mean(2)
# gold diamond colour = median of strongly saturated pixels
mask_gold=sat>90
gold=np.median(a[mask_gold],axis=0) if mask_gold.any() else np.array([232,168,48])
satmax=np.percentile(sat[mask_gold],95) if mask_gold.any() else 150
def build(ink):
    alpha_black=np.clip(1-lum/255.0,0,1)
    alpha_gold=np.clip(sat/satmax,0,1)
    isgold=sat>25
    alpha=np.where(isgold,alpha_gold,alpha_black)
    rgb=np.zeros_like(a)
    rgb[...]=np.array(ink,dtype=np.float32)
    rgb[isgold]=gold
    rgba=np.dstack([rgb,alpha*255]).astype(np.uint8)
    return Image.fromarray(rgba,"RGBA")
light=build((17,17,19)); dark=build((245,245,247))
def trim(img,pad=0.06):
    bb=img.getchannel("A").point(lambda v:255 if v>8 else 0).getbbox()
    c=img.crop(bb); w,h=c.size; s=max(w,h); p=int(s*pad)
    canvas=Image.new("RGBA",(s+2*p,s+2*p),(0,0,0,0)); canvas.paste(c,((s+2*p-w)//2,(s+2*p-h)//2),c); return canvas
light=trim(light); dark=trim(dark)
light.resize((512,512),Image.LANCZOS).save(out+"/logo-light.png"); dark.resize((512,512),Image.LANCZOS).save(out+"/logo-dark.png")
# favicon tiles: white rounded tile with black t works on any browser theme
def tile(size,radius_ratio=0.22,bg=(255,255,255,255),logo=light,fill=0.74):
    t=Image.new("RGBA",(size,size),(0,0,0,0)); d=ImageDraw.Draw(t)
    d.rounded_rectangle([0,0,size-1,size-1],radius=int(size*radius_ratio),fill=bg)
    l=logo.resize((int(size*fill),int(size*fill)),Image.LANCZOS); t.paste(l,((size-l.width)//2,(size-l.height)//2),l); return t
for n,s in (("favicon-32.png",32),("favicon-192.png",192),("apple-touch-icon.png",180),("icon-512.png",512)):
    tile(s).save(out+"/"+n)
tile(256).save(out+"/favicon.ico",sizes=[(16,16),(32,32),(48,48),(64,64)])
# open graph card
W,H=1200,630
og=Image.new("RGB",(W,H),(11,13,16)); d=ImageDraw.Draw(og)
for r,(x,y,col) in enumerate([(220,160,(30,34,40)),(1000,520,(24,27,32)),(760,60,(38,42,50))]):
    for k in range(60,0,-6):
        d.ellipse([x-k*8,y-k*6,x+k*8,y+k*6],fill=tuple(int(c*(1+0.0*k)) for c in col)) if k==60 else None
lg=dark.resize((250,250),Image.LANCZOS); og.paste(lg,(110,190),lg)
def font(names,size):
    for n in names:
        try: return ImageFont.truetype(n,size)
        except Exception: pass
    return ImageFont.load_default()
f1=font(["seguisb.ttf","segoeuib.ttf","arialbd.ttf"],84); f2=font(["segoeui.ttf","arial.ttf"],34)
d.text((400,225),"Taaruf Universe",font=f1,fill=(245,245,247))
d.text((402,340),"Spesifikasi, register dalil, dan rencana ekosistem",font=f2,fill=(160,160,168))
d.text((402,385),"pra-nikah yang berpegang pada syariat dan adab Islam.",font=f2,fill=(160,160,168))
og.save(out+"/og.png")
print("gold",gold,"satmax",satmax)
