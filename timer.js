/* Countdown timer, shared by index.html and the room packages made on seating.html.
   Everything lives inside mountTimer() so a package can carry its own copy (mountTimer.toString()).
   Keep it free of the text "</script" because it is pasted into a <script> element.

   mountTimer(options)
     root    element to draw into (default: document.body)
     key     prefix for saved settings, so several packages on one laptop keep separate timers (default "cd")
     lines   default text for the two lines under the clock, used until someone types their own
     seat    the Seat plan button: {href} for a link, {onClick} for a function, or null for none
     active  function returning false while the timer is hidden, so its keyboard shortcuts stay off
     keys    extra text for the shortcut hint
*/
function mountTimer(o){
  o=Object.assign({root:document.body,key:'cd',lines:['',''],seat:{href:'plan.html'},active:()=>true,keys:''},o||{});
  const CSS=`
.tm-wrap{min-height:100%;display:flex;flex-direction:column;padding:clamp(12px,2.5vw,32px) max(3vw,12px);gap:clamp(12px,2vw,24px)}
.tm-panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:clamp(16px,3vw,40px) clamp(8px,2vw,32px);flex:1;display:flex;flex-direction:column;justify-content:center;gap:clamp(12px,2vw,28px)}
.tm-clock{display:flex;justify-content:center;align-items:flex-start;font-family:"Inter Tight",Inter,sans-serif;font-weight:600;font-variant-numeric:tabular-nums;line-height:.9;letter-spacing:-.02em;font-size:clamp(64px,17.5vw,330px);user-select:none}
.tm-unit{display:flex;flex-direction:column;align-items:center}
.tm-unit b{font-weight:600}
.tm-unit small{font:500 clamp(12px,1.4vw,18px)/1 Inter,sans-serif;color:var(--mute);margin-top:.6em;letter-spacing:0}
.tm-sep{opacity:.35;padding:0 .04em}
.tm-clock.warn{color:var(--red)}
.tm-clock.done{color:var(--red);animation:tm-blink 1s steps(2,start) infinite}
@keyframes tm-blink{to{visibility:hidden}}
.tm-bar{height:8px;background:var(--line);border-radius:4px;overflow:hidden;max-width:1400px;width:100%;margin:0 auto}
.tm-bar i{display:block;height:100%;width:100%;background:var(--ink);transition:width .25s linear}
.tm-bar.warn i{background:var(--red)}
.tm-now{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;max-width:1400px;width:100%;margin:0 auto;font-size:clamp(15px,1.8vw,22px);color:var(--mute);font-variant-numeric:tabular-nums}
.tm-now b{color:var(--ink);font-weight:600}
.tm-lines{display:grid;gap:6px;max-width:1400px;width:100%;margin:0 auto}
.tm-lines input{width:100%;font-size:min(80px,9vw);line-height:1.2;text-align:center;font-weight:500;background:transparent;border:1px dashed transparent;border-radius:8px;padding:4px 8px}
.tm-lines input:hover{border-color:var(--line)}
.tm-lines input:focus{border-color:var(--mute);outline:none}
.tm-lines input::placeholder{color:var(--mute);opacity:.6}
.tm-ctl{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:center}
.tm-set{display:flex;gap:8px;align-items:center}
.tm-set label{display:flex;flex-direction:column;font-size:13px;color:var(--mute);gap:2px}
.tm-set input{width:76px;height:44px;font-size:18px;text-align:center;border:1px solid var(--line);border-radius:8px;background:var(--panel);font-variant-numeric:tabular-nums}
.tm-set input:disabled{opacity:.5}
.tm-pre{display:flex;flex-wrap:wrap;gap:6px}
.tm-btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;min-height:44px;padding:0 16px;border-radius:8px;border:1px solid var(--line);background:var(--panel);cursor:pointer;font-weight:500;white-space:nowrap}
.tm-btn:hover{border-color:var(--mute)}
.tm-btn:disabled{opacity:.45;cursor:default}
.tm-go{background:var(--ink);color:var(--panel);border-color:var(--ink);min-width:110px;font-weight:600}
.tm-go.pause{background:var(--red);border-color:var(--red);color:#fff}
.tm-hint{text-align:center;font-size:13px;color:var(--mute);margin:0}
.fs .tm-ctl,.fs .tm-hint{display:none}
.fs .tm-panel{border:0;border-radius:0}
.fs .tm-wrap{padding:0}`;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const box=document.createElement('div');box.className='tm-wrap';
  box.innerHTML=`<main class="tm-panel">
  <div class="tm-now"><span>Current time <b data-t="nowT">--:--</b></span><span data-t="endT"></span></div>
  <div class="tm-clock" data-t="clock" aria-live="off" role="timer">
    <div class="tm-unit"><b data-t="hh">01</b><small>hours</small></div><span class="tm-sep">:</span>
    <div class="tm-unit"><b data-t="mm">00</b><small>minutes</small></div><span class="tm-sep">:</span>
    <div class="tm-unit"><b data-t="ss">00</b><small>seconds</small></div>
  </div>
  <div class="tm-bar" data-t="bar"><i data-t="fill"></i></div>
  <div class="tm-lines">
    <input data-t="l1" maxlength="120" placeholder="Line 1 — click to type" aria-label="Text line 1">
    <input data-t="l2" maxlength="120" placeholder="Line 2 — click to type" aria-label="Text line 2">
  </div>
</main>
<section class="tm-ctl" aria-label="Timer controls">
  <div class="tm-set">
    <label>Hours<input data-t="ih" type="number" min="0" max="5" value="1" inputmode="numeric"></label>
    <label>Min<input data-t="im" type="number" min="0" max="59" value="0" inputmode="numeric"></label>
    <label>Sec<input data-t="is" type="number" min="0" max="59" value="0" inputmode="numeric"></label>
  </div>
  <div class="tm-set">
    <label>Started at<input data-t="st" type="time" style="width:130px"></label>
    <button class="tm-btn" data-t="sync" title="Count down from the start time, using the duration set">Sync</button>
  </div>
  <div class="tm-pre" data-t="pre"></div>
  <div class="tm-pre">
    <button class="tm-btn tm-go" data-t="go">Start</button>
    <button class="tm-btn" data-t="reset">Reset</button>
    <button class="tm-btn" data-t="full">Fullscreen</button>
    ${o.seat?(o.seat.href?`<a class="tm-btn" data-t="seats" href="${o.seat.href}">Seat plan</a>`:'<button class="tm-btn" data-t="seats">Seat plan</button>'):''}
  </div>
</section>
<p class="tm-hint" data-t="msg">Sync: set the duration and the time it started (e.g. 9:00 for 1 hour), then press Sync to show the time actually left.</p>
<p class="tm-hint">Maximum 5:00:00 · Click or press any key to silence the buzzer · Space start/pause · R reset · F fullscreen (Esc to exit)${o.keys}</p>`;
  o.root.appendChild(box);

  const MAX=5*3600,$=k=>box.querySelector(`[data-t="${k}"]`);
  const ih=$('ih'),im=$('im'),is=$('is'),go=$('go'),clock=$('clock'),bar=$('bar'),fill=$('fill'),msg=$('msg');
  const presets=[['5 min',300],['10 min',600],['15 min',900],['30 min',1800],['1 hr',3600],['2 hr',7200],['3 hr',10800],['5 hr',18000]];
  $('pre').innerHTML=presets.map(([t,s])=>`<button class="tm-btn" data-s="${s}">${t}</button>`).join('');
  if(o.seat&&o.seat.onClick)$('seats').onclick=o.seat.onClick;
  let total=3600,left=3600,end=0,running=false,tick=null,ac=null,beeped=false,alarm=[];
  const store={get(k){try{return localStorage.getItem(o.key+'-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem(o.key+'-'+k,v)}catch(e){}}};
  const pad=n=>String(n).padStart(2,'0');
  function render(){
    const s=Math.max(0,Math.ceil(left));
    $('hh').textContent=pad(Math.floor(s/3600));$('mm').textContent=pad(Math.floor(s%3600/60));$('ss').textContent=pad(s%60);
    fill.style.width=(total?s/total*100:0)+'%';
    const warn=s>0&&s<=60&&(running||s<total);
    clock.classList.toggle('warn',warn);bar.classList.toggle('warn',warn||s===0);
    clock.classList.toggle('done',s===0&&total>0);
    document.title=(running||s<total)?`${pad(Math.floor(s/3600))}:${pad(Math.floor(s%3600/60))}:${pad(s%60)} · Countdown`:(o.title||'Countdown Timer');
  }
  function readInputs(){
    const h=Math.min(5,Math.max(0,parseInt(ih.value)||0)),m=Math.min(59,Math.max(0,parseInt(im.value)||0)),s=Math.min(59,Math.max(0,parseInt(is.value)||0));
    const t=Math.min(MAX,h*3600+m*60+s);setInputs(t);return t;
  }
  function setInputs(t){ih.value=Math.floor(t/3600);im.value=Math.floor(t%3600/60);is.value=t%60}
  function setTime(t){stop();total=left=Math.min(MAX,t);beeped=false;setInputs(total);store.set('total',total);saveState();render()}
  function lock(on){[ih,im,is,...$('pre').querySelectorAll('.tm-btn')].forEach(e=>e.disabled=on)}
  function silence(){alarm.forEach(x=>{try{x.stop()}catch(e){}});alarm=[]}
  function beep(){
    if(!ac)return;silence();
    const comp=ac.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=4;comp.connect(ac.destination);
    const master=ac.createGain();master.gain.value=1;master.connect(comp);
    // buzzer: 5 rounds of 3 long blasts (about 10 seconds); any key or click stops it
    for(let r=0;r<5;r++)for(let b=0;b<3;b++){
      const t=ac.currentTime+r*2+b*.6;
      [0,1].forEach(k=>{const x=ac.createOscillator(),g=ac.createGain();x.type=k?'sawtooth':'square';x.frequency.value=k?523:784;
        x.connect(g);g.connect(master);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(k?.5:.8,t+.02);
        g.gain.setValueAtTime(k?.5:.8,t+.45);g.gain.exponentialRampToValueAtTime(.0001,t+.5);x.start(t);x.stop(t+.52);alarm.push(x)});
    }
  }
  // Browsers only allow sound after a click on the page, so unlock the buzzer on the first click or key.
  const unlock=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
  document.addEventListener('pointerdown',()=>{silence();unlock()});document.addEventListener('keydown',()=>{silence();unlock()});
  function start(){
    if(left<=0){const t=readInputs();if(!t)return;total=left=t;beeped=false}
    unlock();
    running=true;end=Date.now()+left*1000;setTimeout(saveState);lock(true);go.textContent='Pause';go.classList.add('pause');
    tick=setInterval(()=>{left=(end-Date.now())/1000;if(left<=0){left=0;stop();if(!beeped){beeped=true;beep()}}render()},100);render();
  }
  function stop(){running=false;clearInterval(tick);go.textContent=left>0&&left<total?'Resume':'Start';go.classList.remove('pause');lock(running||(left>0&&left<total));saveState()}
  // The countdown survives leaving the page and reloading: it is kept as an end time.
  function saveState(){store.set('state',JSON.stringify({total,left,end,running,beeped}))}
  function reset(){stop();total=left=readInputs();beeped=false;lock(false);go.textContent='Start';saveState();render()}
  go.onclick=()=>running?(stop(),render()):start();
  $('reset').onclick=reset;
  $('pre').onclick=e=>{const b=e.target.closest('[data-s]');if(b&&!b.disabled)setTime(+b.dataset.s)};
  [ih,im,is].forEach(i=>i.addEventListener('change',()=>{if(!running)setTime(readInputs())}));
  function toggleFull(){
    const on=!document.body.classList.contains('fs');
    document.body.classList.toggle('fs',on);
    try{if(on)document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
  }
  $('full').onclick=toggleFull;
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('fs')});
  document.addEventListener('keydown',e=>{
    if(e.target.tagName==='INPUT'||!o.active())return;
    if(e.code==='Space'){e.preventDefault();go.click()}
    else if(e.key==='r'||e.key==='R')reset();
    else if(e.key==='f'||e.key==='F')toggleFull();
    else if(e.key==='Escape')document.body.classList.remove('fs');
  });
  const stIn=$('st'),fmt=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  {const n=new Date();stIn.value=pad(n.getHours())+':'+(n.getMinutes()<30?'00':'30')}
  setInterval(()=>{
    $('nowT').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit',second:'2-digit'});
    $('endT').innerHTML=running?`Ends at <b>${fmt(new Date(end))}</b>`:(left>0&&left<total?'Paused':'');
  },250);
  $('sync').onclick=()=>{
    const [h,m]=stIn.value.split(':').map(Number);
    if(isNaN(h)||isNaN(m)){msg.textContent='Enter the time the countdown started.';return}
    const t=readInputs();if(!t){msg.textContent='Set a duration first.';return}
    const s=new Date();s.setHours(h,m,0,0);
    if(s.getTime()-Date.now()>12*3600e3)s.setDate(s.getDate()-1);
    const e=s.getTime()+t*1000;
    if(s.getTime()>Date.now()){msg.textContent=`${stIn.value} is later than now. Pick a start time that has passed, or press Start.`;return}
    stop();total=t;beeped=false;left=(e-Date.now())/1000;
    if(left<=0){left=0;render();msg.textContent=`A countdown that started at ${fmt(s)} ended at ${fmt(new Date(e))}.`;return}
    msg.textContent=`Synced: started ${fmt(s)}, ends ${fmt(new Date(e))}.`;
    start();
  };
  ['l1','l2'].forEach((k,i)=>{const el=$(k),v=store.get(k);el.value=v!==null?v:(o.lines[i]||'');el.addEventListener('input',()=>store.set(k,el.value))});
  const saved=parseInt(store.get('total'));
  // Read the saved countdown before setTime() overwrites it.
  let S=null;try{S=JSON.parse(store.get('state'))}catch(e){}
  setTime(saved>0&&saved<=MAX?saved:3600);
  // Pick up a countdown that was running or paused when the page was left.
  try{
    if(S&&S.total>0&&S.total<=MAX){
      total=S.total;setInputs(total);beeped=!!S.beeped;
      if(S.running){
        left=(S.end-Date.now())/1000;
        if(left>0){start();if(ac&&ac.state!=='running')msg.textContent='Countdown still running. Click anywhere on this page so the buzzer can sound at zero.'}
        else{left=0;beeped=true;stop();render()}
      }else if(S.left>0&&S.left<S.total){left=S.left;stop();render()}
    }
  }catch(e){}
}
