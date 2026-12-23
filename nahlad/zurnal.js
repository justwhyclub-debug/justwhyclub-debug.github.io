/* Žurnál na stránke Just Why Club: otvorí sa, pero z krabičky sa potiahne na stranu, píše sa,
   strana sa vytrhne a potiahne do krabičky. Tým sa odošle. */
(function(){
var $=function(i){return document.getElementById(i)},S=1,ox=0,oy=0,sc=$('sc'),pen=$('pen'),book=$('book'),rp=$('rp'),tx=$('tx'),msg=$('msg'),L=$('let'),G=null,D=null,busy=false;
var has=function(c){return sc.classList.contains(c)},ph=function(){return innerWidth<=760},bx=function(){return ph()?[230,800]:[has('bk')?896:810,560]}; /* roh krabičky */
$('dt').textContent=$('ldt').textContent=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function put(x,y,r){pen.style.left=x+'px';pen.style.top=y+'px';pen.style.transform='rotate('+r+'deg)'}
function home(){pen.className='';var b=bx();put(b[0]+46,b[1]+66,-13)}
function hint(){msg.textContent=has('writing')?'':L.className?'Now put it in the box':!has('bk')?'Open the journal':ph()?'Tap the page to write':has('open')?'Take the pen or click the page':'Click the page to write'}
function say(t){msg.textContent=t}
function tog(){if(L.className){drop();return}/* strana je vonku: klik na krabičku ju vloží */sc.classList.toggle('open');hint()}
$('tin').onclick=tog;document.querySelector('.hit').onclick=tog;$('tin').onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}};
function openBook(){sc.classList.add('bk');document.body.classList.add('jr');if(!has('writing')){if(!ph())sc.classList.add('open');home()}hint()}
function stop(){sc.classList.remove('writing');tx.contentEditable='false';if(document.activeElement)document.activeElement.blur();home()}
function shut(){if(busy)return false;T=null;D=null;fresh();if(L.className){tx.textContent=L.querySelector('p').textContent;L.className='';fresh()}stop();sc.classList.remove('open');sc.classList.remove('bk');document.body.classList.remove('jr');home();hint();return true}
window.JWC_journal={open:openBook,close:shut};
$('hit').onclick=openBook;tx.onclick=function(){if(!has('writing')&&!L.className&&!busy)write()};
function loc(e){var r=sc.getBoundingClientRect();return[(e.clientX-r.left)/S,(e.clientY-r.top)/S]}
function over(x,y){var r=rp.getBoundingClientRect(),q=sc.getBoundingClientRect();x=x*S+q.left;y=y*S+q.top;return x>r.left&&x<r.right&&y>r.top&&y<r.bottom}
function mv(e){var p=loc(e);put(p[0]-58,p[1]+69,-50);book.classList.toggle('hot',over(p[0]-58,p[1]+69))}
pen.onpointerdown=function(e){if(L.className||busy)return;G=1;try{pen.setPointerCapture(e.pointerId)}catch(_){}pen.className='drag';mv(e);say('Put it on the page');e.preventDefault()};
pen.onpointermove=function(e){if(G)mv(e)};
pen.onpointerup=pen.onpointercancel=function(e){if(!G)return;G=null;var p=loc(e);book.classList.remove('hot');if(over(p[0]-58,p[1]+69))write();else{home();hint()}};
pen.onkeydown=function(e){if(e.key==='Enter')write()};
function write(){sc.classList.add('writing');sc.classList.add('open');openBook();pen.className='wr';tx.contentEditable='true';tx.focus();
 var q=document.createRange();q.selectNodeContents(tx);q.collapse(false);var g=getSelection();g.removeAllRanges();g.addRange(q);hint();[30,250,500,850].forEach(function(t){setTimeout(nib,t)})}
function nib(){if(!has('writing'))return;var R=sc.getBoundingClientRect(),a=document.activeElement,r;
 if(a&&a.tagName==='INPUT'){r=a.getBoundingClientRect();var c=document.createElement('canvas').getContext('2d');c.font='500 13.6px Plex';return put((r.left-R.left)/S+3+Math.min(158,c.measureText(a.value).width),(r.bottom-R.top)/S-7,-50)}
 var g=getSelection(),q=g.rangeCount&&tx.contains(g.anchorNode)?g.getRangeAt(0).cloneRange():null;r=q&&q.getClientRects()[0];
 if(!r||!r.height){var b=tx.getBoundingClientRect(),n=(tx.innerText.replace(/\n$/,'').match(/\n/g)||[]).length;r={right:b.left+2*S,bottom:b.top+(29+32*n)*S}}
 put((r.right-R.left)/S+3,(r.bottom-R.top)/S-3,-50+Math.random()*3)}
tx.onpaste=function(e){e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};
tx.addEventListener('beforeinput',function(e){if(/^insert/.test(e.inputType)&&tx.innerText.length>=260)e.preventDefault()});
tx.oninput=function(){var n=0;while(tx.scrollHeight>322&&n++<300)document.execCommand('delete');nib();say(tx.innerText.trim()?'Pull the corner to tear out the page':'')};
document.addEventListener('selectionchange',nib);document.querySelectorAll('#book input').forEach(function(i){i.oninput=i.onfocus=nib;i.onpointerdown=function(e){if(!has('writing')){e.preventDefault();hint()}}});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(has('writing')){stop();hint()}}});
/* trhanie: roh (alebo „Tear out the page“) sa chytí a ťahá, strana sa otáča okolo horného konca trhliny */
var pg=$('pg'),T=null,M=null,A=11,PULL=170,k=function(){return ph()?1:.8},org=function(){return ph()?[40,16]:[450,112]},still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function bend(p){rp.classList.toggle('tr',p>0);/* papier povoľuje po kúskoch */var q=p*.75+Math.floor(p*9)/9*.25;pg.style.transform=p?'rotate('+(-A*q)+'deg)':''}
function fresh(){rp.classList.remove('out');pg.classList.remove('back');bend(0)}
function ready(){if(L.className||busy||T)return false;if(!tx.innerText.trim()){say('Write something first');return false}return true}
/* strana je vonku: prevezme ju L presne tam, kde bola */
function loose(g){var o=org(),z=k(),a=-A*Math.PI/180,v=[20*z,14*z],x=g[0]-v[0],y=g[1]-v[1],inp=document.querySelectorAll('#rp .lb input');
 L.querySelector('p').textContent=tx.innerText.replace(/\n$/,'');L.querySelectorAll('.lv').forEach(function(n,i){n.textContent=inp[i].value});tx.textContent='';
 L.style.cssText='transition:none;transform-origin:'+g[0]+'px '+g[1]+'px;transform:rotate('+-A+'deg);left:'+(o[0]+v[0]+x*Math.cos(a)-y*Math.sin(a)-g[0])+'px;top:'+(o[1]+v[1]+x*Math.sin(a)+y*Math.cos(a)-g[1])+'px';
 L.className='on';rp.classList.add('out');L.offsetWidth;L.style.transition='';L.style.transform=''}
function auto(p){T={auto:1};var t0=null;if(still)p=1;(function f(t){if(!T)return;if(t0===null)t0=t||0;var q=Math.min(1,p+((t||0)-t0)/620);bend(q);if(q<1)return requestAnimationFrame(f);
 T=null;loose([k()*270,k()*330]);var o=org();L.style.left=o[0]+16+'px';L.style.top=o[1]+8+'px';hint()})()}
function grab(e){if(e.button||!ready())return;stop();pg.classList.remove('back');var q=loc(e),o=org();T={q:q,g:[q[0]-o[0],q[1]-o[1]],p:0};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}say('Keep pulling');e.preventDefault()}
function pull(e){if(D)return lm(e);if(!T||T.auto)return;var q=loc(e);T.p=Math.min(1,Math.hypot(q[0]-T.q[0],q[1]-T.q[1])/PULL);bend(T.p);
 if(T.p===1){var g=T.g;T=null;loose(g);D=g;L.className='on drag cat';sc.classList.add('open');lm(e);setTimeout(function(){L.classList.remove('cat')},190);say('Now put it in the box')}}
function let_go(e){if(D)return lu(e);if(!T||T.auto)return;var p=T.p,c=e.type==='pointercancel';T=null;if(!c&&(p<.03||p>=.5))return auto(p);pg.classList.add('back');bend(0);hint()}
[$('tear'),$('cor')].forEach(function(b){b.onpointerdown=grab;b.onpointermove=pull;b.onpointerup=b.onpointercancel=let_go});
$('tear').onclick=function(e){if(e.detail===0&&ready()){stop();auto(0)}}; /* klávesnica */
function lm(e){if(D){var q=loc(e);L.style.left=q[0]-D[0]+'px';L.style.top=q[1]-D[1]+'px'}}
function lu(e){if(!D)return;D=null;var p=loc(e),b=bx(),tap=M&&e.type==='pointerup'&&Math.hypot(p[0]-M[0],p[1]-M[1])<6;M=null;if(tap||p[0]>b[0]-26&&p[1]>b[1]-140&&p[1]<b[1]+200&&e.type==='pointerup')drop();else{L.className='on';hint()}}
L.onpointerdown=function(e){if(busy)return;var q=loc(e);M=q;D=[q[0]-L.offsetLeft,q[1]-L.offsetTop];try{L.setPointerCapture(e.pointerId)}catch(_){}L.style.transformOrigin=D[0]+'px '+D[1]+'px';L.className='on drag';sc.classList.add('open');e.preventDefault()};
L.onpointermove=lm;L.onpointerup=L.onpointercancel=lu;
L.onkeydown=function(e){if(e.key==='Enter')drop()};

/* odoslanie: Google Apps Script pod justwhyclub@gmail.com, návod v jwc/formular.gs */
var ENDPOINT='https://script.google.com/macros/s/AKfycbyaUv9cDEfFjXbrPUAL4B120Py0Dqzb2sWLPdSAaT9pVbQz4s5sqdn9oJ8krrIsSx4U/exec';
function post(d){
 if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return Promise.resolve(); /* na Macu sa nič neposiela */
 return fetch(ENDPOINT,{method:'POST',body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(r){if(!r.ok)throw 0});
}
window.JWC_send=post; /* používa aj kartička na kresle (kartky.js) */
function send(t,n,m){return post({why:t,name:n,email:m,trap:$('hp').value})}
function drop(){if(busy)return;busy=true;sc.classList.add('open');say('');L.className='on';L.style.transformOrigin='50% 50%';L.style.pointerEvents='none';var b=bx(),w=L.offsetWidth,H=L.offsetHeight,m=416/w;L.style.left=b[0]+185-w/2+'px';L.style.top=b[1]-80-H/2+'px';L.style.transform='rotate(-4deg) scale('+.55*m+')';
 var inp=document.querySelectorAll('#rp .lb input'),t=L.querySelector('p').textContent,sent=send(t,inp[0].value,inp[1].value);sent.catch(function(){});
 setTimeout(function(){L.style.zIndex=3;L.style.top=b[1]+145-H/2+'px';L.style.transform='rotate(-4deg) scale('+.24*m+')'},430);
 setTimeout(function(){L.className='';fresh();sc.classList.remove('open');say('Sending');
  sent.then(function(){inp.forEach(function(i){i.value=''});say('Thank you. Your why is in the box.')},function(){tx.textContent=t;say('That did not send. Please write to justwhyclub@gmail.com')}).then(function(){busy=false})},930)}
home();hint();

pen.innerHTML='<svg viewBox="0 0 280 40">'+'<path d="M0 20L10 17V23Z" fill="#777" class="k"/><path d="M10 17L40 9V31L10 23Z" fill="#8E9296" class="k"/><path d="M40 9H244V31H40Z" fill="#C9CBCD" class="k"/><path d="M40 16H244M40 25H244" stroke="#17120e" stroke-width="1.3" opacity=".55"/><rect x="244" y="12" width="10" height="16" fill="#8E9296" class="k"/><rect x="254" y="15" width="20" height="10" rx="3" fill="#C9CBCD" class="k"/><path d="M168 4H246V11H174Q168 11 168 4Z" fill="#8E9296" class="k"/>'+'</svg>';
function fit(){var w=innerWidth,h=innerHeight-$('room').offsetTop;if(ph()&&has('writing')&&w===fit.w)return;fit.w=w;if(ph()){S=Math.min(w/620,(h-62)/980);ox=(w-620*S)/2;oy=Math.max(0,(h-62-980*S)/2)}else{S=Math.min(w/1280,h/760);ox=(w-1280*S)/2;oy=(h-800*S)/2-22*S}sc.style.transform='translate('+ox+'px,'+oy+'px) scale('+S+')'}
addEventListener('resize',function(){fit();if(!has('writing'))home()});fit();
})();
