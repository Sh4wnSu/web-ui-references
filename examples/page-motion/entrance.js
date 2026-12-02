// Standalone native Web demo. Parameter defaults mirror design-tokens/page-motion.json.
const page = document.getElementById('page');
const $ = id => document.getElementById(id);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const presets = {
  fade:{duration:220,y:0,scale:1,blur:0,stagger:0},
  lift:{duration:300,y:8,scale:1,blur:0,stagger:0},
  blur:{duration:320,y:5,scale:1,blur:3,stagger:0},
  zoom:{duration:340,y:0,scale:.98,blur:0,stagger:0},
  stagger:{duration:320,y:8,scale:1,blur:0,stagger:40},
  spring:{duration:null,y:14,scale:.985,blur:0,stagger:0},
  depth:{duration:330,y:10,scale:1,blur:1,stagger:40},
  cascade:{duration:300,y:9,scale:1,blur:0,stagger:35}
};
const ease = 'cubic-bezier(.22,1,.36,1)';
const ownedAnimations = new Set();
const motionScale = () => Number($('speed').value);
const status = text => { $('motionStatus').textContent = text; };
function cancelEntrance() {
  for (const animation of ownedAnimations) animation.cancel();
  ownedAnimations.clear();
}
function animateOwned(el,frames,duration,delay=0,easing=ease) {
  if (!el || motionPreference.matches || typeof el.animate !== 'function') return null;
  const a=el.animate(frames,{duration:duration*motionScale(),delay:delay*motionScale(),easing,fill:'both'});
  ownedAnimations.add(a);
  a.onfinish=()=>{ownedAnimations.delete(a);a.cancel();};
  a.oncancel=()=>ownedAnimations.delete(a);
  return a;
}
function lift(el,duration,delay,y,blur,scale=1) {
  return animateOwned(el,[
    {opacity:0,transform:'translateY('+y+'px) scale('+scale+')',filter:blur?'blur('+blur+'px)':'none'},
    {opacity:1,transform:'none',filter:'none'}
  ],duration,delay);
}
// Semi-implicit Euler, 1 ms integration step, output every 8 ms.
// Position is dimensionless; velocity is in normalized units/second.
function sampleSpring(k,c,m,limitMs=1800) {
  let x=0,v=0,ms=0,settled=false;
  const samples=[{ms:0,x:0}];
  for(ms=1;ms<=limitMs;ms++){
    v+=(-k*(x-1)-c*v)/m*.001;
    x+=v*.001;
    settled=Math.abs(x-1)<.005&&Math.abs(v)<.02;
    if(ms%8===0||settled||ms===limitMs)samples.push({ms,x});
    if(settled)break;
  }
  const duration=Math.min(ms,limitMs);
  // Replace the near-rest or capped final sample with the exact resting state.
  samples[samples.length-1]={ms:duration,x:1};
  return {samples,duration,capped:!settled};
}
const read = id => Number($(id).value);
function syncControls(reset=false){
  const id=$('preset').value,p=presets[id];
  if(reset){
    $('duration').value=p.duration??300;
    $('distance').value=p.y;$('blur').value=p.blur;$('stagger').value=p.stagger;
  }
  $('duration').disabled=id==='spring';
  $('distance').disabled=['fade','zoom'].includes(id);
  $('blur').disabled=!['blur','depth'].includes(id);
  $('stagger').disabled=!['stagger','depth','cascade'].includes(id);
  $('springControls').hidden=id!=='spring';
  for(const [id,unit] of [['duration','ms'],['distance','px'],['blur','px'],['stagger','ms'],['stiffness',''],['damping',''],['mass','']])
    $(id+'Value').textContent=$(id).value+unit;
}
function playEntrance(){
  cancelEntrance();
  if(motionPreference.matches){status('Reduced motion · instant');return;}
  if(typeof page.animate!=='function'){status('Web Animations API unavailable · instant');return;}
  const id=$('preset').value,p=presets[id],d=read('duration'),y=read('distance'),b=read('blur'),gap=read('stagger');
  const groups=Array.from(page.querySelectorAll('[data-entrance]'));
  let total=d;
  if(id==='fade')animateOwned(page,[{opacity:0},{opacity:1}],d);
  else if(id==='lift')lift(page,d,0,y,0);
  else if(id==='blur')lift(page,d,0,y,b);
  else if(id==='zoom')lift(page,d,0,0,0,p.scale);
  else if(id==='spring'){
    const k=read('stiffness'),c=read('damping'),m=read('mass');
    const r=sampleSpring(k,c,m);
    animateOwned(page,r.samples.map(s=>({offset:s.ms/r.duration,opacity:Math.min(1,s.ms/110),transform:'translateY('+((1-s.x)*y)+'px) scale('+(.985+.015*s.x)+')'})),r.duration,0,'linear');
    status('Spring · '+Math.round(r.duration*motionScale())+'ms · ζ='+(c/(2*Math.sqrt(k*m))).toFixed(2)+(r.capped?' · sampling capped at 1800ms (final frame snapped)':' · settled'));
    return;
  }else if(id==='cascade'){
    const sequence=groups.flatMap(g=>g.matches('.stats')?Array.from(g.querySelectorAll('.tile')):[g]);
    sequence.forEach((g,i)=>lift(g,d,Math.min(i*gap,160),y,0));
    total=d+Math.min(Math.max(0,sequence.length-1)*gap,160);
  }else{
    if(id==='depth')animateOwned(page,[{backgroundColor:'#e8e8ee'},{backgroundColor:'#f5f5f7'}],Math.min(d,280));
    groups.forEach((g,i)=>lift(g,d,Math.min(i*gap,160),y,id==='depth'?b:0));
    total=d+Math.min(Math.max(0,groups.length-1)*gap,160);
  }
  status($('preset').selectedOptions[0].textContent+' · '+Math.round(total*motionScale())+'ms');
}
$('preset').addEventListener('change',()=>syncControls(true));
document.querySelectorAll('.parameters input').forEach(input=>input.addEventListener('input',()=>syncControls()));
syncControls(true);
