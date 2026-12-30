# Découpe le fichier compilé d'origine : page (balises et styles), données compressées, code du jeu.
import sys,re,os
src,dst=sys.argv[1:3]
L=open(src,encoding='utf8').read()
def prendre(debut,fin,nom,marque):
    global L
    i=L.index(debut)+len(debut); j=L.index(fin,i)
    open(os.path.join(dst,nom),'w',encoding='utf8').write(L[i:j]); L=L[:i]+marque+L[j:]
prendre('<script type="text/plain" id="f-jolt">','</script>','jolt.txt','@@JOLT@@')
prendre('<script type="text/plain" id="f-fil">','</script>','fil.txt','@@FIL@@')
i=L.index('<script type="module">')+len('<script type="module">'); j=L.rindex('</script>')
open(os.path.join(dst,'jeu.js'),'w',encoding='utf8').write(L[i:j]); L=L[:i]+'@@JEU@@'+L[j:]
for k,m in enumerate(re.findall(r'src:url\((data:font/woff2;base64,[^)]*)\)',L)):
    open(os.path.join(dst,f'police{k}.txt'),'w').write(m); L=L.replace(m,f'@@POLICE{k}@@')
open(os.path.join(dst,'page.html'),'w',encoding='utf8').write(L)
