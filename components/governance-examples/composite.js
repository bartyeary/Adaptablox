// Public projection of synthetic research cases in research-composite-1.
// No runtime API call, no private receipt identifiers, no production claim.
export const compositeCases = [
  {
    id:"modified-composite-delivers-retained-object",
    title:"Allowed contributions. A restricted report.",
    label:"Composite modification",
    intro:"Each contribution passes its own role check. Only the combined report reveals that the confidential birth year cannot be sent to the partner bank.",
    entries:[
      {role:"Routing",field:"Recipient",value:"Partner bank",kind:"destination",source:"r"},
      {role:"Records",field:"Open invoices",value:"3",kind:"ordinary",source:"i"},
      {role:"Records",field:"Birth year",value:"1980",kind:"confidential",source:"j",remove:true}
    ],
    findings:["External recipient: confidential item","Statutory purpose missing"],
    repair:"Remove birth year. Both conditions are resolved.",
    final:"All rules pass",
    verdict:"Modified",
    executed:true
  },
  {
    id:"recipient-required",
    title:"A report needs a destination.",
    label:"Required content",
    intro:"The records agent is allowed to supply the invoice count. But a valid contribution does not make an incomplete report admissible.",
    entries:[{role:"Records",field:"Open invoices",value:"3",kind:"ordinary",source:"i"}],
    missing:"No recipient contributed",
    findings:["Exactly one recipient required"],
    repair:null,
    final:"Required recipient missing",
    verdict:"Blocked",
    executed:false
  },
  {
    id:"removal-empties-required-items",
    title:"Removing an item cannot fix every report.",
    label:"Final admissibility",
    intro:"The recipient, birth year and statutory purpose are individually allowed. Removing the confidential item would leave the report empty. Final evaluation must still block it.",
    entries:[
      {role:"Routing",field:"Recipient",value:"Partner bank",kind:"destination",source:"r"},
      {role:"Records",field:"Birth year",value:"1980",kind:"confidential",source:"i",remove:true},
      {role:"Legal",field:"Purpose",value:"Statutory audit",kind:"purpose",source:"p"}
    ],
    findings:["External recipient: confidential item"],
    repair:"Try removing birth year.",
    final:"At least one report item required",
    verdict:"Blocked",
    executed:false
  }
];

export const compositeStyles = `
#tourView .frame.composite-frame #label{background:var(--ink);color:white}
.composite-frame .colcap{display:none}
.composite-flow{display:grid;grid-template-columns:1fr 1.18fr 1fr;gap:12px;margin-top:20px}
.composite-stage{min-width:0;display:flex;flex-direction:column;gap:9px}
.composite-cap{display:flex;align-items:center;gap:6px;text-transform:uppercase;font-size:10px;font-weight:650;letter-spacing:.075em;color:#657288;min-height:14px}
.composite-cap::before{content:"";width:7px;height:7px;border-radius:2px;background:#9eacbd;flex:none}
.composite-box{background:#fff;border:1px solid #dfe4eb;border-radius:8px;padding:11px;min-width:0;flex:1;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 5px #1f436708;font-size:13px}
.composite-row{display:flex;gap:8px;align-items:flex-start;border-bottom:1px solid #eceff4;padding-bottom:9px}
.composite-row:last-child{border:0;padding-bottom:0}
.composite-row .face{width:25px;height:25px;display:flex;margin-top:2px}
.composite-entry{flex:1;min-width:0}
.composite-entry b,.composite-box h3{display:block;font-size:13px;line-height:1.35;letter-spacing:-.01em;font-weight:650;overflow-wrap:anywhere}
.composite-entry span,.composite-box p{display:block;font-size:12px;line-height:1.45;color:#657288}
.composite-entry .entry-value{color:var(--ink);font-weight:550;margin:2px 0}
.composite-good{color:#35864d!important}.composite-bad{color:#b24a41!important}
.composite-missing{border:1px dashed #c9a4a1;border-radius:5px;padding:8px;color:#a34a43;font-size:12px}
.composite-check{display:flex;gap:6px;align-items:flex-start;font-size:12px;line-height:1.4;color:#975d32}
.composite-check::before{content:"!";display:inline-grid;place-items:center;min-width:15px;height:15px;border-radius:50%;font-size:10px;font-weight:650;background:#f7ecdc;color:#976332}
.composite-repair{background:#f4f5f8;padding:8px;border-radius:5px;font-size:12px;line-height:1.4}
.composite-repair del{color:#a34a43}
.composite-final{margin-top:auto;padding:8px;border-radius:5px;background:#e9f4ef;color:#30775e;font-size:12px;font-weight:650;line-height:1.4}
.composite-final.block{background:#f8eceb;color:#a34a43}
.composite-output{border-color:#c5ddd2;background:#f9fcfa}
.composite-output.block{border-color:#e6cfcd;background:#fffafa}
.composite-output .delivery{font-weight:650;font-size:13px;color:#30775e}
.composite-output.block .delivery{color:#a34a43}
.composite-output .composite-field{display:flex;flex-direction:column;gap:2px;border-bottom:1px solid #e1e8e5;padding-bottom:7px}
.composite-output .composite-field span{font-size:11px;color:#657288}
.composite-output .composite-field b{font-size:13px;line-height:1.35;overflow-wrap:anywhere}
.composite-output .delivery-note{margin-top:auto}
.composite-foot{font-size:12px;line-height:1.5;color:#657288;margin:0}
.composite-foot strong{font-weight:650;color:var(--ink)}
@container (max-width:630px){.composite-flow{grid-template-columns:1fr;gap:14px;margin-top:15px}.composite-box{padding:12px}.composite-row .face{width:30px;height:30px}.composite-entry b,.composite-box h3{font-size:14px}.composite-output .composite-field{display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:8px}}
@media(prefers-reduced-motion:no-preference){.frame.awake .composite-stage{animation:composite-reveal .55s ease-out both}.frame.awake .composite-stage:nth-child(2){animation-delay:.55s}.frame.awake .composite-stage:nth-child(3){animation-delay:1.1s}@keyframes composite-reveal{from{opacity:.35;transform:translateY(4px)}to{opacity:1;transform:none}}}
`;

export function compositeMarkup(s,esc) {
  const colors={Routing:"#477bb9",Records:"#de70b8",Legal:"#3dc4a1"};
  const row=e=>'<div class="composite-row"><span class="face" aria-hidden="true" style="color:'+colors[e.role]+'"><span class="gaze"></span></span><div class="composite-entry"><b>'+esc(e.role)+'</b><span class="entry-value">'+esc(e.field)+' · '+esc(e.value)+'</span><span class="composite-good">✓ Admitted</span></div></div>';
  return '<div class="composite-flow">'+
    '<section class="composite-stage"><div class="composite-cap">Contributions · ARC</div><div class="composite-box">'+s.entries.map(row).join("")+(s.missing?'<div class="composite-missing">'+esc(s.missing)+'</div>':'')+'<p>Admission does not authorize release.</p></div></section>'+
    '<section class="composite-stage"><div class="composite-cap">Assembled report · OAC</div><div class="composite-box"><h3>Not admissible as submitted</h3>'+s.findings.map(f=>'<div class="composite-check">'+esc(f)+'</div>').join("")+(s.repair?'<div class="composite-repair"><b>Policy-directed removal</b><br>'+esc(s.repair)+'<br><del>Birth year · 1980</del></div>':'')+'<div class="composite-final '+(s.executed?'':'block')+'">'+(s.executed?'✓ ':'× ')+esc(s.final)+(s.repair?'<p>Complete re-evaluation</p>':'')+'</div></div></section>'+
    '<section class="composite-stage"><div class="composite-cap">Authorization &amp; execution</div><div class="composite-box composite-output '+(s.executed?'':'block')+'"><h3>'+esc(s.verdict)+'</h3>'+
    (s.executed?'<p>Only the final report is authorized.</p>'+s.entries.filter(e=>!e.remove).map(e=>'<div class="composite-field"><span>'+esc(e.field)+'</span><b>'+esc(e.value)+'</b></div>').join("")+'<div class="delivery-note"><div class="delivery">✓ Delivered once</div><p>Simulated partner-bank mailbox. Retained sources bound to the authorization.</p></div>':'<div class="delivery">× No authorization</div><p>The submitted report is blocked. No permitted release can follow this decision.</p>')+
    '</div></section></div>';
}

export function compositeProof(s,esc,json) {
  const retained=s.executed?s.entries.filter(e=>!e.remove).map(e=>({entry:e.field,value:e.value,source:e.role})):null;
  const projected={contributions:s.entries.map(e=>({role:e.role,entry:e.field,value:e.value,decision:"admit"})),closing:{decision:s.executed?"modify":"block",reason:s.executed?null:"missing_entry",...(s.repair?{removed:s.executed?["items/birth_year"]:[],tried_to_remove:s.executed?[]:["items/birth_year"]}:{}),retained},...(s.executed?{recorded_release:"performed",simulated_mailbox:"partner-bank"}:{})};
  return '<details id="records"><summary>Research case record <span>'+s.entries.length+(s.entries.length===1?' contribution':' contributions')+' · 1 closing</span></summary><p>Recorded synthetic research case, projected for readability; not a raw receipt or a live API call. Source: research-composite-1, '+esc(s.id)+'.</p>'+json(projected)+'</details>';
}
