const $=id=>document.getElementById(id),view=$('view'),scene=$('scene');
const paths={
 eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.4"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
 library:'<path d="M3 5q4-2 9 1 4-3 9-1v14q-5-2-9 1-5-3-9-1ZM12 6v14"/>',
 lake:'<path d="M2 15q3-3 6 0t6 0 7 0M2 19q3-3 6 0t6 0 7 0M6 12V8m-3 0 3-5 3 5Zm9 4V6m-3 0 3-5 3 5Z"/>',
 track:'<rect x="2.5" y="5" width="19" height="14" rx="7"/><rect x="6" y="8.5" width="12" height="7" rx="3.5"/>',
 gate:'<path d="M2 19h20M4 18V8l8-4 8 4v10M7 19v-8h10v8M4 8h16M10 19v-5h4v5"/>',
 academic:'<path d="m2 9 10-5 10 5-10 5ZM6 11v5q6 5 12 0v-5m4-2v7"/>',
 plaza:'<path d="m2 15 10-5 10 5-10 5ZM8 12l4-8 4 8m-4-8v7"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 0 1 5.3.6c0 1.8-2.7 2.1-2.7 4M12 17h.01"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 walk:'<circle cx="14" cy="4.5" r="2"/><path d="m6 12 4-2 2-3 3 1 2 4 3 1M13 9l-2 6 4 3 1 4m-5-8-2 5-4 2"/>',
 layers:'<path d="m2 8 10-5 10 5-10 5Zm1 5 9 5 9-5M3 17l9 5 9-5"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',tag:'<path d="M3 4h9l9 9-8 8-10-10Z"/><circle cx="8" cy="8.5" r="1.2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',frame:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/><circle cx="12" cy="12" r="2.1"/>'
};
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+paths[k]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const destinations=[
 {name:'金明图书馆',kind:'library',type:'标志建筑',english:'LIBRARY',desc:'面向明德广场的西门前，两条宽坡从南北两端升到同一座平台。中央石阶两边是修剪成带的红褐色灌木。沿任一侧坡道上行，转入四柱雨棚即可进馆。',at:[426,16,705],spawn:[378,722],face:1.28,pitch:.09,orbit:[-1.30,.29,119]},
 {name:'明德广场',kind:'plaza',type:'校园广场',english:'SQUARE',desc:'从西端一排矮石柱间走进去，砖红嵌块和灰色横向石带沿中轴排开。两侧的花床与成行庭院灯一直延伸到旗台附近。',at:[305,4,705],spawn:[298,702],face:1.571},
 {name:'镜如湖',kind:'lake',type:'湖泊水系',english:'LAKESIDE',desc:'从西岸隔水望去，红砖教学楼最靠湖的一端立着竖向玻璃塔。露台从塔侧伸出，楼脚下是灰石砌成的驳岸。',at:[385,4,897],spawn:[378,862],face:2.20},
 {name:'志义体育场',kind:'track',type:'运动场地',english:'STADIUM',desc:'从跑道往西看，主席台两侧的小阶梯夹着题字石面，上方是蓝色分层台面和成排座椅。主席台参照学校运动会照片，阶数、席位数和围栏位置为估建。',at:[887,5,587],spawn:[878,600],face:-1.55},
 {name:'综合教学楼',kind:'academic',type:'教学建筑',english:'ACADEMIC',desc:'从马可广场朝东看，玻璃幕墙上方是金色的“综合楼”三个字。南侧一号楼的B1室设有新华书店尚书房。',at:[652,24,675],spawn:[553,707],face:1.57},
 {name:'西大门',kind:'gate',type:'校园入口',english:'WEST GATE',desc:'面向金明大道的校园入口。低矮的校名石墙之后，明德广场和图书馆沿中轴依次展开。',at:[200,5,705],spawn:[176,705],face:1.571},
 {name:'马可广场',kind:'plaza',type:'下沉广场',english:'MARCO SQUARE',desc:'从东侧台阶向西看，浅色石板勾出四层草台的轮廓。广场东南侧的橘白猫取自校友相册里的一个瞬间，位置为场景设计。',at:[552,1,707],spawn:[600,712],face:-1.48,pitch:.06,orbit:[1.28,.55,193]},
 {name:'北大门',kind:'gate',type:'校园入口',english:'NORTH GATE',desc:'朝南进入校园，横向校名墙立在两条通道之间。石墙两端收在深色立柱上，两侧栽有常绿树。',at:[553,4,261],spawn:[553,241],face:Math.PI,pitch:.045,orbit:[3.02,.32,95]},
 {name:'东大门',kind:'gate',type:'校园入口',english:'EAST GATE',desc:'从东侧接近校门，可以看到红色竖碑上的金色校名。玻璃门房和深红色雨棚分立在入口处。',at:[931,5,701],spawn:[942,705],face:-1.52,pitch:.21,orbit:[1.46,.31,85]},
 {name:'生命科学学院',kind:'academic',type:'学院建筑',english:'LIFE SCIENCES',desc:'沿两侧银色扶手登上西门大台阶，院名下方能看到向外折出的玻璃门厅。抬头可见透空的顶层方框，两翼外墙有竖向管道。',at:[853,17,318],spawn:[819,319.1],face:1.571,pitch:.14,orbit:[-1.67,.33,130]},
 {name:'化学化工学院',kind:'academic',type:'学院建筑',english:'CHEMISTRY',desc:'从南侧靠近，白色高柱从平台升到檐口，后面的楼翼沿东西方向展开。',at:[757,17,304],spawn:[757,336],face:0,pitch:.17,orbit:[.14,.33,160]},
 {name:'北苑餐厅',kind:'academic',type:'校园生活',english:'BEIYUAN DINING HALL',desc:'餐厅在北部生活区斜向布置。转到鸟瞰视角，可以看到内凹屋顶、窄长的侧翼和两端的入口构件。',at:[820,9,408],spawn:[801.5,432.6],face:.59,pitch:.105,orbit:[-.69,.56,118]}
,...minorGateEntries.map(e=>({name:e.displayName||e.name,kind:'gate',type:'校园出入口',english:'SIDE GATE',desc:e.evidence,at:[e.x,2.5,e.z],spawn:e.spawn,face:Math.atan2(e.x-e.spawn[0],e.spawn[1]-e.z),pitch:.025,orbit:[Math.atan2(e.nx,e.nz),.36,59]}))
];
const referencePhotos=[
 ['图书馆西门与两侧坡道实景','https://zbcg.henu.edu.cn/xwtz/5707.chtml'],
 ['广场轴线航拍','https://www.henu.edu.cn/info/1068/1082.htm'],
 ['湖畔与琴键楼实拍','https://c040.pu.edu.tw/var/file/73/1073/img/907/810669802.pdf#page=2'],
 ['体育场实景','https://i.henu.edu.cn/info/1105/1316.htm'],
 ['综合教学楼正面照片','https://so1.360tres.com/t010894d5c0b2179267.jpg'],
 ['西门实景','https://ganbu.henu.edu.cn/info/1036/4225.htm'],
 ['广场与图书馆东侧实拍','https://zbcg.henu.edu.cn/xwtz/5707.chtml'],
 ['北门实景',otherGateReferences.north],['东门实景',otherGateReferences.east],
 ['学院迎新现场照片','https://bio.henu.edu.cn/info/1058/3665.htm'],
 ['学院门廊照片','https://y2.ifengimg.com/package/t_20121015__4294/images/huagongxueyuan.jpg'],
 ['校方示意图 · 北苑餐厅','https://kyc.henu.edu.cn/__local/2/C3/85/071BBDE78FE9842123BFA551A1A_1B97BBCF_2716B6.pdf#page=54']
,...minorGateEntries.map(e=>['校门位置资料',e.source])
];
const computerIndex=destinations.length;
destinations.push({name:computerCollege,kind:'academic',type:'学院建筑',english:'COMPUTER SCIENCE',desc:'从马可广场向北看，两列金色院名下方是学院玻璃正门。正门右侧的红褐色连廊通向软件学院，沿连廊下的铺装路可以穿到楼北侧。正门参照学院全景，连廊尺度为估建。',at:[532,14,606],spawn:[532,629],face:-.042,pitch:.20,orbit:[.12,.30,112]});
referencePhotos.push(['学院全景 · 院大门',computerPanorama]);
const aerialTour='https://www.bilibili.com/video/BV1eV4y1N7cF/';
const aerialCampus='https://www.bilibili.com/video/BV1vQ4y1B769/';
const shopThreshold=bookstoreDoor(CAMPUS.buildings.find(b=>b.name==='一号教学楼'));
const campusPlanCredit=['河南大学 · 金明校区平面示意图','https://kyc.henu.edu.cn/__local/2/C3/85/071BBDE78FE9842123BFA551A1A_1B97BBCF_2716B6.pdf#page=54'];
const eastField=surveyedCampusParts.sports.find(s=>s.name==='运动场');
const [[gateAX,gateAZ],[gateBX,gateBZ]]=eastField.fence.gates[0];
const fieldNorthGate=[(gateAX+gateBX)/2,(gateAZ+gateBZ)/2];
const [fitnessX,fitnessZ]=southFitness.point(-4,2);
const sportDestinations=[
 {name:'东苑操场',mini:'东苑操场',type:'田径场',english:'SOUTH ATHLETICS FIELD',desc:'小东门往南，红色环形跑道围着足球场。可以从北侧网栏开口直走进场，也可以从西侧通往排球场。本图将校方平面图上东苑公寓对面的“运动场”标为东苑操场。',at:[eastField.x,1.5,eastField.z],spawn:[fieldNorthGate[0],fieldNorthGate[1]-3],face:Math.PI,orbit:[.42,.96,173]},
 {name:'南区篮球场',mini:'篮球',english:'BASKETBALL',desc:'两组篮球场之间有一条横向步道。往北看是蓝色场面、绿色罚球区，往南是绿场红边。场色参照航拍，树位和篮架型号为估建。',at:[721,2,1051],spawn:[725,1051],face:.02,orbit:[.04,.91,160],credit:['航拍实景 · 约 23 秒',aerialTour+'?t=23']},
 {name:'南区网球场',mini:'网球',english:'TENNIS',desc:'南部的网球场成排分布，东边是篮球场。沿场间过道向西，过路就是南苑健身区和室外乒乓球桌。',at:[648,1,1048],spawn:[639.8,1013],face:0,orbit:[-.42,.95,118]},
 {name:'南苑健身区',mini:'健身区',english:'OUTDOOR FITNESS',desc:'从南苑网球场往西走，空地上一边是两排室外乒乓球桌，另一边有漫步机、双杠、转盘等健身器材。两区之间留有过道。桌数、器材款式和排布按现场描述估建。',at:[fitnessX,.9,fitnessZ],spawn:southFitness.point(7.5,6.5),face:-1.13,pitch:-.10,orbit:[.67,.50,31]},
 {name:'南区排球场',mini:'排球',english:'VOLLEYBALL',desc:'排球场在篮球场与东苑操场之间。航拍中，北面三排是蓝色场地，往南两排换成绿色，场地之间铺着砖红色面层。从东侧围网开口可前往操场。场色参照 2022 年的航拍。',at:[800,2,1042],spawn:[806,1049],face:0,orbit:[.39,1.02,111],credit:['校方航拍 · 球场分区（约 23 秒）',aerialTour+'?t=23']},
 {name:'南区羽毛球场',mini:'羽毛球',english:'BADMINTON',desc:'这片场地在排球场南端。走到底线旁，能看到较矮的球网和两侧并行的单、双打边线。',at:[790,1,1111],spawn:[790,1119],face:0,orbit:[.31,.91,44]},
 {name:'东门篮球场',mini:'篮球',english:'EAST GATE COURTS',desc:'从东门向南，先经过这片篮球场，再到轮滑场；向西可见创业中心。位置参照校方示意图，场线与篮架按球场用途估建。',at:[883,2,761],spawn:[883,776],face:0,orbit:[.39,.89,109]},
 {name:'轮滑场',mini:'轮滑场',english:'SKATING RINK',desc:'东门篮球场南边是轮滑场。校方平面图画出了东西向的长场地和两端的圆弧，这里按该轮廓留出一整块滑行面。铺面颜色为估建。',at:[884,1,826],spawn:[863,826],face:Math.PI/2,orbit:[.23,1.01,99]},
 {name:'北区网球场',mini:'网球',english:'NORTH TENNIS COURT',desc:'志义体育场西侧教学区的一片独立网球场，位置与朝向依据公开地图中的场地轮廓。',at:[730.68,1,588.88],spawn:[730,596],face:0,orbit:[.42,.94,43],credit:['OpenStreetMap · 网球场轮廓','https://www.openstreetmap.org/way/716761630']}
].map(d=>({kind:'track',type:'运动场地',credit:campusPlanCredit,...d}));
const zoneDestinations=[
 {name:'锥形报告厅',kind:'academic',type:'报告厅',english:'LECTURE HALL',desc:'物理楼旁的圆形基座收成尖锥。抬头看，银灰色外壳与深色环窗交替，一直延伸到顶部。',at:[481,12,964],spawn:[466,978],face:.80,pitch:.19,orbit:[-.79,.35,72],credit:['航拍实景 · 约 18 秒',aerialTour+'?t=18']},
 {name:'创业中心',kind:'academic',type:'校园建筑',english:'INNOVATION CENTER',desc:'沿湖斜街可以看到底层店面、上层横窗和向内弯的门廊。灰色屋面靠近湖的一侧有弧形挑檐。',at:[791,7,777],spawn:[766,755],face:2.18,pitch:.10,orbit:[-1.7,.44,136],credit:['航拍实景 · 约 145 秒',aerialCampus+'?t=145']},
 ...sportDestinations,
 {name:'南苑餐厅',kind:'academic',type:'校园生活',english:'DINING HALL',desc:'餐厅东面内凹，铺装前场连着生活区道路。从这里可进餐厅，切换鸟瞰可见南北两端的弧形屋架。门的具体开间和屋架尺度为估建。',at:[321,10,1282],spawn:[351,1282],face:-1.57,pitch:.11,orbit:[1.36,.60,86],credit:['建筑平面 · 南苑餐厅','https://www.openstreetmap.org/way/712735064']},
 {name:'孔子铜像',kind:'plaza',type:'校园雕塑',english:'CONFUCIUS',desc:'从计算机学院方向横过林荫路，孔子像立在靠下沉广场一侧的草地上。从北侧台阶走近，能看清石座上的“万世师表”。铜像高3.8米，与台阶的具体间距按现场描述估建。',at:[confuciusSite.x,courtElevation(confuciusSite.x,confuciusSite.z)+3,confuciusSite.z],spawn:[552,672],face:Math.atan2(confuciusSite.x-552,672-confuciusSite.z),pitch:.17,orbit:[-.63,.30,23],credit:['河南大学 · 铜像揭幕现场照片',confuciusSite.source]},
 {name:'新华书店',kind:'library',type:'校园书店',english:'CAMPUS BOOKSTORE',desc:'从综合楼一侧来到一号教学楼东端，走进 B1 招牌下的楼梯口。顺着楼体下方的台阶直走，平台尽头就是朝向综合楼的店门。靠近后按 E 开门，可直接走进尚书房。入口尺寸和室内陈设为估建。',at:[shopThreshold.x+bookstoreRun-1.8,.7,shopThreshold.z],spawn:shopThreshold.spawn,face:-Math.PI/2,pitch:-.25,orbit:[Math.PI/2,.23,6.2],credit:['河大发布 · 书店地址',bookstoreEvidence.sources[0].url]},
 {name:'琴键楼',kind:'academic',type:'临湖教学区',english:'LAKESIDE TEACHING WINGS',desc:'沿文澜路可从四段楼翼下穿过。抬头能看到层层挑廊、金属栏杆和透空的屋顶格栅；从湖对岸能看清端部的玻璃分格。',at:[387,9,952],spawn:[426.28,894],face:-2.54,pitch:.08,orbit:[-1.3,.45,139],credit:['河南大学 · 镜如湖畔楼翼实拍','https://www.henu.edu.cn/__local/D/F8/DC/48CF10639B15DE6C8663F8D5275_6CD425F9_17404.jpg']},
];
zoneDestinations.push(
 {name:'计算机学院与软件学院连廊',kind:'academic',type:'架空步行通道',english:'COLLEGE PASSAGE',desc:'从马可广场方向往北走，计算机学院在左、软件学院在右。两翼在头顶相连，顺着底层通道可以一直走到北侧步道。通行关系按现场反馈修正，通道宽度、梁高和灯具位置为估建。',at:[552,3.8,600.7],spawn:[552,614],face:0,pitch:.055,orbit:[.035,.16,44],credit:['学院入口全景',computerPanorama]},
 {name:'四号教学楼宣传栏',kind:'academic',type:'教学区步道',english:'TEACHING BUILDING 4',desc:'四号教学楼在综合楼东侧。从南面登上矮石阶，两排蓝色宣传栏沿砖铺过道相对排开，头顶是分格顶棚。向南走到二号楼东侧能看到绿色双桶。通道形式与桶身参照校方实拍，具体位置、长度和公告内容为估建。',at:[teachingNoticeWalk.x,1.45,teachingNoticeWalk.z],spawn:[teachingNoticeWalk.x,762.8],face:0,pitch:.025,orbit:[.21,.32,21],credit:['开封校区管委会 · 四号楼东南侧实拍',entryPhotoSources.report+'#page=109']},
 {name:'志义体育场西看台',kind:'track',type:'观赛看台',english:'WEST GRANDSTAND',desc:'从跑道向西，沿彩色座椅之间的灰色台阶上行。走到高处再转身，可以望见整片球场。主席台顶棚的蓝色金属板和交叉钢架参照校方检修照片，通道宽度、踏步数与构件尺寸为估建。',at:[836,4.5,624.5],spawn:[848.8,624.5],face:-Math.PI/2,pitch:.18,orbit:[1.24,.28,59],credit:['开封校区管委会 · 体育场遮阳棚实拍',entryPhotoSources.report+'#page=146']},
 {name:'图书馆西广场书形展架',kind:'library',type:'广场陈设',english:'OPEN BOOK DISPLAY',desc:'从明德广场往图书馆走，西门前的绿色矮台上摊着一本大书。走近能看见浅色弧面书页和露在外侧的红色封面。往北走到树下，是铺透水砖的非机动车停放区。外形与铺装参照校方照片，落点、书页纹样和车辆摆放为估建。',at:[westDisplay.x,.78,westDisplay.z],spawn:[390.4,696.5],face:1.25,pitch:-.06,orbit:[-1.25,.33,14],credit:['开封校区管委会 · 书形展架实拍',entryPhotoSources.report+'#page=118']},
 {name:'南苑五号公寓驿站旁通道',kind:'academic',type:'学生生活区',english:'SOUTH GARDEN PARCEL PASSAGE',desc:'沿南苑五号公寓侧面的红砖墙可以走到一架灰色钢梯。踏着金属踏板上到转台，能回望院子里的蓝色晾衣杆。钢梯、墙面与晾衣杆据驿站旁通道实拍复原，所在开间、朝向及级数为估建。',at:[419,2,1258],spawn:parcelPassage.world(-7.4,4.5),face:-1.73,pitch:.08,orbit:[-2.85,.42,22],credit:['开封校区管委会 · 南苑五号公寓驿站旁实拍',entryPhotoSources.report+'#page=124']},
 {name:'中州颐和酒店',kind:'academic',type:'西门片区',english:'ZHONGZHOU YIHE HOTEL',desc:'从东南角铺石前场拾级而上，穿过四根石柱，就能走到玻璃门厅。挑檐上方有红色中英文店名，客房楼西端也有红字。门廊外观参照实拍，尺寸、门位与室内陈设为估建。',at:[272,6,617.5],spawn:hotelFront.point(0,18),face:-Math.PI/4,pitch:.19,orbit:[.81,.31,53],credit:['中州颐和酒店 · 正门实拍',hotelFront.photo]},
 {name:'华苑餐厅',kind:'academic',type:'学生生活区',english:'HUAYUAN DINING HALL',desc:'沿餐厅西侧的铺装步道向北走，左手边是带斜向小径的绿地。升到楼顶上方，可见深色主屋面、北段浅蓝色矩形顶和东侧窄设备区。步道及屋面分区参照卫星影像，树位、构件高度与室内布局为估建。',at:[663,8,1168],spawn:[641,1168],face:1.57,pitch:.13,orbit:[-.75,.91,74],credit:['华苑餐厅及周边 · 卫星影像','https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=114.305036,34.813889&level=18']},
 {name:'南苑三号公寓',kind:'academic',type:'学生生活区',english:'SOUTH GARDEN RESIDENCE',desc:'东侧小路经过三号公寓端部。阳台有浅色立柱、分格窗和横向栏杆，底层入口退在柱后。外观参照校方东侧照片，栏杆尺寸及门位为估建。',at:southThird.focus,spawn:[southThird.spawn[0]+1.8,southThird.spawn[1]+3],face:-1.9,pitch:.21,orbit:[1.2,.24,50],credit:['开封校区管委会 · 三号公寓东侧照片','https://kfxq.henu.edu.cn/__local/4/51/41/40773BB5ABE7F68487C6B64596E_3D49094B_F9D2B4.pdf#page=126']},
 {name:'体育场东侧健身步道',kind:'track',type:'校园步道',english:'STADIUM FITNESS PATH',desc:'从志义体育场南门进来，往东可沿网栏内侧的红色步道向北走。校方记录了东侧健身步道，路线、宽度和垃圾桶位置按场地边界估建。',at:[fitnessWalk.path[9][0],1,fitnessWalk.path[9][1]],spawn:fitnessWalk.path[7],face:0,pitch:.03,orbit:[.60,.42,65],credit:['开封校区管委会 · 体育场东侧健身步道','https://kfxq.henu.edu.cn/__local/4/51/41/40773BB5ABE7F68487C6B64596E_3D49094B_F9D2B4.pdf#page=126']},
 {name:'曾宪梓楼',kind:'academic',type:'研究生教学楼',english:'ZENG XIANZI BUILDING',desc:'顺着校园道路可从底层柱间穿过曾宪梓楼，再往前走就是中州路。架空层西侧设有招标采购服务大厅。通道随现有地图路形建模，柱距、净高和厅门开间为估建。',at:zengHall.focus,spawn:zengHall.point(0,16),face:zengHall.heading,pitch:.045,orbit:[-.65,.24,70],credit:['河南大学教育发展基金会 · 教学楼冠名记录','https://edf.henu.edu.cn/news/news/show-1899.html']},
 {name:'雪垠湖',kind:'lake',type:'校园湖泊',english:'XUEYIN LAKE',desc:'湖边有红字“雪垠湖”刻石。沿岸可见垂柳和灰砖步道。刻石外形、题字颜色参照步行实拍，岸段及朝向为估建。',at:[snowStone.x,.9,snowStone.z],spawn:[snowStone.x-6,snowStone.z+2.2],face:1.22,pitch:.01,orbit:[-1.14,.31,19],credit:['校园实拍 · 湖名石与柳岸（约 54 秒）','https://www.bilibili.com/video/BV1qF411Y7uR/?t=53']},
 {name:'景兰苑',kind:'plaza',type:'地学文化园地',english:'JINGLAN GARDEN',desc:'地学楼旁的景兰苑里，冯景兰半身像立于浅色高台，苑内有焦桐和“焦桐记”。塑像参照学院揭幕合影，各景物之间的距离、碑形和人物面部为估建。',at:[jinglanSite.x,1.55,jinglanSite.z],spawn:[jinglanSite.x,jinglanSite.z+6.2],face:0,pitch:.04,orbit:[.20,.25,17],credit:['河南大学地理科学学院 · 景兰苑现场照片','https://cep.henu.edu.cn/info/1022/15791.htm']}
);
const firstZone=destinations.length;
const officeCourtSpawn=plazaArchitecture.courtPoint(39,0);
zoneDestinations.push({name:'行政楼内院',kind:'academic',type:'西门片区',english:'ADMINISTRATION COURTYARD',desc:'穿过两排树之间的灰色铺地，便进入弧形楼翼围合的内院。抬头能看到沿屋顶弯过去的一圈格栅。庭院开口与树列参照校方航拍，树数、树池和铺装尺寸为估建。',at:[251,6,802.7],spawn:officeCourtSpawn,face:Math.atan2(251-officeCourtSpawn[0],officeCourtSpawn[1]-802.7),pitch:.10,orbit:[2.27,.48,92],credit:['校方航拍 · 弧形内院与树列（约 48 秒）',aerialTour+'?t=48']});
for(const d of zoneDestinations){destinations.push(d);referencePhotos.push(d.credit)}
const nearbyPlaces=[...CAMPUS.places,...destinations.map(d=>({name:d.name,x:d.at[0],z:d.at[2]}))];
let focusedEntry=null,selected=6,walking=false,showLabels=true,ready=false,toastTimer,frameDirty=true,stateText='',vp,eye,previous=0;
const initial={x:493,z:707,theta:1.31,phi:.51,dist:450},cam={...initial},goal={...initial};
let thirdPerson=true,runToggle=false;
let player={x:366,z:705,yaw:1.571,pitch:.07},keys=new Set(),pins=[],lastPlayer=null,resumePoint=false,walkingFov=69;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function notify(t){const e=$('toast');e.textContent=t;e.classList.add('shown');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('shown'),2200)}
function updateCard(){const d=destinations[selected];$('reference').textContent=referencePhotos[selected][0]+' ↗';$('reference').href=referencePhotos[selected][1];const cardImage=campusCardViews[d.name];$('sketch').innerHTML=cardImage?'<img alt="'+d.name+'三维模型预览" src="'+cardImage+'">':sketches[d.kind];$('category').textContent=d.type+'  /  '+d.english;$('detailName').textContent=d.name;$('detailText').textContent=d.desc;
 Array.from($('list').children).forEach(b=>{const i=Number(b.dataset.index);b.classList.toggle('active',i===selected);b.setAttribute('aria-pressed',i===selected)});pins.forEach((p,i)=>p.classList.toggle('focus',i===selected))}
function select(i,focus=true){landGhost();closeRoomSession();focusedEntry=null;selected=i;resumePoint=false;updateCard();if(focus){const d=destinations[i];if(walking)startWalk(true);else{goal.x=d.at[0];goal.z=d.at[2];goal.dist=Math.max(300,430/Math.min(1,view.clientWidth/view.clientHeight));goal.phi=.73;if(d.orbit){goal.theta=d.orbit[0];goal.phi=d.orbit[1];goal.dist=d.orbit[2]/Math.min(1,view.clientWidth/view.clientHeight);if(d.name==='马可广场'){goal.x=535;goal.z=707}}frameDirty=true}if(innerWidth<=760)$('sidebar').classList.remove('open')}}
function showDialog(title,html){keys.clear();if(document.pointerLockElement)document.exitPointerLock();$('dialogTitle').textContent=title;$('dialogBody').innerHTML=html;$('modal').showModal()}
const overviewHint=matchMedia('(pointer:coarse)').matches?'单指旋转 · 双指缩放和平移':'拖动旋转 · 滚轮缩放 · 右键平移';
$('help').onclick=()=>showDialog('操作指南','<h3>鸟瞰地图</h3><p>拖动地图旋转，滚轮拉近或拉远。按住鼠标右键拖动可平移。触屏支持单指旋转、双指缩放和平移。</p><h3>步行漫游</h3><p>靠近楼门后按 <kbd>E</kbd> 或点「开门」，等门扇移开即可步行进楼。从室内原门可返回校园。图书馆与教学楼设有室内参照说明。选择地标，点击「从这里漫游」。用 <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> 移动，按住 <kbd>Shift</kbd> 奔跑，松开恢复默认步速；也可点击「奔跑」开关。方向键上下前进后退，左右转身。</p><p>拖动调整视线。单击场景可用鼠标自由环顾，<kbd>Esc</kbd> 释放鼠标。触屏可用左下方向键行走，拖动画面环顾。</p><p>按 <kbd>V</kbd> 或使用底部按钮原地切换第一和第三人称。点击「鸟瞰地图」可返回全校地图。</p><h3>幽灵模式</h3><p>按 <kbd>G</kbd> 或点「幽灵模式」起飞。用 WASD 平移，空格上升，C 下降，Shift 加速。松开按键会悬停。手机可长按「上升」「下降」。再次切换即可落到可步行处。</p>');
$('sources').onclick=()=>showDialog('地图资料与建模说明','<h3>建筑与水岸的位置</h3><p>校区平面图提供地标名称和分区。建筑轮廓、道路、水域和运动场结合 OpenStreetMap 地理数据配准。图书馆、马可广场与校门用作校准点。校区示意图、公共地图和不同年份的照片之间存在偏差。</p><p><a target="_blank" rel="noopener" href="https://kyc.henu.edu.cn/__local/2/C3/85/071BBDE78FE9842123BFA551A1A_1B97BBCF_2716B6.pdf#page=54">河南大学 · 校区示意图 ↗</a><br><a target="_blank" rel="noopener" href="https://www.openstreetmap.org/relation/9907800">© OpenStreetMap 贡献者 · 校区数据 ↗</a> · <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">ODbL 许可 ↗</a></p><h3>实景参照</h3><p>图书馆和马可广场分别参考西侧入口近照、东侧广场与航拍。基建处记载图书馆主体高 44.6 米。三座校门按各自的校方照片建模。普通楼栋的窗格、背面、树木位置和部分尺度沿用估建。</p><p><a target="_blank" rel="noopener" href="https://zbcg.henu.edu.cn/xwtz/5707.chtml">河南大学 · 马可广场与图书馆照片 ↗</a><br><a target="_blank" rel="noopener" href="https://ccce.henu.edu.cn/info/1534/85152.htm">化学化工学院 · 图书馆西入口 ↗</a><br><a target="_blank" rel="noopener" href="https://jjc.henu.edu.cn/info/1004/1002.htm">河南大学基建处 · 图书馆 ↗</a><br><a target="_blank" rel="noopener" href="https://ganbu.henu.edu.cn/info/1036/4225.htm">河南大学 · 校门影像 ↗</a><br><a target="_blank" rel="noopener" href="https://www.henu.edu.cn/info/1068/1082.htm">河南大学 · 明德广场航拍 ↗</a><br><a target="_blank" rel="noopener" href="https://cep.henu.edu.cn/xuanchuan10.14.pdf#page=7">学院画册 · 琴键楼与湖畔建筑 ↗</a><br><a target="_blank" rel="noopener" href="https://i.henu.edu.cn/info/1105/1316.htm">志义体育场 · 运动会实景 ↗</a><br><a target="_blank" rel="noopener" href="https://www.amap.com/place/B0HBMNISH3">高德地图 · 图书馆地点 ↗</a></p><h3>全校实景核对</h3><p>校门与中轴线对照校门正面照、校园管理记录及广场航拍。南部教学区核对锥形报告厅、临湖驳岸和教学翼朝广场的立面。球场和创业中心对照两段金明校区航拍。宿舍阳台参考公寓修缮清单，门位和未拍摄到的墙面仍为估建。两段航拍分别发布于2021年和2022年，未实测处不能代表当前现场尺寸。</p><p><a target="_blank" rel="noopener" href="https://www.bilibili.com/video/BV1eV4y1N7cF/">校园航拍 · 广场、体育区与南部湖岸 ↗</a><br><a target="_blank" rel="noopener" href="https://www.bilibili.com/video/BV1vQ4y1B769/?t=145">校园航拍 · 创业中心 ↗</a><br><a target="_blank" rel="noopener" href="https://kfxq.henu.edu.cn/__local/4/51/41/40773BB5ABE7F68487C6B64596E_3D49094B_F9D2B4.pdf#page=101">校区管委会 · 建筑与场地照片 ↗</a><br><a target="_blank" rel="noopener" href="https://huiji.zfcg.henan.gov.cn/cmsweb81e27e/henan/rootfiles/2025/08/11/532eaa503005419a9faf9fad2addfd62.pdf#page=57">公寓修缮工程量清单 · 房间与阳台 ↗</a><br><a target="_blank" rel="noopener" href="https://edf.henu.edu.cn/news/news/show-2434.html">河南大学 · 东门晚樱与明德广场银杏 ↗</a></p>');
$('closeModal').onclick=()=>$('modal').close();$('modal').onclick=e=>{if(e.target===$('modal')){let b=$('modal').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('modal').close()}};
$('openIndex').onclick=()=>$('sidebar').classList.toggle('open');$('closeIndex').onclick=()=>$('sidebar').classList.remove('open');
const indexOrder=[0,6,1,2,4,computerIndex,3,5,8,7,9,10,11,12,13,...zoneDestinations.map((_,i)=>firstZone+i)];
indexOrder.forEach((i,order)=>{const d=destinations[i];const b=document.createElement('button');b.className='landmark';b.dataset.index=i;b.innerHTML='<span class="item-icon">'+icon(d.kind)+'</span><b>'+d.name+'</b><span class="number mono">'+String(order+1).padStart(2,'0')+'</span>';b.onclick=()=>select(i);$('list').append(b);const p=document.createElement('button');p.className='map-pin';p.innerHTML=icon(d.kind)+d.name;p.onclick=()=>select(i);$('labels').append(p);pins[i]=p});$('total').textContent=String(destinations.length).padStart(2,'0');updateCard();
const landmarkSearch=$('landmarkSearch');
const landmarkAliases={'孔子铜像':'孔子像 孔子雕像 孔夫子像','东苑操场':'东操场 南田径场 南体育场 运动场','南区篮球场':'南区球场','南区网球场':'南苑网球场 南苑网球站','南苑健身区':'公园健身器材 乒乓球桌 乒乓球台 太空漫步机 肩部转盘 扭腰器'};
landmarkSearch.oninput=()=>{
 const query=landmarkSearch.value.trim().toLowerCase();
 let count=0;
 for(const button of $('list').children){
  const d=destinations[button.dataset.index];
  button.hidden=![d.name,d.type,d.english,landmarkAliases[d.name]||''].join(' ').toLowerCase().includes(query);
  if(!button.hidden)count++;
 }
 $('total').textContent=String(count).padStart(2,'0');$('noLandmarks').hidden=count>0;
};
landmarkSearch.onkeydown=e=>{
 if(e.key==='Enter')$('list').querySelector('.landmark:not([hidden])')?.click();
};
function sceneMode(){
 updateDoorControls();
 view.classList.toggle('walk',walking);view.classList.toggle('third',walking&&thirdPerson);$('overview').classList.toggle('active',!walking);$('overview').setAttribute('aria-pressed',!walking);for(const [id,on] of [['walk',walking&&thirdPerson],['first',walking&&!thirdPerson]]){const b=$(id);b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)}$('eyebrow').textContent=walking?'CAMPUS WALK':'CAMPUS OVERVIEW';$('mapTitle').textContent=walking?'校园漫游':'金明校区';$('subtitle').textContent=walking?destinations[selected].name:'河南大学 · 三维校园地图';$('hint').textContent=walking?'WASD 移动 · Shift 奔跑 · V 切换视角':overviewHint;$('state').textContent=walking?(thirdPerson?'第三人称':'第一人称'):'鸟瞰模式';$('zoomIn').title=walking?'缩小视野':'拉近';$('zoomOut').title=walking?'扩大视野':'拉远';stateText='';frameDirty=true;syncGhostUI()
}
function canWalk(x,z){const roomFree=roomCollision(x,z);if(roomFree!==null)return roomFree;if((!inside(x,z,CAMPUS.boundary)&&!inside(x,z,gateForecourt)&&!minorGateForecourts.some(p=>inside(x,z,p))&&!otherGateForecourts.some(p=>inside(x,z,p)))||nearBuilding(x,z,.48)||(wet(x,z)&&!lakeDeckAt(x,z)))return false;
 if(trees.some(t=>Math.abs(x-t[0])<1.4&&Math.abs(z-t[1])<1.4&&Math.hypot(x-t[0],z-t[1])<t[2]+.32))return false;return true}
function startWalk(force=false){if(!ready)return;if(walking&&!force)return;if(force||!resumePoint){landGhost();closeRoomSession();focusedEntry=null;}walking=true;const d=destinations[selected];
 if(!force&&resumePoint&&lastPlayer){player={...lastPlayer}}else{let [x,z]=d.spawn;if(!canWalk(x,z)){for(let k=1;k<=30;k++){const q=[x+Math.cos(k)*k*.28,z+Math.sin(k)*k*.28];if(canWalk(...q)){[x,z]=q;break}}}player={x,z,yaw:d.face,pitch:d.pitch??(d.kind==='library'?.16:.035)}}
 avatarHeading=(!force&&resumePoint&&lastPlayer)?(lastPlayer.heading??player.yaw):player.yaw;stridePhase=0;gaitAmount=0;runBlend=0;keys.clear();$('sidebar').classList.remove('open');sceneMode();scene.focus({preventScroll:true});notify(matchMedia('(pointer:coarse)').matches?'方向键移动，拖动画面环顾':'WASD 移动，拖动或单击画面环顾')}
function endWalk(){landGhost();if(walking){lastPlayer={...player,heading:avatarHeading};resumePoint=true;goal.x=player.x;goal.z=player.z;goal.dist=520;cam.x=goal.x;cam.z=goal.z;cam.dist=goal.dist}walking=false;$('toast').classList.remove('shown');keys.clear();if(document.pointerLockElement)document.exitPointerLock();sceneMode()}
function resetMap(){if(walking)endWalk();Object.assign(goal,initial,{x:525,z:842});goal.dist=fitDist();frameDirty=true}
function fitDist(){const aspect=view.clientWidth/view.clientHeight;for(let dist=850;dist<=4500;dist+=50){const h=dist*Math.cos(goal.phi),e=[goal.x+h*Math.sin(goal.theta),dist*Math.sin(goal.phi),goal.z+h*Math.cos(goal.theta)],m=matMul(perspective(.81,aspect,2,6000),look(e,[goal.x,0,goal.z]));if(CAMPUS.boundary.every(([x,z])=>{const [u,v]=project([x,0,z],m);return u>18&&u<view.clientWidth-18&&v>45&&v<view.clientHeight-70}))return dist}return 4500}
function setPerspective(third){thirdPerson=third;if(!walking)startWalk();else sceneMode()}
$('ghostToggle').onclick=toggleGhost;$('walk').onclick=()=>setPerspective(true);$('first').onclick=()=>setPerspective(false);
$('runToggle').onclick=()=>{runToggle=!runToggle;$('runToggle').setAttribute('aria-pressed',runToggle);frameDirty=true};
$('start').onclick=()=>startWalk(true);$('overview').onclick=()=>{if(walking)endWalk();else resetMap()};$('reset').onclick=resetMap;
function zoom(amount){if(walking)walkingFov=clamp(walkingFov+amount*27,42,85);else goal.dist=clamp(goal.dist*Math.exp(amount),62,4500);frameDirty=true}
$('zoomIn').onclick=()=>zoom(-.24);$('zoomOut').onclick=()=>zoom(.24);$('north').onclick=()=>{if(walking)player.yaw=0;else goal.theta=Math.round(goal.theta/(2*Math.PI))*2*Math.PI;frameDirty=true};
$('tagSwitch').onclick=()=>{showLabels=!showLabels;$('tagSwitch').setAttribute('aria-pressed',showLabels);frameDirty=true};
const moves=new Set('KeyW KeyA KeyS KeyD ArrowUp ArrowDown ArrowLeft ArrowRight ShiftLeft ShiftRight'.split(' '));
window.addEventListener('keydown',e=>{if($('modal').open||e.ctrlKey||e.metaKey||e.altKey||e.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(e.code==='KeyG'){e.preventDefault();if(!e.repeat)toggleGhost();return}if(!walking)return;if(ghostFlight&&(e.code==='Space'||e.code==='KeyC')){e.preventDefault();keys.add(e.code);return}if(e.code==='KeyV'){e.preventDefault();if(!e.repeat)setPerspective(!thirdPerson);return}if(!moves.has(e.code))return;e.preventDefault();keys.add(e.code)});window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();keys.add(b.dataset.key);b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.key)});
let pointers=new Map(),dragging=0,moved=0;
function pan(dx,dy){const s=cam.dist*.0011;goal.x=clamp(goal.x-dx*s*Math.cos(cam.theta)-dy*s*Math.sin(cam.theta),100,970);goal.z=clamp(goal.z+dx*s*Math.sin(cam.theta)-dy*s*Math.cos(cam.theta),220,1450)}
function turn(dx,dy){player.yaw+=dx*.003;player.pitch=clamp(player.pitch-dy*.0025,-1.18,1.22);frameDirty=true}
scene.oncontextmenu=e=>e.preventDefault();scene.onpointerdown=e=>{if(document.pointerLockElement)return;scene.focus({preventScroll:true});scene.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);dragging=e.button;moved=pointers.size>1?20:0};
scene.onpointermove=e=>{if(document.pointerLockElement||!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId),now=[e.clientX,e.clientY],dx=now[0]-prev[0],dy=now[1]-prev[1];moved+=Math.abs(dx)+Math.abs(dy);
 if(pointers.size===2&&!walking){const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)[1],a=Math.hypot(prev[0]-other[0],prev[1]-other[1]),b=Math.hypot(now[0]-other[0],now[1]-other[1]);if(a>4&&b>4)zoom(Math.log(a/b));pan(dx*.5,dy*.5)}
 else if(walking)turn(dx,dy);else if(dragging===2||e.shiftKey)pan(dx,dy);else{goal.theta-=dx*.005;goal.phi=clamp(goal.phi+dy*.003,.22,1.47)}
 pointers.set(e.pointerId,now);frameDirty=true};
scene.onpointerup=e=>{pointers.delete(e.pointerId);if(walking&&moved<4&&e.pointerType==='mouse'&&e.button===0&&scene.requestPointerLock){try{const p=scene.requestPointerLock();if(p&&p.catch)p.catch(()=>notify('拖动画面即可环顾'))}catch{notify('拖动画面即可环顾')}}};
scene.onpointercancel=e=>pointers.delete(e.pointerId);document.addEventListener('mousemove',e=>{if(walking&&document.pointerLockElement===scene)turn(e.movementX,e.movementY)});
scene.addEventListener('wheel',e=>{e.preventDefault();zoom(clamp(e.deltaY*.001,-.5,.5))},{passive:false});
function walkStep(dt){if(keys.has('ArrowLeft'))player.yaw-=dt*1.65;if(keys.has('ArrowRight'))player.yaw+=dt*1.65;
 if(ghostFlight){ghostStep(dt);return}
 const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown')),s=Number(keys.has('KeyD'))-Number(keys.has('KeyA')),norm=Math.hypot(f,s);
 const beforeX=player.x,beforeZ=player.z;
 const running=runToggle||keys.has('ShiftLeft')||keys.has('ShiftRight');
 if(norm){
 const ux=(Math.sin(player.yaw)*f+Math.cos(player.yaw)*s)/norm,uz=(-Math.cos(player.yaw)*f+Math.sin(player.yaw)*s)/norm;
 const a=geoXZ(player.x,player.z),b=geoXZ(player.x+ux,player.z+uz);
 const delta=dt*(running?RUN_SPEED:WALK_SPEED)/(1.14*Math.hypot(b[0]-a[0],b[1]-a[1])),dx=ux*delta,dz=uz*delta;
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.14)),sx=dx/steps,sz=dz/steps;
 for(let i=0;i<steps;i++){if(canWalk(player.x+sx,player.z))player.x+=sx;if(canWalk(player.x,player.z+sz))player.z+=sz;updateThreshold()}}
 const dx=player.x-beforeX,dz=player.z-beforeZ,distance=Math.hypot(dx,dz);
 const speed=distance/Math.max(.001,dt);
 gaitAmount+=(Math.min(1,speed/1.5)-gaitAmount)*(1-Math.exp(-dt*14));
 if(gaitAmount<.003)gaitAmount=0;
 runBlend+=((running&&distance>.0001?1:0)-runBlend)*(1-Math.exp(-dt*10));
 if(distance>.0001){
  stridePhase=(stridePhase+dt*(7.5+4.9*runBlend)*Math.min(1,speed/1.5))%(Math.PI*2);
  const heading=Math.atan2(dx,-dz),diff=heading-avatarHeading;
  avatarHeading+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*10));
 }
}
function updatePins(){
 if(walking&&(doorSession?.inside||focusedEntry&&Math.hypot(player.x-focusedEntry.x,player.z-focusedEntry.z)<18)){
  for(const pin of pins){pin.hidden=true;pin.style.display='none'}return;
 }
 let placed=[];for(const i of [selected,...destinations.map((_,i)=>i).filter(i=>i!==selected)]){const p=pins[i],d=destinations[i],[x,y,depth]=project(d.at,vp);
 let ok=showLabels&&depth>0&&x>39&&x<view.clientWidth-39&&y>39&&y<view.clientHeight-60&&(!walking||depth<230)&&!placed.some(b=>Math.abs(x-b[0])<83&&Math.abs(y-b[1])<26);
 if(ok&&(x<Math.min(245,view.clientWidth*.57)&&y<128||x>view.clientWidth-105&&y<68))ok=false;
 p.hidden=!ok;p.style.display=ok?'':'none';if(ok){p.style.left=x+'px';p.style.top=(y-12)+'px';placed.push([x,y])}}
}
const mini=$('mini'),mc=mini.getContext('2d');
function drawSportNames(size,scale){
 const labels=[],middle=size/2;
 mc.save();mc.setTransform(1,0,0,1,0,0);mc.font='bold 17px "Microsoft YaHei",sans-serif';mc.textAlign='center';mc.textBaseline='middle';mc.lineJoin='round';
 for(const d of sportDestinations){
  const x=middle+(d.at[0]-player.x)*scale,y=middle+(d.at[2]-player.z)*scale;
  const halfWidth=mc.measureText(d.mini).width/2;
  if(x-halfWidth<2||x+halfWidth>size-2||y<10||y>size-10)continue;
  const baseline=Math.abs(x-middle)<halfWidth+10&&Math.abs(y-middle)<16?middle+21:y;
  if(labels.some(b=>Math.abs(b.x-x)<halfWidth+b.halfWidth+4&&Math.abs(b.y-baseline)<19))continue;
  mc.lineWidth=4;mc.strokeStyle='#faf8e7';mc.strokeText(d.mini,x,baseline);mc.fillStyle='#26463b';mc.fillText(d.mini,x,baseline);
  labels.push({x,y:baseline,halfWidth});
 }
 mc.restore();
}
function drawMini(){if(doorSession?.inside){drawInteriorMap();return}const m=mini.width;mc.setTransform(1,0,0,1,0,0);mc.clearRect(0,0,m,m);const half=138,px=m/(2*half);mc.setTransform(px,0,0,px,m/2-player.x*px,m/2-player.z*px);mc.drawImage(terrain,-300,-100,1800,1800);
 for(const b of CAMPUS.buildings){
  const dim=bounds(b.p);if(Math.abs(dim.x-player.x)>half+dim.w/2||Math.abs(dim.z-player.z)>half+dim.d/2)continue;
  const footprints=b===computingComplex.hallBuilding?computingComplex.groundWings:[b.p];
  for(const p of footprints){
   mc.beginPath();p.forEach(([x,z],i)=>i?mc.lineTo(x,z):mc.moveTo(x,z));mc.closePath();mc.fillStyle=b.kind==='library'?'#839487':'#aaa99a';mc.fill();
  }
 }
 for(const e of buildingEntries){if(Math.abs(e.x-player.x)>half||Math.abs(e.z-player.z)>half)continue;mc.beginPath();mc.arc(e.x,e.z,e===focusedEntry?3.2:1.65,0,Math.PI*2);mc.fillStyle=e===focusedEntry?'#9d4829':'#466959';mc.fill()}
 if(showLabels)drawSportNames(m,px);
 mc.setTransform(1,0,0,1,m/2,m/2);mc.rotate(player.yaw);mc.beginPath();mc.moveTo(0,-12);mc.lineTo(8,8);mc.lineTo(0,5);mc.lineTo(-8,8);mc.closePath();mc.fillStyle='#a64f32';mc.strokeStyle='#ffffef';mc.lineWidth=2.5;mc.stroke();mc.fill()}
let lastWaterFrame=0;
function frame(now){requestAnimationFrame(frame);if(!ready)return;const dt=Math.min(.045,(now-previous)/1000||.016);previous=now;let changed=frameDirty;
 if(walking){if(tickRoom(dt))changed=true;if(keys.size||gaitAmount>0){walkStep(dt);changed=true}}else{const a=1-Math.exp(-10*dt);for(const k in cam){const diff=goal[k]-cam[k];if(Math.abs(diff)>.0001){cam[k]+=diff*a;changed=true}else cam[k]=goal[k]}}
 if(visibleMirror===1&&now-lastWaterFrame>125){changed=true;lastWaterFrame=now}if(!changed)return;frameDirty=false;let target,angle,showBody=false;
 if(walking){if(thirdPerson){({eye,target,showBody}=chaseCamera())}else{eye=[player.x,actorFloor()+1.71,player.z];const cp=Math.cos(player.pitch);target=[eye[0]+Math.sin(player.yaw)*cp,eye[1]+Math.sin(player.pitch),eye[2]-Math.cos(player.yaw)*cp]}angle=walkingFov*Math.PI/180;
 const nearby=nearbyPlaces.reduce((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)<Math.hypot(b.x-player.x,b.z-player.z)?a:b);const doorName=indoorZone()||nearbyEntryName();const label=ghostFlight?'悬浮高度 '+Math.max(0,Math.round((ghostFlight.y-groundLevel(player.x,player.z))*1.14))+' 米 · '+(indoorZone()||nearby.name):doorName||'当前位置 · '+nearby.name+'附近';if(stateText!==label){$('subtitle').textContent=label;stateText=label}}
 else{const h=cam.dist*Math.cos(cam.phi);eye=[cam.x+h*Math.sin(cam.theta),cam.dist*Math.sin(cam.phi),cam.z+h*Math.cos(cam.theta)];target=[cam.x,0,cam.z];angle=.81}
 vp=matMul(perspective(angle,view.clientWidth/view.clientHeight,walking?.15:2,5500),look(eye,target));
 drawGL(vp,eye,walking,target,angle);if(showBody)drawAvatar();updatePins();if(walking){drawMini();updateDoorControls()}$('needle').style.transform='rotate('+(walking?-player.yaw:Math.atan2(Math.sin(cam.theta),Math.cos(cam.theta)*Math.sin(cam.phi)))+'rad)';
 if(!walking){const px=view.clientHeight/(2*Math.tan(angle/2)*cam.dist*1.14),m=px*100>125?50:px*100<42?200:100;$('scaleMark').firstElementChild.textContent='约 '+m+' m';$('scaleMark').lastElementChild.style.width=(m*px)+'px'}
}
function boot(){try{vertices=new SceneVertices();buildLandscape();buildDetails();buildCampusFinish();if(!initGL())throw Error('WebGL unavailable');ready=true;cam.dist=goal.dist=Math.max(355,Math.min(790,396*view.clientHeight/view.clientWidth));sceneMode();requestAnimationFrame(frame)}catch(e){console.error(e);$('subtitle').textContent='三维场景未能启动';showDialog('三维场景未能启动','<p>请用支持 WebGL 的新版 Chrome、Edge、Firefox 或 Safari 打开本页，并在浏览器中启用图形加速。</p>')}}
window.addEventListener('resize',()=>{frameDirty=true});scene.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;notify('图形上下文中断，正在等待恢复')});scene.addEventListener('webglcontextrestored',()=>location.reload());boot();
