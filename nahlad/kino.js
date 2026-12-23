(function(){
var $=function(i){return document.getElementById('k-'+i)},F=window.JWC_FILES.filter(function(f){return f.yt}),IMG='jwc/foto/',sc=$('sc'),my=$('my'),hall=$('hall'),S=1,cur=null,des=1,D=null,busy=false,NAR=false;
/* ---- scéna ---- */
(function(){var h='',i,x;
 /* tabuľa */
 h+='<path fill="#0047AB" d="M66 74H734V138H66Z"/><path fill="#F4EFE3" d="M66 138H734V322H66Z"/><path fill="#7C7F84" d="M56 322H744V338H56Z"/><path fill="#7C7F84" d="M56 62H744V76H56Z"/>';
 for(i=0;i<21;i++)h+='<circle cx="'+(80+i*32)+'" cy="69" r="4.6" fill="#EFC75A" class="thin"/>';
 for(i=1;i<4;i++)h+='<path class="thin" stroke-opacity=".35" d="M66 '+(138+i*46)+'H734"/>';
 h+='<text class="n" x="400" y="119" text-anchor="middle" font-family="Plex" font-weight="500" font-size="38" letter-spacing="1" fill="#F4EFE3">TODAY’S SCREENING</text>';
 /* pokladňa */
 h+='<path fill="#0047AB" d="M206 338H606V760H206Z"/><path fill="#B8402B" d="M190 338H622V356L606 392H206Z"/><rect x="286" y="352" width="240" height="40" fill="#F4EFE3"/><text class="n" x="406" y="382" text-anchor="middle" font-family="Plex" font-weight="500" font-size="28" letter-spacing="5" fill="#B8402B">TICKETS</text>';
 h+='<rect x="242" y="412" width="328" height="224" fill="#EFC75A"/><path class="thin" d="M242 440H570M270 412V636M542 412V636" stroke-opacity=".5"/>';
 h+='<path fill="#C99A62" d="M190 636H622V664H190Z"/><path fill="#17120e" d="M330 644H482V652H330Z"/>';
 h+='<path fill="#B8402B" d="M206 664H606V760H206Z"/>';for(x=246;x<606;x+=40)h+='<path class="thin" stroke-opacity=".6" d="M'+x+' 664V760"/>';
 /* vstup do kina */
 h+='<path fill="#0047AB" d="M826 184H1210V760H826Z"/><path fill="#B8402B" d="M844 270H1192V760H844Z"/><path fill="#17120e" d="M866 292H1170V760H866Z"/><rect x="812" y="176" width="412" height="88" fill="#F4EFE3"/><path fill="#C3C7CB" d="M806 162H1230V178H806Z"/><path fill="#B8402B" d="M806 262H1230V282H806Z"/><text class="n" x="1018" y="238" text-anchor="middle" font-family="Plex" font-weight="500" font-size="50" letter-spacing="3" fill="#B8402B">THE CINEMA</text>';for(i=0;i<14;i++)h+='<circle cx="'+(823+i*30)+'" cy="272" r="5" fill="#EFC75A" class="thin"/>';
 h+='<path fill="#9E3324" d="M866 292H1016Q1000 470 912 560Q900 660 910 760H866Z"/><path fill="#9E3324" d="M1170 292H1020Q1036 470 1124 560Q1136 660 1126 760H1170Z"/>';
 [[896,900,884],[930,930,895],[966,948,905]].forEach(function(p){h+='<path class="thin" stroke-opacity=".7" fill="none" d="M'+p[0]+' 292Q'+p[1]+' 460 '+p[2]+' 552"/><path class="thin" stroke-opacity=".7" fill="none" d="M'+(2036-p[0])+' 292Q'+(2036-p[1])+' 460 '+(2036-p[2])+' 552"/>'});
 h+='<path fill="#EFC75A" d="M868 548L914 556V572L868 566Z"/><path fill="#EFC75A" d="M1168 548L1122 556V572L1168 566Z"/>';
 h+='<path fill="#C99A62" d="M972 640H1064V760H972Z"/><path fill="#DDB680" d="M960 616H1076V642H960Z"/><rect class="slot" x="978" y="624" width="80" height="9" fill="#17120e"/><text class="n" x="1018" y="690" text-anchor="middle" font-family="Plex" font-weight="500" font-size="14" fill="#17120e">TICKET</text><text class="n" x="1018" y="708" text-anchor="middle" font-family="Plex" font-weight="500" font-size="14" fill="#17120e">HERE</text>';
 h+='<path d="M30 760H1250" fill="none"/>';$('bg').innerHTML=h;
 /* drevená stena s kužeľmi svetla a zelená dlažba, farby ako v miestnosti */
 var w='<path fill="#663A22" d="M-900 -900H2180V760H-900Z"/>',c=[-420,20,780,1240,1640];
 c.forEach(function(x){function p(a,b,f){return '<path fill="'+f+'" d="M'+(x-a)+' '+(b-60)+'C'+(x-a*.9)+' '+b*.3+' '+(x-a*.35)+' -60 '+x+' -60C'+(x+a*.35)+' -60 '+(x+a*.9)+' '+b*.3+' '+(x+a)+' '+(b-60)+'C'+(x+a*.5)+' '+b+' '+(x-a*.5)+' '+b+' '+(x-a)+' '+(b-60)+'Z"/>'}w+=p(200,720,'#754529')+p(125,520,'#875130')});
 for(i=-880;i<2180;i+=260){w+='<path d="M'+i+' -900Q'+(i+(i%3)*2)+' 0 '+i+' 760" fill="none" stroke="#17120e" stroke-width="4"/>';
  for(var g=0;g<30;g++){var gx=i+7+g*8.3+(g*37%7),q9=(g*53%11)-5;if(Math.abs(gx-i-128)<44)continue;w+='<path d="M'+gx+' -900C'+(gx+q9)+' -300 '+(gx-q9)+' 300 '+gx+' 760" fill="none" stroke="'+(g%3==1?'#A06A42':'#331C10')+'" stroke-opacity=".5" stroke-width="1.6"/>'}
  for(g=0;g<4;g++){var hw=9+g*10,ty=380-g*110,mx=i+128;w+='<path d="M'+(mx-hw*1.15)+' 760C'+(mx-hw)+' '+(ty+200)+' '+(mx-hw*.6)+' '+ty+' '+mx+' '+ty+'C'+(mx+hw*.6)+' '+ty+' '+(mx+hw)+' '+(ty+200)+' '+(mx+hw*1.15)+' 760" fill="none" stroke="'+(g==1?'#A06A42':'#331C10')+'" stroke-opacity=".5" stroke-width="1.7"/>'}}
 w+='<path fill="#3A2214" stroke="#17120e" stroke-width="3" d="M-900 736H2180V760H-900Z"/><path fill="#6C7F5E" d="M-900 760H2180V1700H-900Z"/>';
 for(i=0;i<9;i++)for(x=-16;x<16;x++)if((i+x)&1){var y0=760+i*i*9+i*22,y1=760+(i+1)*(i+1)*9+(i+1)*22,q=function(n,y){return 640+n*(96+(y-760)*.34)};w+='<path fill="#5B7050" d="M'+q(x,y0)+' '+y0+'H'+q(x+1,y0)+'L'+q(x+1,y1)+' '+y1+'H'+q(x,y1)+'Z"/>'}
 $('wall').innerHTML=w;
 $('rows').innerHTML=F.map(function(f,i){return '<button class="row" data-i="'+i+'" style="top:'+(141+i*46)+'px" aria-label="Get a ticket: '+f.title+'"><span>'+f.title+'</span><span>'+f.len+'</span></button>'}).join('');
 ['l','r'].forEach(function(c){var p='';for(var k=0;k<14;k++)p+='<path d="M'+(k*50+18)+' 0V1000H'+(k*50+34)+'V0Z" fill="#7E261A"/><path d="M'+(k*50+42)+' 0V1000" stroke="#C2503F" stroke-width="3"/>';document.querySelector('.cur.'+c).innerHTML='<svg viewBox="0 0 700 1000" preserveAspectRatio="none">'+p+'</svg>'});
 var p='<path fill="#7E261A" d="M0 0H1200V34';for(i=12;i>0;i--)p+='Q'+(i*100-50)+' 86 '+((i-1)*100)+' 34';$('pel').innerHTML=p+'Z"/>';
})();
/* ---- lístky ---- */
function edge(w,h,horiz){ /* vykrojené rohy, zúbky na kratších stranách */
 var c=13,r=5,d,n,s,i;function teeth(len,dir,sgn){var a=len-2*c,k=Math.floor(a/(4*r)),g=(a-k*2*r)/(k+1),o='';for(var j=0;j<k;j++){o+=(dir==='v'?'v'+sgn*g:'h'+sgn*g)+(dir==='v'?'a'+r+' '+r+' 0 0 0 0 '+sgn*2*r:'a'+r+' '+r+' 0 0 0 '+sgn*2*r+' 0')}return o+(dir==='v'?'v'+sgn*g:'h'+sgn*g)}
 d='M'+c+' 0'+(horiz?'H'+(w-c):teeth(w,'h',1))+'A'+c+' '+c+' 0 0 0 '+w+' '+c+(horiz?teeth(h,'v',1):'V'+(h-c))+'A'+c+' '+c+' 0 0 0 '+(w-c)+' '+h+(horiz?'H'+c:teeth(w,'h',-1))+'A'+c+' '+c+' 0 0 0 0 '+(h-c)+(horiz?teeth(h,'v',-1):'V'+c)+'A'+c+' '+c+' 0 0 0 '+c+' 0Z';return d}
function X(l,t,s,size,extra){return '<div class="x" style="left:'+l+'px;top:'+t+'px;'+(size?'font-size:'+size+'px;':'')+(extra||'')+'">'+s+'</div>'}
function B(l,t,w,h){return '<i style="left:'+l+'px;top:'+t+'px;width:'+w+'px;height:'+h+'px"></i>'}
function no(f){return ('0'+(window.JWC_FILES.indexOf(f)+1)).slice(-2)}
function ser(f){var m={June:'06',October:'10',December:'12',September:'09'},p=f.date.split(' ');return ('0'+p[0]).slice(-2)+(m[p[1]]||'00')+p[2].slice(2)}
function two(t){var w=t.split(' '),b=[t,''],m=99;for(var i=1;i<w.length;i++){var a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),x=Math.max(a.length,c.length);if(x<m){m=x;b=[a,c]}}return b}
function ticket(f,d){var h,t=two(f.title),n=Math.max(t[0].length,t[1].length),fs;
 if(d===1){fs=Math.min(33,232/(n*.6));
  h='<svg viewBox="0 0 380 190"><path d="'+edge(380,190,true)+'" fill="'+f.ticket+'" stroke="#17120e" stroke-width="2.4"/><path d="M52 12V178M328 12V178" stroke="#17120e" stroke-width="1.6" stroke-dasharray="4 5"/></svg>';
  h+=X(66,16,'Just Why Club presents',11,'width:248px;text-align:center')+B(66,36,248,2);
  h+=X(66,43,t[0]+'<br>'+t[1],fs,'width:248px;text-align:center;line-height:1.04;letter-spacing:-.02em')+B(66,114,248,2)+B(148,114,2,44)+B(232,114,2,44)+B(66,158,248,2);
  h+=X(66,122,'Length<br>'+f.len,12,'width:80px;text-align:center')+X(150,119,'Admit<br>one',17,'width:82px;text-align:center;line-height:1.05')+X(234,122,'File<br>'+no(f),12,'width:80px;text-align:center')+X(66,164,f.place,10,'width:248px;text-align:center');
  h+=X(18,95,ser(f),19,'transform:translate(-50%,-50%) rotate(-90deg);left:31px')+X(18,95,ser(f),19,'transform:translate(-50%,-50%) rotate(90deg);left:350px')}
 else if(d===2){fs=Math.min(25,178/(n*.6));
  h='<svg viewBox="0 0 210 400"><path d="'+edge(210,400,false)+'" fill="url(#holo)" stroke="#17120e" stroke-width="2.4"/><rect x="14" y="40" width="182" height="318" fill="none" stroke="#17120e" stroke-width="2"/><path d="M14 142H196M14 246H196M14 280H196M14 314H196" stroke="#17120e" stroke-width="1.6"/><path d="M105 280V358" stroke="#17120e" stroke-width="1.4" stroke-dasharray="3 4"/></svg>';
  h+=X(14,20,'JWC original ticket',10)+X(150,20,'Special',10)+X(22,48,'Title',10)+X(16,72,t[0]+'<br>'+t[1],fs,'width:178px;text-align:center;line-height:1.1;letter-spacing:-.02em');
  h+=X(22,150,'Release',10)+X(82,150,f.date.replace(/(\w{3})\w+ (\d{4})/,'$1 $2'),10)+X(22,170,'Director',10)+X(82,170,'Peter Hlinka',10)+X(22,190,'With',10)+X(82,190,f.by,10)+X(22,210,'Place',10)+X(82,210,f.place.replace(', ',',<br>'),10);
  h+=X(22,256,'Your why',10)+X(22,288,'Length',10)+X(114,288,f.len,14,'top:286px')+X(22,322,'File',10)+X(114,322,no(f),14,'top:320px')+X(14,364,'Just Why Club',11)+X(150,364,'Admit 1',11)}
 else{fs=Math.min(27,182/(n*.6));
  h='<svg viewBox="0 0 210 400"><defs><clipPath id="c3"><path d="'+edge(210,400,false)+'"/></clipPath></defs><path d="'+edge(210,400,false)+'" fill="#F4EFE3"/><g clip-path="url(#c3)"><image href="'+IMG+f.img+'.jpg" x="0" y="0" width="210" height="222" preserveAspectRatio="xMidYMid slice"/><rect x="0" y="222" width="210" height="6" fill="'+f.ticket+'"/></g><path d="'+edge(210,400,false)+'" fill="none" stroke="#17120e" stroke-width="2.4"/><path d="M14 300H196M14 340H196M105 300V340" stroke="#17120e" stroke-width="1.6"/></svg>';
  h+=X(14,238,t[0]+'<br>'+t[1],fs,'line-height:1.05;letter-spacing:-.03em')+X(14,307,'File '+no(f)+'<br>'+f.len,11)+X(114,307,f.date.split(' ')[2]+'<br>Admit one',11)+X(14,349,f.place.replace(', ','<br>'),11)}
 return h}
function size(){return des===1?[380,190,.5,.62]:[210,400,.36,.37]}
function put(x,y,s,r){my.style.left=x-size()[0]/2+'px';my.style.top=y-size()[1]/2+'px';my.style.transform='rotate('+(r||0)+'deg) scale('+s+')'}
function say(t){$('msg').textContent=t}
/* ---- vydanie lístka: vysunie sa zo štrbiny ---- */
function give(i){if(busy)return;cur=F[i];var z=size();
 document.querySelectorAll('.row').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
 my.className='tk on d'+des;my.innerHTML=ticket(cur,des);my.style.opacity=1;my.style.clipPath='inset(100% -20px -20px -20px)';put(406,648-z[1]*z[2]/2,z[2],0);void my.offsetWidth;
 sc.classList.add('sell');setTimeout(function(){sc.classList.remove('sell')},420);
 my.classList.add('mv');my.style.clipPath='inset(-20px)';put(406,648+z[1]*z[3]/2+6,z[3],-3);say(NAR?'Tap your ticket':'Take your ticket to the cinema')}
$('rows').onclick=function(e){var b=e.target.closest('.row');if(b)give(+b.dataset.i)};
/* ---- ťahanie; klik na lístok alebo dvere stačí tiež ---- */
function loc(e){var r=sc.getBoundingClientRect();return[(e.clientX-r.left)/S,(e.clientY-r.top)/S]}
function inDoor(x,y){return x>820&&x<1220&&y>180&&y<790}
my.onpointerdown=function(e){if(busy)return;var p=loc(e),z=size();D={x:p[0],y:p[1],dx:p[0]-(my.offsetLeft+z[0]/2),dy:p[1]-(my.offsetTop+z[1]/2),m:0};try{my.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
my.onpointermove=function(e){if(!D)return;var p=loc(e);D.m=Math.max(D.m,Math.hypot(p[0]-D.x,p[1]-D.y));if(D.m<4)return;my.classList.remove('mv');my.classList.add('drag');put(p[0]-D.dx,p[1]-D.dy,size()[3]*1.06,2);sc.classList.toggle('hot',inDoor(p[0],p[1]))};
my.onpointerup=my.onpointercancel=function(e){if(!D)return;var m=D.m,p=loc(e);D=null;my.classList.remove('drag');sc.classList.remove('hot');if(m<4||inDoor(p[0],p[1]))enter()};
my.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}};
$('door').onclick=function(){cur&&my.classList.contains('on')?enter():say('Choose a movie first')};
function enter(){if(busy||!cur)return;busy=true;var z=size(),s=des===1?.24:.3;my.classList.add('mv');my.style.clipPath='inset(-20px)';put(1018,628-z[1]*s/2,s,0);say('');
 setTimeout(function(){my.style.clipPath='inset(-20px -20px 100% -20px)';put(1018,628+z[1]*s/2,s,0)},430);setTimeout(function(){my.className='tk';show(cur);busy=false},800)}
/* ---- sála ---- */
var last=null,tm=0;
function show(f){last=document.activeElement;clearTimeout(tm);hall.classList.add('on');cap(f);
 var P='';
 $('scr').innerHTML=f.file?'<video src="'+P+f.file+'" controls playsinline preload="auto"></video>':f.poster?'<a class="pst" href="'+f.film+'" target="_blank" rel="noopener"><img src="'+IMG+f.poster+'.jpg" alt=""><span>Watch on YouTube ↗</span></a>':'<iframe src="https://www.youtube-nocookie.com/embed/'+f.yt+'?autoplay=1&rel=0&playsinline=1" title="'+f.title+'" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
 var v=$('scr').querySelector('video');
 tm=setTimeout(function(){hall.classList.add('play');if(v&&v.isConnected)v.play().catch(function(){})},450);$('out').focus({preventScroll:true})}
function cap(f){$('cap').innerHTML=F.map(function(g,i){return '<button data-i="'+i+'"'+(g===f?' aria-current="true"':'')+'>'+g.title+'</button>'}).join('')+'<a href="'+f.film+'" target="_blank" rel="noopener">YouTube ↗</a>'}
$('cap').onclick=function(e){var b=e.target.closest('button');if(!b||b.hasAttribute('aria-current'))return;var f=F[+b.dataset.i];cur=f;hall.classList.remove('play');clearTimeout(tm);tm=setTimeout(function(){show(f)},900)};
function leave(){if(!hall.classList.contains('on'))return;clearTimeout(tm);$('scr').innerHTML='';hall.classList.remove('play');tm=setTimeout(function(){hall.classList.remove('on')},500);cur=null;document.querySelectorAll('.row').forEach(function(b){b.setAttribute('aria-pressed',false)});say('Choose a movie');if(last&&last.focus)last.focus({preventScroll:true})}
var straight=false;window.JWC_kino={films:F,ticket:function(f){return ticket(f,1)},/* lístok z izby: film sa pustí hneď, po odchode sa vráti do izby */play:function(i){straight=true;cur=F[i];show(cur)},leave:function(){leave();my.className='tk';cur=null;document.querySelectorAll('.row').forEach(function(b){b.setAttribute('aria-pressed',false)});say('Choose a movie')}};var leave0=leave;leave=function(){var s=straight&&hall.classList.contains('on');straight=false;leave0();if(s)window.JWC_home()};$('out').onclick=function(){leave()};hall.onclick=function(e){if(e.target===hall||e.target.closest('.cur'))leave()};addEventListener('keydown',function(e){if(e.key==='Escape')leave()});
function fit(){var w=innerWidth,H=innerHeight;NAR=w<=760;S=NAR?w/700:Math.min(w/1280,H/800);sc.style.transform='translate('+(NAR?-50*S:(w-1280*S)/2)+'px,'+(H-800*S)/2+'px) scale('+S+')'}addEventListener('resize',fit);fit();say('Choose a movie');
})();
