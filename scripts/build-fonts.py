"""Pin axes + subset fonts to Latin. Run once: python3 scripts/build-fonts.py
Sources: @fontsource-variable (OFL licensed). Output: src/assets/fonts/*.woff2"""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
import io

FS = 'node_modules/@fontsource-variable'
OUT = 'src/assets/fonts'
UNICODES = [(0x20,0x7E),(0xA0,0xFF),(0x2013,0x2014),(0x2018,0x201D),(0x2022,0x2022),(0x2026,0x2026),(0x2190,0x2193),(0x2212,0x2212)]
codes = [c for a,b in UNICODES for c in range(a,b+1)]

def build(src, dest, limits):
    f = TTFont(src)
    print(dest, 'axes:', [(a.axisTag,a.minValue,a.maxValue) for a in f['fvar'].axes])
    f = instancer.instantiateVariableFont(f, limits)
    buf = io.BytesIO(); f.save(buf); buf.seek(0); f = TTFont(buf)  # reload to avoid lazy-glyph issues
    opts = subset.Options(); opts.flavor='woff2'; opts.layout_features=['kern','liga','calt','ccmp','locl','mark','mkmk','onum','lnum','tnum','pnum']
    opts.name_IDs=[1,2]; opts.notdef_outline=True; opts.drop_tables+=['DSIG']
    s = subset.Subsetter(opts); s.populate(unicodes=codes); s.subset(f)
    f.flavor='woff2'; f.save(f'{OUT}/{dest}')

build(f'{FS}/archivo/files/archivo-latin-standard-normal.woff2','archivo-display.woff2',{'wdth':75,'wght':(500,800)})
build(f'{FS}/newsreader/files/newsreader-latin-standard-normal.woff2','newsreader-roman.woff2',{'opsz':16,'wght':(400,700)})
build(f'{FS}/newsreader/files/newsreader-latin-standard-italic.woff2','newsreader-italic.woff2',{'opsz':16,'wght':400})
