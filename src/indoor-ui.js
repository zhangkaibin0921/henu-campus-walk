function updateDoorControls(){
 const e=doorCandidate(),s=doorSession,prompt=$('doorPrompt');
 const near=e&&(!s||Math.hypot(player.x-e.x,player.z-e.z)<4.55);
 prompt.hidden=!near;const verb=s&&s.r.e===e&&s.target?'关门':'开门';
 if(near){const t=(matchMedia('(pointer:coarse)').matches?'':'E · ')+verb;
  if(prompt.textContent!==t)prompt.textContent=t;prompt.setAttribute('aria-label',verb+' · '+e.displayName)}
 $('roomNotes').hidden=!s?.inside;
 const insideNow=Boolean(s?.inside);if(view.classList.contains('indoors')!==insideNow)view.classList.toggle('indoors',insideNow);
}
$('doorPrompt').onclick=()=>{toggleRoomDoor();scene.focus({preventScroll:true})};
window.addEventListener('keydown',e=>{
 if(e.code!=='KeyE'||!walking||$('modal').open||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
 e.preventDefault();if(!e.repeat)toggleRoomDoor();
});
$('roomNotes').onclick=()=>{
 const r=doorSession?.r;if(!r)return;
 const data=r.kind==='library'?libraryInteriorEvidence:r.kind==='teaching'?teachingInteriorEvidence:r.kind==='bookstore'?bookstoreEvidence:{text:'按楼栋用途估建入口公共区。室内陈设和空间尺度用于校园漫游。',sources:[]};
 showDialog(r.e.displayName+' · 室内参照','');
 const body=$('dialogBody'),p=document.createElement('p');p.textContent=data.text;body.append(p);
 for(const item of data.sources){const line=document.createElement('p'),a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener';a.textContent=item.title+' ↗';line.append(a);body.append(line)}
};
function showcaseEntry(name){
 return buildingEntries.find(e=>name==='library'?e.building.kind==='library':e.building.name==='综合教学楼西廊');
}
function startInteriorTour(kind){
 const e=showcaseEntry(kind);if(!e)return;visitEntrance(e);
 const [x,z]=e.landing;player.x=x;player.z=z;player.yaw=Math.atan2(e.x-x,z-e.z);player.pitch=.035;avatarHeading=player.yaw;
 // The visitor starts outside and walks across the threshold after seeing the leaves open.
 toggleRoomDoor();notify('向前走进'+(kind==='library'?'图书馆':'教学楼')+'，返回同一扇门即可出楼');
}
$('tourLibrary').onclick=()=>startInteriorTour('library');
$('tourTeaching').onclick=()=>startInteriorTour('teaching');
