const directoryGates=destinations.flatMap((d,i)=>d.kind==='gate'?[{displayName:d.name,label:'校园出入口',gateIndex:i,source:referencePhotos[i][1],evidence:d.desc}]:[]);
function visitEntrance(e){
 if($('modal').open)$('modal').close();
 landGhost();closeRoomSession();
 if(e.gateIndex!==undefined){select(e.gateIndex,false);startWalk(true);return}
 walking=true;resumePoint=false;lastPlayer=null;focusedEntry=e;
 let spot=e.spawn;
 if(e.building.name!=='京友亭'&&!e.bookshop){const p=entryOffset(e,3.2);spot=clearEntryLine(e.landing,p)?p:e.landing}
 const [x,z]=spot,target=e.bookshop?e.landing:[e.x,e.z],yaw=Math.atan2(target[0]-x,z-target[1]);
 player={x,z,yaw,pitch:e.bookshop?-.22:.10};avatarHeading=yaw;stridePhase=0;gaitAmount=0;runBlend=0;
 keys.clear();$('sidebar').classList.remove('open');sceneMode();scene.focus({preventScroll:true});
}
function entrySearchText(value){
 const numbers=['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八'];
 return value.normalize('NFKC').toLowerCase().replace(/\d+/g,n=>numbers[Number(n)]||n).replace(/大门/g,'门').replace(/\s+/g,'');
}
function showEntryDirectory(){
 if(!ready)return;
 showDialog('建筑入口','<div class="door-search"><label for="doorQuery">搜索楼名或入口</label><input id="doorQuery" type="search" placeholder="如：药学院、学八公寓" autocomplete="off"></div><p class="door-count" id="doorCount" aria-live="polite"></p><div class="door-results" id="doorResults"></div>');
 const query=$('doorQuery'),results=$('doorResults');
 function refresh(){
  const term=entrySearchText(query.value),matches=[...buildingEntries,...directoryGates].filter(e=>
    [e.displayName+e.label,...(e.building?.aliases||[])].some(name=>entrySearchText(name).includes(term)));
  const buildings=matches.filter(e=>e.building),gates=matches.length-buildings.length;
  const count=[];if(buildings.length)count.push(buildings.length+' 个建筑入口');if(gates)count.push(gates+' 处校门');
  $('doorCount').textContent=matches.length?count.join(' · '):'没有匹配的入口，请试试楼名中的其他字。';
  results.replaceChildren();results.scrollTop=0;
  for(const e of matches){
   const row=document.createElement('div');row.className='door-row';
   const btn=document.createElement('button');btn.className='door-go';btn.type='button';
   btn.setAttribute('aria-label','前往'+e.displayName+' · '+e.label);
   const title=document.createElement('b'),sub=document.createElement('small'),arrow=document.createElement('span');
   title.textContent=e.displayName;sub.textContent=e.label+' · '+(e.evidence||'近似建模');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
   btn.append(title,sub,arrow);btn.onclick=()=>visitEntrance(e);row.append(btn);
   if(e.source&&/^https?:\/\//.test(e.source)){const link=document.createElement('a');link.href=e.source;link.target='_blank';link.rel='noopener';link.textContent='参考资料 ↗';row.append(link)}
   results.append(row);
  }
 }
 query.oninput=refresh;refresh();query.focus({preventScroll:true});
}
$('entryDirectory').onclick=showEntryDirectory;
function nearbyEntryName(){
 let nearest=null,best=16;
 for(const e of buildingEntries){const d=Math.hypot(e.x-player.x,e.z-player.z);if(d<best){nearest=e;best=d}}
 if(focusedEntry&&Math.hypot(focusedEntry.x-player.x,focusedEntry.z-player.z)<18)nearest=focusedEntry;
 return nearest?nearest.displayName+' · '+nearest.label:'';
}
