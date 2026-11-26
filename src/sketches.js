// Original field-guide illustrations, drawn for the six landmark cards.
const sketches = (() => {
  const paper = '#f3f0e4', ink = '#405848', pale = '#c8d0b9', glass = '#a2b4a1';
  const p = (d, fill = 'none', width = .72, stroke = ink) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const group = (x, y, scale, content) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
  const repeat = (count, fn) => Array.from({length: count}, (_, i) => fn(i)).join('');
  const coord = value => Math.round(value * 100) / 100;
  const line = (x, y, x2, y2, w = .52, color = ink) => p(`M${coord(x)} ${coord(y)}L${coord(x2)} ${coord(y2)}`, 'none', w, color);
  const tree = (x, y, s, flip = 1) => {
    const leaf = p('M-11 -10 Q-15 -12 -12 -16 Q-15 -19 -10 -21 Q-12 -24 -7 -26 Q-7 -31 -3 -29 Q0 -35 3 -30 Q8 -31 8 -26 Q13 -25 11 -21 Q16 -18 12 -16 Q15 -11 10 -11 Q7 -7 4 -10 Q0 -6 -4 -10 Q-8 -6 -11 -10Z','#c1cbb3',.6);
    return group(x,y,s,`<g transform="scale(${flip} 1)">`+leaf+
      p('M-.5 1 Q1 -8 -3 -17 M.5 -7 Q5 -15 8 -17 M-1 -9 L-8 -15 M-3 -20q-3 2 -6 0 M4 -22q-2 3 -5 2 M-10 -13q4 2 6 -1 M4 -11q3 -2 4 -5','none',.65)+
      p('M-12 1q8 -2 17 0m-10 1 12 -1','none',.45)+ '</g>');
  };
  function sheet(id, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><pattern id="ink-${id}" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0v3.6" stroke="#597461" stroke-width=".65"/></pattern></defs><rect width="260" height="120" fill="${paper}"/>${body}</svg>`;
  }
  function ground(y) {
    return p(`M4 ${y}q44 -1 79 0m5 0q93 -1 166 -1m-240 3 42 .1m146 -.5 31 0`,'none',.52,'#88977f');
  }
  function facade(id) {
    // The broad cantilever, flanking masonry blades and concave curtain wall
    // follow the university's frontal photograph of the Jinming library.
    const wing = p('M19 74 24 70 63 69 63 97 19 95Z','#dfdfcc')+
      p('M23 73 62 72M20 94 61 96')+
      repeat(3,r=>repeat(5,i=>p(`M${26+i*6.8} ${77+r*5.8}l4.4 -.12v2.6l-4.4 .12Z`,glass,.36)));
    const wingR = `<g transform="translate(260 0) scale(-1 1)">${wing}</g>`;
    const glassPanel = p('M74 39Q130 55 186 39L186 92Q130 99 74 92Z',glass)+
      p('M74 39 96 45 96 94 74 92ZM161 45 186 39 186 92 161 94Z',`url(#ink-${id})`,.42)+
      repeat(15,i=>{
        const x=76+i*7.7, f=1-Math.pow((x-130)/58,2);
        return line(x,39+7.7*f,x,91+4*f,.43);
      })+repeat(9,i=>p(`M74 ${42+5.7*i}Q130 ${57+4.96*i} 186 ${42+5.7*i}`, 'none',i%2?.43:.75))+
      repeat(6,i=>p(`M${102+10*i} 47v48`, 'none',1.05,'#788d79'))+
      p('M98 91V80H161V91M99 79Q129 81 161 79l-2 5h-58Z','#a6b29d')+
      repeat(5,i=>p(`M${105+i*12} 85v9`, 'none',1.15))+
      repeat(4,i=>p(`M${110+i*11} 92v-3.7h4.5V92Z`,'#596e60',.3));
    return wing+wingR+
      p('M53 27 205 26 207 95 183 96 183 39 76 39 76 96 55 95Z','#d9dcc7')+
      p('M53 27 205 26Q198 34 184 40Q129 54 74 39Q61 34 53 27Z','#778b79',.9)+
      p('M56 28 202 27Q197 32 190 34Q133 49 70 35Z',`url(#ink-${id})`,.4)+glassPanel+
      p('M53 27 76 39 76 97 54 96Z','#e5e5d2')+p('M184 39 205 26 206 95 184 97Z','#d4d9c5')+
      repeat(10,i=>line(55,36+i*5.8,74.7,44+i*5.6,.3,'#c0c6b2'))+
      repeat(9,i=>line(184.7,45+5.4*i,204,37+5.9*i,.3,'#b7c2ae'))+
      p('M52 26.3 205.5 25.4 206 26.8 53 28Z',paper,.66)+
      p('M54 96 77 98 184 98 207 95M47 98q85 5 168 -1 M40 100q81 4 179 -1')+
      p('M130.3 96V15.6 M129.5 96V45','none',.48)+
      p('M130.3 16q3 -1 6.5 1.5q-2 1.4 -6.5 .6Z','#798a74',.3);
  }
  const library = sheet('library',ground(96)+facade('library')+
    tree(13,97,.76)+tree(35,97,.48,-1)+tree(225,97,.53)+tree(248,97,.9,-1)+
    p('M101 103 70 114 M156 103l33 12 M67 106q69 2 133 -1 M8 111q18 0 33 -.4M219 108l23 -1','none',.47,'#87957f'));
  const lake = sheet('lake',ground(74)+
    repeat(9,i=>tree(13+i*29,75+(i%3),.49+(i%4)*.09,i%2?1:-1))+
    p('M-2 78q35 -6 75 -1t82 0q57 -7 108 -1l-2 33q-48 -13 -89 -10q-49 3 -91 -8q-38 -9 -83 -5Z','#d5ddcc',.68)+
    p('M0 80q28 -4 50 -3t45 2m19 .8q28 1 50 -4m3 0q35 -5 47 -2M0 85q36 -2 61 2m3 1 19 3m87 7q43 -3 87 9','none',.61)+
    repeat(43,i=>{const x=(i*37.7)%249,y=79+((i*11.13)%17)*(0.25+x/290);
      return p(`M${coord(x)} ${coord(y)}q${2+i%4} -.6 ${5+i%9} -.1`,'none',.38,'#7f9785');
    })+tree(16,86,1.65)+tree(31,84,1.1,-1)+tree(252,100,1.96,-1)+
    p('M153 105q41 -13 86 -5M154 106q31 -9 50 -8M19 90l19 -.4m-27 4 33 -.2M200 110l-4 -6m4 6 4 -9m.5 9 4 -7m32 1 4 -6','none',.68)+
    p('M96 75q20 -15 42 -.8l-2 1q-19 -8 -38 1Z',pale)+
    p('M96 73q22 -15 42 -.7m-39 -1v3m7 -6v3m8 -5v3m8 -3v3m8 -1v3m6 -.1v3','none',.64));
  const oval = (x,y,w,h,r=7) => `M${x+r} ${y}H${x+w-r}C${x+w+r} ${y} ${x+w+r-4} ${y+h} ${x+w-r-8} ${y+h}H${x+r-9}C${x-r-9} ${y+h} ${x-r} ${y} ${x+r} ${y}Z`;
  const track = sheet('track',ground(78)+
    repeat(15,i=>tree(5+i*17.7,74+(i%3),.34+(i%4)*.07))+
    p('M13 85 48 73 239 77 229 96 56 108 5 101Z','#dbe0cd',.4)+
    p('M30 60 83 54 104 55 50 63Z',pale)+p('M31 61v12m17 -11v14m19 -17v12m17 -16v13m16 -12v12')+
    repeat(5,i=>p(`M23 ${74+i}l70 -7 14 2`,'none',.5))+
    p(oval(31,76,199,29,18),'#afbba3',.72)+
    repeat(5,i=>p(oval(33+i*1.4,77+i*1.03,196-i*3,27-i*2.1,18-i*.8),'none',.43,paper))+
    p(oval(45,82.5,166,15,13),'#c9d2b9',.54)+
    p('M68 84 193 84 184 95 57 95Z M130 84l-9 11 M68 87h11l-4 5H62m127 -5h-11l-4 5h11','none',.65,paper)+
    '<ellipse cx="125" cy="89.5" rx="11" ry="3.2" fill="none" stroke="'+paper+'" stroke-width=".65"/>'+
    repeat(3,i=>{const x=[25,158,231][i],y=[39,34,43][i];return p(`M${x} 76V${y}m-1 37V${y+1}m-4 -2h11v3h-11Z`,pale,.58);})+
    p('M8 103q72 11 161 0m-35 8q41 -2 68 -6','none',.48,'#839580'));
  const gate = sheet('gate',ground(96)+group(52,20,.60,facade('gate'))+
    repeat(10,i=>tree(i<5?i*14:202+(i-5)*12,91,.65+(i%4)*.13))+
    p('M33 80 38 77 228 77 231 79 229 96 33 97Z','#d1d6c1')+
    p('M33 80 231 79 M34 86l196 -1m-196 7 195 -1','none',.58)+
    repeat(14,i=>line(38+i*14,79.7,38+i*14,95,.38,'#8c9b85'))+
    p('M12 99q1 -4 5 -3q3 -4 8 -2q4 -4 9 -1q6 -6 12 -2q9 -4 14 0q8 -4 15 0q6 -5 13 0q10 -4 18 0q10 -4 18 0q9 -4 17 0q7 -4 16 0q9 -4 16 0q10 -5 15 -1q13 -4 17 0q8 -4 14 0q9 -2 17 .5l14 7Z','#aab99f',.65)+
    p('M11 102q73 -4 237 -.5m-218 4q85 -1 180 -2','none',.53));
  function academicWing() {
    return p('M15 64 68 59 109 65 110 91 16 96Z','#d3d9c6')+
      p('M15 64 69 59 69 93 16 96Z','#dfe3ce')+
      repeat(4,r=>repeat(8,i=>p(`M${20+6*i} ${67+r*6-i*.56}l3.6 -.3v3.1l-3.6 .3Z`,glass,.43)))+
      repeat(4,r=>repeat(4,i=>p(`M${73+8*i} ${64+r*6+i*.8}l5 .7v3.1l-5 -.7Z`,glass,.43)))+
      p('M14 63.7 68 58.5 110 64.5M15 94.2l54 -4 39 -1','none',.67);
  }
  const academic=sheet('academic',ground(96)+academicWing()+`<g transform="translate(260 0) scale(-1 1)">${academicWing()}</g>`+
    p('M99 49 143 45 165 50 165 94 100 97Z','#e0e2cd')+
    p('M143 45 165 50 165 94 143 95Z','#c5ceba')+
    p('M98 49 142 45 166 50M103 47v-4l34 -3 6 2v3')+
    repeat(5,r=>repeat(6,i=>p(`M${103+i*6.5} ${53+r*8-i*.55}l3.5 -.3v4.9l-3.5 .3Z`,glass,.43)))+
    repeat(5,r=>repeat(3,i=>p(`M${146+i*5.7} ${52+r*8+i*.65}l3.2 .55v4.6l-3.2 -.5Z`,glass,.37)))+
    tree(12,97,.98,-1)+tree(59,98,.6)+tree(191,96,.7,-1)+tree(248,97,.95)+
    p('M93 103l19 -5m18 1 -5 12m26 -12 16 10m27 -6 35 .1m-210 3 27 -.5','none',.53,'#889982'));
  const plaza=sheet('plaza',ground(82)+group(58,23,.56,facade('plaza'))+
    repeat(12,i=>tree(i<6?i*13.8:186+(i-6)*13,83+(i%2)*2,.5+(i%3)*.13))+
    p('M0 91Q131 78 260 91v17Q126 87 0 110Z','#dddcca',.65)+
    repeat(5,i=>p(`M-3 ${92+i*3.8}Q125 ${77+i*1.2} 263 ${92+i*3.2}`,'none',.51,'#98a38b'))+
    repeat(13,i=>line(48+i*14.2,85+Math.pow((i-6)/4,2),-56+i*30.5,112,.47,'#a6ae98'))+
    repeat(5,i=>`<ellipse cx="${41+i*44}" cy="${89-Math.sin(i*Math.PI/4)*2.8}" rx="1.8" ry="1.7" fill="#84967e" stroke="${ink}" stroke-width=".47"/>`));
  return {library,lake,track,gate,academic,plaza};
})();
