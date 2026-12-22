# Builds the game into one file, index.html.  Needs: npm install, pip install fonttools brotli
import glob,re,subprocess,base64,os,io
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('build',exist_ok=True)
from fontTools import subset
from fontTools.ttLib import TTFont
subprocess.run(['node_modules/.bin/esbuild','src/main.js','--bundle','--minify','--format=iife','--target=es2020','--charset=utf8','--loader:.txt=text','--outfile=build/out.js','--log-level=error'],check=True)
js=open('build/out.js',encoding='utf8').read()
chars=set(''.join(open(f,encoding='utf8').read() for f in glob.glob('src/**/*.*',recursive=True)))|set(chr(i) for i in range(32,127))|set('ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろわをんー')
css=open('src/style.css',encoding='utf8').read();faces=''
def b64(p):return base64.b64encode(open(p,'rb').read()).decode()
for w in(700,900):
    f=TTFont(f'node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-{w}-normal.woff2');l=TTFont(f'node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-latin-{w}-normal.woff2')
    for nm,x,rng in(('j',f,''),('l',l,'unicode-range:U+0-FF,U+2000-206F;')):
        o=subset.Options();o.flavor='woff2';o.layout_features=['*'];s=subset.Subsetter(o);s.populate(text=''.join(chars));s.subset(x);p=f'build/z{nm}{w}.woff2';x.flavor='woff2';x.save(p)
        faces+=f"@font-face{{font-family:'Zen Maru';font-weight:{w};src:url(data:font/woff2;base64,{b64(p)}) format('woff2');{rng}}}\n"
faces+=f"@font-face{{font-family:Pook;src:url(data:font/woff2;base64,{b64('fonts/Pook.woff2')}) format('woff2')}}\n"
h=open('src/index.html',encoding='utf8').read().replace('/*CSS*/',css.replace('/*FONTS*/',faces)).replace('/*JS*/',js.replace('</script','<\\/script'))
open('index.html','w',encoding='utf8').write(h);print(len(h)//1024,'KB')
