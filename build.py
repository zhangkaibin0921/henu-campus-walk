from pathlib import Path
import json
files=['map','survey-data','render','sky','materials','library-approach','library','sketches','landscape','survey-sports','details','west-gate','other-gates','minor-gates','north-landmarks','marco-court','academic-detail','computing','zone-survey','zone-models','plaza-buildings','foliage','grounds','entry-evidence','entry-models','custom-entries','building-entries','interior-library','interior-teaching','interior-common','campus-finish','interior-engine','interior-render','lighting','avatar','ghost','app','entry-directory','indoor-ui']
files.insert(files.index('marco-court'),'square-landmarks')
files.insert(files.index('zone-models'),'zeng-hall')
files.insert(files.index('plaza-buildings'),'districts')
files.insert(files.index('plaza-buildings'),'campus-walk-details')
files.insert(files.index('campus-finish'),'perimeter')
project=Path(__file__).resolve().parent
root=project/'src'
code='\n'.join((root/(name+'.js')).read_text(encoding='utf8') for name in files)
cardfile=root/'survey-cards.json'
cards=cardfile.read_text(encoding='utf8') if cardfile.exists() else '{}'
code='const campusCardViews='+cards+';\n'+code
cover_path=root/'room-covers.json'
if cover_path.exists():
    covers=json.loads(cover_path.read_text(encoding='utf8'))
    code+='\n'+''.join("document.getElementById('tour"+kind.title()+"').style.backgroundImage='linear-gradient(0deg,#1e342fe6,transparent 90%),url("+covers[kind]+")';document.getElementById('tour"+kind.title()+"').classList.add('illustrated');" for kind in ('library','teaching'))
html=(root/'page.html').read_text(encoding='utf8').replace('/*__CODE__*/',code)
(project/'index.html').write_text(html,encoding='utf8')
