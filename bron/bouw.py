# maakt ../index.html van de losse bestanden in deze map
import base64,json,pathlib
d=pathlib.Path(__file__).parent;r=lambda n:(d/n).read_text()
img={k:'data:image/webp;base64,'+base64.b64encode((d/(k+'.webp')).read_bytes()).decode() for k in['peppa','kop','papa','george','pluis']}
(d.parent/'index.html').write_text(f'''<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8">
<title>Beschonkendienst</title>
<meta name="claude:search" content="Dutch New Year's Eve party game for a laptop and projector: a parody of a stiff government website, haunted by life-size costume pigs. Teams of one or more play up to sixteen quick minigames with mouse, keyboard, webcam and microphone, and the page names the most fucked up team. Settings for rounds, strictness and games. Also: drunk test, dronken test, feestspel, drankspel.">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;700;800&family=PT+Serif&display=swap">
<style>
{r('stijl.css')}</style></head><body><div id="app"></div>
<script>
{{
const IMG={json.dumps(img)};
{r('games.js')}
{r('kern.js')}
Object.keys(IMG).forEach(pic);
const boot=d=>{{let v=null;try{{if(!d?.teams)d=JSON.parse(localStorage.getItem(KEY));if(!d){{const o=JSON.parse(localStorage.getItem('oudnieuw-minigames-1'));if(o?.teams)d={{ph:'setup',teams:o.teams,match:0}}}}v=JSON.parse(localStorage.getItem(KEY+'-vraag'));localStorage.removeItem(KEY+'-vraag')}}catch{{}}
 if(d?.teams&&V[d.ph])S={{...d,opt:{{...OPT,...d.opt}}}};if(v&&Date.now()-v[1]<30000)S.opt[v[0]]=true;V[S.ph]();setTimeout(gast,4000)}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
}}
</script></body></html>
''')
