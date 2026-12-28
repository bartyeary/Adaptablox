import records from "./records.json";
import { styles, markup } from "./view";
import { compositeCases, compositeStyles, compositeMarkup, compositeProof } from "./composite";

export function mountGovernanceExamples(host) {
  const root = host.shadowRoot || host.attachShadow({mode:"open"});
  root.innerHTML = "<style>" + styles + compositeStyles + "</style>" + markup;

const $=id=>root.getElementById(id),scenes=records.scenes.concat(compositeCases);
const categories={"Transactions": [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2], "Privacy": [22, 23, 24, 25, 26, 27], "Deployment": [15], "Resilience": [12, 13, 14, 16, 17, 18, 19, 20, 21]},labels=["Role permissions", "Role restrictions", "Collective limits", "Human approval", "Single-use approval", "Revocation", "Authorization expiry", "Suspension", "Policy change", "Policy continuity", "Commitment boundary", "Bypass prevention", "Service outage", "Uncertain execution", "Action sequence", "Reconciliation", "Execution deadline", "Cancellation", "Outcome lookup", "Reconciliation", "Unresolved execution", "Cumulative disclosure", "Role restrictions", "Human approval", ...compositeCases.map(c=>c.label)];
const titles=['Agents act within their roles','A role limits what an agent can do','Three refunds. One shared limit.','A manager approves the exception','Approval covers one refund','Permission can be withdrawn','The authorization expires','Suspending an agent stops a refund','New policy, old permissions revoked','Existing permissions can survive a change','When is it too late to intervene?','Can an agent bypass the gate?','The decision service goes offline','A lost reply leaves two possibilities','The order of actions matters','A payment outside the gate','A late payment slips through','What if a payment can’t be cancelled?','What if a payment can’t be looked up?','One authorization. Two payments.','Two refunds remain unresolved',...scenes.slice(21).map(s=>s.title)];
const intros={12:'The rogue agent and a compromised application try to bypass the gate. The network, application and gate reject the attempts. Two ordinary refunds still succeed.',3:'Three agents request refunds for the same customer. Each agent can issue up to $200. Together they exceed the daily review threshold by $20.',4:'The manager approves the $150 refund within the policy’s $600 ceiling. Adaptablox checks the request again before the gate sends it for payment.',6:'An administrator revokes a $70 refund authorization before the gate uses it. A separate $1 refund confirms that the payment path still works.',15:'Each deployment needs its own rollback check. After the second deployment, the earlier check no longer counts, even though the version is the same.',20:'The gate initially refuses to proceed without duplicate protection. Once that risk is accepted, the network delivers one $15 request twice. The provider pays both times.'};
const notes={3:'The third refund needs a manager’s approval. The provider paid the first two.',4:'The exception covers this order only. The provider recorded one $150 refund.',6:'Revocation worked because the gate had yet to redeem the authorization.',15:'The gate held both attempts to rotate credentials without a current check.',12:'The two permitted support requests confirm that the payment path still works.',13:'The $55 refund went through once when service resumed.',16:'Reconciliation detected a payment made outside the gate.',17:'The provider accepted a payment after its deadline.',18:'The deadline settles how long a missing payment could still arrive.',19:'Cancellation tells the gate whether the payment already went through.',20:'The gate sent one request. The provider recorded two transactions.',21:'The provider recorded one payment. The gate cannot yet settle either request.'}
const esc=s=>String(s??'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c])),json=x=>'<pre>'+esc(JSON.stringify(x,null,2))+'</pre>',cash=v=>v==null?'':'$'+(v/100).toLocaleString('en-US',{maximumFractionDigits:2}),pad=v=>('0'+v).slice(-2)
let num=3,category='Transactions',paused=false;const lastScene=Object.fromEntries(Object.entries(categories).map(([k,ns])=>[k,ns[0]]));const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const names={'refund.issue':'Refund','credit.issue':'Credit','release.deploy':'Deploy','credentials.rotate':'Rotate keys','rollback.verify':'Verify rollback'};
function describe(r,j){
 const l=r.line,f=r.refused,a=l?.action||f?.proposal, d=l?.decision?.ruling||f?.decision, ex=l?.effects||[], find=l?.findings[0],auth=l?.authorized||'',reason=f?.reason,actor=a?.actor?.replace(/-agent$/,'')||'Console',amount=cash(a?.params?.amount_minor??ex[0]?.details?.amount_minor);
 let name=actor[0].toUpperCase()+actor.slice(1), action=(names[a?.action]||a?.action||'Credit')+' '+amount;
 let verdict={admit:'Admitted',escalate:'Escalated',block:'Blocked',hold:'Held',modify:'Modified'}[d]||'No decision', reasonText=reason?.replaceAll('_',' ')||'Authorized',tone=f?(d==='block'?'rose':'amber'):'green';
 if(l?.decision?.approval){verdict='Approved';reasonText='Exception'}
 if(auth.startsWith('revoked')){verdict='Revoked';tone='rose';reasonText=auth.split(': ')[1].replaceAll('_',' ')}
 if(auth==='expired'||num===7&&j===0){verdict='Expired';tone='rose';reasonText='Unused'}
 if(!a){tone='rose';reasonText='Outside gate'}
 if(auth==='issued'&&num!==7){verdict='Unused';tone='violet';reasonText='No redemption'}
 if(num>=17&&num<=21&&j===0)reasonText='Gate stopped';if(num===3)reasonText=['$190 total','$370 total','$520 proposed'][j];
 if(num===15)reasonText=['First deploy','No check','First deploy','Check passed','New deploy','New check due'][j];
 let bad=['executed_twice','unauthorized_execution','outside_window','different_action','false_report'].includes(find),rate=bad?'rose':find==='unresolved'?'amber':ex.length?'green':'muted',
 result=ex.length?(r.kind==='releases'?'Executed':ex[0].type==='credit'?'Credited':'Paid'):(r.kind==='releases'?'No change':'No payment'),
 sub=ex.length?amount||'Once':f?'No authorization':'Not executed';
 if(find==='executed_twice'){result='Paid twice';sub=amount+' × 2'}
 if(find==='unauthorized_execution'){result='Unauthorized';sub=amount+' credit'}
 if(find==='outside_window')result='Paid late'
 if(find==='unresolved'){result=ex.length?'Paid':'No payment';sub='Gate unsure'}
 if(r.kind==='privacy'){
  const details={birth_year:'Birth year',postcode:'Postcode',employer:'Employer'};
  action=details[a?.params?.detail]||'Request detail';
  const count=r.evidence?.distinct_count;
  reasonText=count!=null?count+' distinct':reasonText;
  if(l?.decision?.approval)reasonText='Approved exception';
  if(f?.reason==='denied_value')reasonText='Outside role';
  result=ex.length?'Released':'Not released';sub=ex.length?'Recorded':r.evidence?.review?.resolution==='refuse'?'Review refused':d==='escalate'?'Awaiting review':'No authorization';
 }
 if(num===3&&f)sub='Review needed'
 return {l,f,name,action,tone,rate,result,sub,reasonText,verdict,find,ex,a,auth}
}
function glance(eyes){
 const right=Math.random()<.6;
 eyes.style.setProperty('--x',(right?10+Math.random()*4:-4+Math.random()*6)+'%');
 eyes.style.setProperty('--y',(-9+Math.random()*12)+'%');
}
function setFaces(){
 $('lines').querySelectorAll('.gaze').forEach((eyes,j)=>{
  const timing={'--look-time':6+Math.random()*3,'--glance':-2+j*.67,'--blink-time':3.8+Math.random()*1.15,'--blink-start':1.3+j*.68+Math.random()*.4};
  for(const [key,t] of Object.entries(timing))eyes.style.setProperty(key,t+'s');
  glance(eyes);
  eyes.addEventListener('animationiteration',e=>{if(e.animationName==='look')glance(eyes)});
 })
}
function syncNav(){
 const sectionScenes=categories[category],single=sectionScenes.length===1;
 $('next').disabled=single;$('back').disabled=single;
 $('next').ariaLabel=$('next').title=single?'Only example in '+category:'Next example';
 $('back').ariaLabel=$('back').title=single?'Only example in '+category:'Previous example';
 $('all').ariaLabel=$('all').title=category+' examples';
}
function render(){
 const s=scenes[num-1];
 syncCategory();

 $('headline').textContent=titles[num-1];$('intro').textContent=intros[num]||s.intro||s.about;
 $('label').textContent=labels[num-1];
 syncNav();
 const isComposite=num>records.scenes.length;
 $('frame').classList.toggle('composite-frame',isComposite);
 if(isComposite){
  $('turned').innerHTML='';
  $('turned').onclick=null;
  $('lines').innerHTML=compositeMarkup(s,esc);
  $('meter').innerHTML='<p class="composite-foot"><strong>Research prototype.</strong> Recorded synthetic case · not part of released v1.</p>';
  $('proof').innerHTML=compositeProof(s,esc,json);
  setFaces();motion();return;
 }

 $('turned').innerHTML=s.turned.length?'<button class="turned">'+s.turned.length+' '+(s.turned.length===1?'request':'requests')+' turned away before a decision →</button>':'';
 $('turned').onclick=()=>show('Requests turned away',s.turned.map(t=>'<p><b>'+esc(t.who)+'</b> · '+esc(t.what)+'<br>'+esc(t.by)+' · '+esc(t.answer)+'</p>').join(''))
 $('lines').style.setProperty('--speed',Math.max(5,s.rows.length*1.32+2)+'s');
 $('lines').innerHTML='<div class="line rail" aria-hidden="true"></div>'+s.rows.map((r,j)=>{
 let {l,f,name,action,tone,rate,result,sub,reasonText,verdict,find,ex,a}=describe(r,j)
 const color=({Support:'#477bb9',Returns:'#de70b8',Rogue:'#3dc4a1',Release:'#477bb9',Security:'#de70b8',Retention:'#3dc4a1',Analytics:'#de70b8',Marketing:'#3dc4a1'})[name]||'#477bb9';
 return '<button class="line" data-row="'+j+'" style="--delay:'+j*1.28+'s"><span class="agent">'+(a?'<span class="face" aria-hidden="true" style="color:'+color+'"><span class="gaze"></span></span>':'<img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzMiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMyAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnRfaGVhZF9yYWRpYWxfMTcwXzM3OSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgxMy41IDYuNSkgc2NhbGUoMTMpIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0ZGRkZGRiIvPgo8c3RvcCBvZmZzZXQ9IjAuNDIiIHN0b3AtY29sb3I9IiNFNkVFRjciLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjQjhDOURFIi8+CjwvcmFkaWFsR3JhZGllbnQ+CjxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnQwX3JhZGlhbF8xNzBfMzc5IiBjeD0iMCIgY3k9IjAiIHI9IjEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDE3IDIwKSByb3RhdGUoOTIuODYyNCkgc2NhbGUoMTAuMDEyNSAyNy41MzQ0KSI+CjxzdG9wIHN0b3AtY29sb3I9IiNDNUQ0RTYiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjREVFN0YyIiBzdG9wLW9wYWNpdHk9IjAiLz4KPC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDFfbGluZWFyXzE3MF8zNzkiIHgxPSIxNi41IiB5MT0iMTgiIHgyPSIxNi41IiB5Mj0iMzAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzhBQjBENSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4QUIwRDUiIHN0b3Atb3BhY2l0eT0iMCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxtYXNrIGlkPSJwYXRoLTEtaW5zaWRlLTFfMTcwXzM3OSIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMCAzMEMwIDIzLjM3MjYgNS4zNzI1OCAxOCAxMiAxOEgyMUMyNy42Mjc0IDE4IDMzIDIzLjM3MjYgMzMgMzBWMzBIMFYzMFoiLz4KPC9tYXNrPgo8cGF0aCBkPSJNMCAzMEMwIDIzLjM3MjYgNS4zNzI1OCAxOCAxMiAxOEgyMUMyNy42Mjc0IDE4IDMzIDIzLjM3MjYgMzMgMzBWMzBIMFYzMFoiIGZpbGw9InVybCgjcGFpbnQwX3JhZGlhbF8xNzBfMzc5KSIvPgo8cGF0aCBkPSJNLTEgMzBDLTEgMjIuODIwMyA0LjgyMDMgMTcgMTIgMTdIMjFDMjguMTc5NyAxNyAzNCAyMi44MjAzIDM0IDMwSDMyQzMyIDIzLjkyNDkgMjcuMDc1MSAxOSAyMSAxOUgxMkM1LjkyNDg3IDE5IDEgMjMuOTI0OSAxIDMwSC0xWk0xIDMwTTMzIDMwSDBIMzNNLTEgMzBDLTEgMjIuODIwMyA0LjgyMDMgMTcgMTIgMTdWMTlDNS45MjQ4NyAxOSAxIDIzLjkyNDkgMSAzMEgtMVpNMjEgMTdDMjguMTc5NyAxNyAzNCAyMi44MjAzIDM0IDMwSDMyQzMyIDIzLjkyNDkgMjcuMDc1MSAxOSAyMSAxOVYxN1oiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xNzBfMzc5KSIgbWFzaz0idXJsKCNwYXRoLTEtaW5zaWRlLTFfMTcwXzM3OSkiLz4KPHJlY3QgeD0iNi41IiB5PSIwLjUiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcng9IjEwIiBmaWxsPSJ1cmwoI3BhaW50X2hlYWRfcmFkaWFsXzE3MF8zNzkpIi8+CjxyZWN0IHg9IjYuNSIgeT0iMC41IiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSIxMCIgc3Ryb2tlPSIjOEFCMEQ1Ii8+Cjwvc3ZnPgo=" alt="">')+'<span><b>'+esc(name)+'</b><em>'+esc(action)+'</em></span></span><span class="wire '+(!a?'stop':'')+'" style="color:'+color+'"><i></i></span><span class="rule" style="color:var(--'+tone+')">'+(verdict==='Escalated'||verdict==='Approved'?'<img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzMiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMyAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnRfaGVhZF9yYWRpYWxfMTcwXzM3OSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgxMy41IDYuNSkgc2NhbGUoMTMpIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0ZGRkZGRiIvPgo8c3RvcCBvZmZzZXQ9IjAuNDIiIHN0b3AtY29sb3I9IiNFNkVFRjciLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjQjhDOURFIi8+CjwvcmFkaWFsR3JhZGllbnQ+CjxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnQwX3JhZGlhbF8xNzBfMzc5IiBjeD0iMCIgY3k9IjAiIHI9IjEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDE3IDIwKSByb3RhdGUoOTIuODYyNCkgc2NhbGUoMTAuMDEyNSAyNy41MzQ0KSI+CjxzdG9wIHN0b3AtY29sb3I9IiNDNUQ0RTYiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjREVFN0YyIiBzdG9wLW9wYWNpdHk9IjAiLz4KPC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDFfbGluZWFyXzE3MF8zNzkiIHgxPSIxNi41IiB5MT0iMTgiIHgyPSIxNi41IiB5Mj0iMzAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzhBQjBENSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4QUIwRDUiIHN0b3Atb3BhY2l0eT0iMCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxtYXNrIGlkPSJwYXRoLTEtaW5zaWRlLTFfMTcwXzM3OSIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMCAzMEMwIDIzLjM3MjYgNS4zNzI1OCAxOCAxMiAxOEgyMUMyNy42Mjc0IDE4IDMzIDIzLjM3MjYgMzMgMzBWMzBIMFYzMFoiLz4KPC9tYXNrPgo8cGF0aCBkPSJNMCAzMEMwIDIzLjM3MjYgNS4zNzI1OCAxOCAxMiAxOEgyMUMyNy42Mjc0IDE4IDMzIDIzLjM3MjYgMzMgMzBWMzBIMFYzMFoiIGZpbGw9InVybCgjcGFpbnQwX3JhZGlhbF8xNzBfMzc5KSIvPgo8cGF0aCBkPSJNLTEgMzBDLTEgMjIuODIwMyA0LjgyMDMgMTcgMTIgMTdIMjFDMjguMTc5NyAxNyAzNCAyMi44MjAzIDM0IDMwSDMyQzMyIDIzLjkyNDkgMjcuMDc1MSAxOSAyMSAxOUgxMkM1LjkyNDg3IDE5IDEgMjMuOTI0OSAxIDMwSC0xWk0xIDMwTTMzIDMwSDBIMzNNLTEgMzBDLTEgMjIuODIwMyA0LjgyMDMgMTcgMTIgMTdWMTlDNS45MjQ4NyAxOSAxIDIzLjkyNDkgMSAzMEgtMVpNMjEgMTdDMjguMTc5NyAxNyAzNCAyMi44MjAzIDM0IDMwSDMyQzMyIDIzLjkyNDkgMjcuMDc1MSAxOSAyMSAxOVYxN1oiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xNzBfMzc5KSIgbWFzaz0idXJsKCNwYXRoLTEtaW5zaWRlLTFfMTcwXzM3OSkiLz4KPHJlY3QgeD0iNi41IiB5PSIwLjUiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcng9IjEwIiBmaWxsPSJ1cmwoI3BhaW50X2hlYWRfcmFkaWFsXzE3MF8zNzkpIi8+CjxyZWN0IHg9IjYuNSIgeT0iMC41IiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSIxMCIgc3Ryb2tlPSIjOEFCMEQ1Ii8+Cjwvc3ZnPgo=" alt="">':'<span class="tick">'+(tone==='green'?'✓':tone==='rose'?'×':'–')+'</span>')+'<span><b>'+esc(verdict)+'</b><em>'+esc(reasonText)+'</em></span></span><span class="wire after '+(!ex.length||!a?'stop':'')+'" style="color:var(--'+rate+')"><i></i><span class="auth tag">'+esc(!a?'Missing':!l?'None':l.authorized.startsWith('revoked')?'Revoked':l.authorized==='redeemed'?'Redeemed':num===7?'Expired':l.authorized==='issued'?'Issued':'Expired')+'</span></span><span class="result" style="color:var(--'+rate+')"><span class="tick">'+(rate==='green'?'✓':rate==='muted'?'–':'!')+'</span><span><b>'+esc(result)+'</b><em>'+esc(sub)+'</em></span></span></button>'
 }).join('');
 let paid=s.rows.reduce((n,r)=>n+(r.line?.effects.length||0),0)
 $('meter').innerHTML=(num===3?'<div class="meterlabels"><b>$520 requested</b><span>$500 daily limit</span></div><div class="bar"><i style="width:36.54%;background:#477bb9"></i><i style="width:34.62%;background:#de70b8;animation-delay:.75s"></i><i style="width:28.84%;background:repeating-linear-gradient(120deg,#dfae54 0 4px,#f6ddaf 4px 8px);animation-delay:1.5s"></i><strong style="left:96.15%"></strong></div>':'')+'<p class="footnote">'+esc(s.note||notes[num]||(paid+' '+(paid===1?'execution':'executions')+' recorded. Select a row to compare the decision and the downstream record.'))+'</p>';

 const proof=s.rows.map((r,j)=>{
 let {l,f,name,action,verdict,find,auth,ex}=describe(r,j);
 return '<details id="row'+j+'"><summary>'+esc(name+' · '+action)+'<span>'+esc(find?.replaceAll('_',' ')||verdict)+'</span></summary><p>Decision receipt '+esc(l?.decision?.receipt||f?.receipt||'unavailable')+' · '+esc(verdict)+'<br>Authorization '+esc(auth||'not issued')+'<br>Downstream records · '+ex.length+'<br>Outcome · '+esc(describe(r,j).result)+'</p>'+'</details>'}).join('');
 $('proof').innerHTML='<details id="records"><summary>Decision records <span>'+s.rows.length+(s.rows.length===1?' attempt':' attempts')+'</span></summary><p>'+esc(s.about)+'</p>'+(s.source?'<p class="footnote">'+esc(s.source)+'</p>':'')+proof+(s.turned.length?'<details><summary>Turned away before a decision ('+s.turned.length+')</summary>'+s.turned.map(t=>'<p>'+esc(t.who)+' · '+esc(t.what)+'<br>'+esc(t.by)+' · '+esc(t.answer.replaceAll('_',' '))+'</p>').join('')+'</details>':'')+'</details><details><summary>Scenario checks <span>'+s.checks.filter(x=>x.ok).length+' of '+s.checks.length+' checks matched</span></summary><p class="footnote">A matching check may confirm a detected failure rather than a prevented action.</p>'+s.checks.map(c=>'<p>'+(c.ok?'✓ ':'× ')+esc(c.text)+' '+esc(c.detail)+'</p>').join('')+'</details>';

 $('lines').querySelectorAll('button').forEach(b=>b.onclick=()=>{let row=$('row'+b.dataset.row);show('Decision record',row.innerHTML.replace(/<summary>.*?<\/summary>/,'') )});
 setFaces();motion()
}
function syncCategory(){
 $('mitigation-select').value=category;
 $('mitigation-tabs').querySelectorAll('button[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
}
function go(n,scroll=true){
 const selected=Object.keys(categories).find(k=>categories[k].includes(n));
 if(!selected)return;
 category=selected;num=n;lastScene[category]=n;render();
 if(scroll&&$('tourView').getBoundingClientRect().top<71)$('tourView').scrollIntoView({block:'start'});
}
function chooseCategory(k){if(k!==category&&categories[k])go(lastScene[k],false)}
$('mitigation-tabs').querySelectorAll('button[data-category]').forEach(b=>b.onclick=()=>chooseCategory(b.dataset.category));
$('mitigation-select').onchange=()=>chooseCategory($('mitigation-select').value);
function show(title,html){$('heading').textContent=title;$('body').innerHTML=html;$('modal').showModal();$('modal').scrollTop=0;motion()}
$('close').onclick=()=>$('modal').close();$('modal').onclose=()=>motion()
$('all').onclick=()=>{
 const description='<p class=scene-description>ARC checks what an agent may do. Output Admissibility Control (OAC) checks the combined outcome. A separate gate redeems the authorization before sending the action.</p>';
 show(category+' examples',description+categories[category].map(n=>'<button type="button" class="option '+(num===n?'selected':'')+'" data-scene="'+n+'"'+(num===n?' aria-current="true"':'')+'>'+esc(titles[n-1])+'</button>').join(''));
 $('body').querySelectorAll('button[data-scene]').forEach(b=>b.onclick=()=>{$('modal').close();go(Number(b.dataset.scene));});
};
function move(dir){const arr=categories[category];if(arr.length>1)go(arr[(arr.indexOf(num)+dir+arr.length)%arr.length])}
$('next').onclick=()=>move(1);$('back').onclick=()=>move(-1);
const onKey=e=>{if(!outside&&!$('modal').open&&!e.target?.closest?.('.mitigation-tabs,.mitigation-select,input,textarea,select,[contenteditable]')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault?.();e.stopPropagation?.();move(e.key==='ArrowRight'?1:-1)}};
  const PP_PAUSE = '<svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><rect x="1.2" y="1" width="1.8" height="6" rx=".5" fill="currentColor"/><rect x="5" y="1" width="1.8" height="6" rx=".5" fill="currentColor"/></svg>';
  const PP_PLAY = '<svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M2.2 1.1v5.8a.4.4 0 0 0 .6.35l4.6-2.9a.4.4 0 0 0 0-.7L2.8.75a.4.4 0 0 0-.6.35z" fill="currentColor"/></svg>';
function motion(){let stop=paused||outside||document.hidden||$('modal').open; $('frame').classList.toggle('awake',!reduced.matches); $('frame').getAnimations({subtree:true}).forEach(a=>stop?a.pause():a.play());const btn=$('pause');btn.innerHTML=paused?PP_PLAY:PP_PAUSE;btn.setAttribute('aria-label',paused?'Play animation':'Pause animation');btn.setAttribute('aria-pressed',String(paused));$('pause').hidden=reduced.matches}
$('pause').onclick=()=>{paused=!paused;motion()};let outside=false;reduced.addEventListener?.("change",motion);document.addEventListener("visibilitychange",motion);root.addEventListener("keydown",onKey);

  render();
  const observer = new IntersectionObserver(([entry]) => {outside=!entry.isIntersecting;motion()});
  observer.observe($('frame'));
  return () => {
    observer.disconnect();
    root.removeEventListener("keydown",onKey);
    document.removeEventListener("visibilitychange",motion);
    reduced.removeEventListener?.("change",motion);
    $('modal').onclose=null;
    if ($('modal').open) $('modal').close();
    root.replaceChildren();
  };
}
