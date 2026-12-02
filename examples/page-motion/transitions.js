// Same-document route lab; no router dependency or network request.
let route='overview',refreshCount=0,sequence=0,nativeTransition=null;
const models=[{name:'Model Alpha',letter:'A',speed:'86.42',ttft:328},{name:'Model Beta',letter:'B',speed:'112.08',ttft:516},{name:'Model Gamma',letter:'G',speed:'76.35',ttft:194}];
const title=s=>'<h2 data-entrance tabindex="-1">'+s+'</h2>';
const stats=()=>'<div class="stats group" data-entrance><div class="tile"><div class="muted">Requests</div><div class="value" id="requests">'+(128.6+refreshCount*.1).toFixed(1)+'<span class="unit">K</span></div></div><div class="tile"><div class="muted">Throughput</div><div class="value" id="throughput">'+(86.4+refreshCount%5*.1).toFixed(1)+' <span class="unit">t/s</span></div></div><div class="tile"><div class="muted">TTFT</div><div class="value">328 <span class="unit">ms</span></div></div><div class="tile"><div class="muted">GPU</div><div class="value">76.8<span class="unit">%</span></div></div></div>';
const chart='<section class="panel chart group" data-entrance><h3>Performance</h3><svg viewBox="0 0 320 104" preserveAspectRatio="none" role="img" aria-label="Simulated throughput trend"><path d="M0 20H320M0 45H320M0 70H320M0 95H320" stroke="#ebebef" fill="none"/><path d="M0 83 20 70 40 77 60 54 80 64 100 40 120 48 140 31 160 44 180 22 200 38 220 15 240 32 260 12 280 20 300 7 320 9V104H0Z" fill="#6389c6" opacity=".1"/><path d="M0 83 20 70 40 77 60 54 80 64 100 40 120 48 140 31 160 44 180 22 200 38 220 15 240 32 260 12 280 20 300 7 320 9" stroke="#6389c6" stroke-width="2.2" stroke-linejoin="round" fill="none"/></svg></section>';
const table='<section class="panel group" data-entrance><h3>Models</h3><div class="table-scroll"><table><thead><tr><th>Model</th><th>TTFT</th><th>Tokens/s</th></tr></thead><tbody>'+models.map(m=>'<tr><td>'+m.name+'</td><td>'+m.ttft+' ms</td><td>'+m.speed+'</td></tr>').join('')+'</tbody></table></div></section>';
const icon=m=>'<span class="model-icon" aria-hidden="true">'+m.letter+'</span>';
function view(next){
  if(next==='overview')return title('Overview')+stats()+chart+table;
  if(next==='models')return title('Models')+'<div class="models group" data-entrance>'+models.map((m,i)=>'<button class="model-card" data-detail="'+i+'">'+icon(m)+'<span><strong>'+m.name+'</strong><small class="muted">'+m.speed+' t/s</small></span></button>').join('')+'</div>'+table;
  if(next==='activity')return title('Activity')+'<section class="panel group" data-entrance><h3>Recent events</h3>'+['Model loaded','Inference completed','Configuration updated','Connection restored'].map((n,i)=>'<div class="activity-row"><span>'+n+'</span><span class="muted">'+(i+1)+' min ago</span></div>').join('')+'</section>'+chart;
  const m=models[Number(next.split(':')[1])];
  return title('Model details')+'<button class="back" data-back>← Back to models</button><div class="hero group" data-entrance data-hero>'+icon(m)+'<div><strong>'+m.name+'</strong><div class="value">'+m.speed+' <span class="unit">t/s</span></div></div></div>'+chart;
}
function render(next,focus=true){
  route=next;page.innerHTML=view(next);page.scrollTop=0;
  document.querySelectorAll('.sidebar [data-route]').forEach(b=>{
    if(b.dataset.route===(next.startsWith('detail:')?'models':next))b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  if(focus)page.querySelector('h2')?.focus({preventScroll:true});
}
function clearNames(){
  page.classList.remove('vt-page');
  page.querySelectorAll('.shared-source').forEach(el=>el.classList.remove('shared-source'));
}
function stopTransition(){
  sequence++;
  if(nativeTransition){nativeTransition.skipTransition();nativeTransition=null;}
  clearNames();cancelEntrance();
}
function navigate(next,requested){
  if(next===route){if(nativeTransition){stopTransition();status('Navigation cancelled · current page retained');}return;}
  const old=route;
  stopTransition();
  const seq=sequence;
  let kind=motionPreference.matches?'none':requested;
  const sharedIndex=kind==='shared'?(next.startsWith('detail:')?Number(next.split(':')[1]):Number(old.split(':')[1])):null;
  const shared=kind==='shared'&&((old==='models'&&next.startsWith('detail:'))||(old.startsWith('detail:')&&next==='models'));
  const duration=kind==='crossfade'?200:kind==='shared'?360:220;
  function commit(){
    if(seq!==sequence)return;
    render(next);
    if(shared)page.querySelector(next==='models'?'[data-detail="'+sharedIndex+'"]':'[data-hero]')?.classList.add('shared-source');
  }
  function fallback(){
    if(seq!==sequence)return;
    if(route!==next)render(next);
    clearNames();
    if(!motionPreference.matches&&kind!=='none'&&typeof page.animate==='function'){
      if(kind==='crossfade')animateOwned(page,[{opacity:0},{opacity:1}],200);
      else lift(page,220,0,6,0);
    }
    status(kind==='none'||typeof page.animate!=='function'||motionPreference.matches?'Instant route':(kind==='crossfade'?'Fade (new content only)':'Fade Up')+' · '+Math.round((kind==='crossfade'?200:220)*motionScale())+'ms'+((kind==='shared'||kind==='crossfade')?' · native transition fallback':''));
  }
  if((kind==='crossfade'||shared)&&typeof document.startViewTransition==='function'){
    document.documentElement.style.setProperty('--vt-duration',duration*motionScale()+'ms');
    if(shared)page.querySelector(old==='models'?'[data-detail="'+sharedIndex+'"]':'[data-hero]')?.classList.add('shared-source');
    else page.classList.add('vt-page');
    try{
      const vt=document.startViewTransition(commit);
      nativeTransition=vt;
      status((shared?'Shared element':'Crossfade')+' · '+Math.round(duration*motionScale())+'ms');
      vt.updateCallbackDone.catch(()=>{});
      vt.ready.catch(()=>{if(seq===sequence){vt.updateCallbackDone.then(fallback,fallback);}});
      const finish=()=>{if(seq===sequence){nativeTransition=null;clearNames();}};
      vt.finished.then(finish,finish);
    }catch{fallback();}
  }else fallback();
}
document.querySelector('.sidebar nav').addEventListener('click',e=>{
  const b=e.target.closest('[data-route]');if(b)navigate(b.dataset.route,$('routeMotion').value);
});
page.addEventListener('click',e=>{
  const b=e.target.closest('[data-detail]');if(b)navigate('detail:'+b.dataset.detail,'shared');
  else if(e.target.closest('[data-back]'))navigate('models','shared');
});
$('replay').addEventListener('click',()=>{stopTransition();playEntrance();});
$('refresh').addEventListener('click',()=>{
  refreshCount++;
  const requests=$('requests'),throughput=$('throughput');
  if(requests)requests.firstChild.nodeValue=(128.6+refreshCount*.1).toFixed(1);
  if(throughput)throughput.firstChild.nodeValue=(86.4+refreshCount%5*.1).toFixed(1)+' ';
  status('Data refreshed · no page entrance replay');
});
motionPreference.addEventListener?.('change',()=>{stopTransition();if(motionPreference.matches)status('Reduced motion · instant');});
render('overview',false);
playEntrance();
