// آلة حاسبة الصيدلي: حساب عادي، وجرعة حسب الوزن. تحسب اللي يكتبه اللاعب فقط، وما تكشف الجواب
const $=i=>document.getElementById(i),OPS={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};
const num=x=>!isFinite(x)?'خطأ':String(+(+x).toFixed(Math.abs(x)>=1000?2:3));
const F=[['w','وزن المريض','كجم'],['m','الجرعة لكل كيلو','ملغ'],['c','تركيز الشراب','ملغ'],['v','في كل','مل']];
let tab=0,cur='0',acc=null,op=null,fresh=true,line='',sel='w',D={w:'',m:'',c:'',v:'5'};
export function calculator(onToggle){
 const el=document.createElement('section');el.id='calc';el.hidden=true;el.setAttribute('aria-label','آلة حاسبة');document.body.append(el);
 const press=k=>{
  if(tab){let s=D[sel];if(k=='C')s='';else if(k=='⌫')s=s.slice(0,-1);else if(k=='.'){if(!s.includes('.'))s=(s||'0')+'.'}else if(/\d/.test(k)&&s.replace('.','').length<6)s=s=='0'?k:s+k;D[sel]=s;return}
  if(/\d/.test(k)){cur=fresh||cur=='0'?k:cur.length<12?cur+k:cur;fresh=false}
  else if(k=='.'){if(fresh){cur='0.';fresh=false}else if(!cur.includes('.'))cur+='.'}
  else if(k=='C'){cur='0';acc=op=null;fresh=true;line=''}
  else if(k=='⌫'){if(!fresh)cur=cur.length>1?cur.slice(0,-1):'0'}
  else if(k=='='){if(op){const b=+cur;line=`${num(acc)} ${op} ${num(b)} =`;cur=num(OPS[op](acc,b));acc=op=null;fresh=true}}
  else if(OPS[k]){if(op&&!fresh)cur=num(OPS[op](acc,+cur));if(!isFinite(+cur)){cur='0';acc=op=null;return}acc=+cur;op=k;fresh=true;line=`${num(acc)} ${op}`}};
 const draw=()=>{const mg=D.w*D.m,ml=mg/(D.c/D.v),ok=mg>0;
  el.innerHTML=`<header><div role="group" aria-label="نوع الحاسبة"><button type="button" data-t="0" aria-pressed="${!tab}">حاسبة</button><button type="button" data-t="1" aria-pressed="${!!tab}">جرعة بالوزن</button></div><button type="button" data-x>إغلاق</button></header>`+
  (tab?`<div class="fl">${F.map(f=>`<button type="button" data-f="${f[0]}" aria-pressed="${sel==f[0]}"><small>${f[1]}</small><b>${D[f[0]]||'–'} <i>${f[2]}</i></b></button>`).join('')}</div><p class="rs" role="status">${ok?`<bdi>${num(mg)}</bdi> ملغ في المرة${isFinite(ml)&&ml>0?`، يعني <bdi>${num(ml)}</bdi> مل`:''}`:'عبّ الوزن والجرعة'}</p>`:`<div class="dp" dir="ltr" role="status"><small>${line||'&nbsp;'}</small><b>${cur}</b></div>`)+
  `<div class="kp${tab?' n':''}" dir="ltr">${(tab?['7','8','9','4','5','6','1','2','3','.','0','⌫']:['C','⌫','÷','×','7','8','9','−','4','5','6','+','1','2','3','=','0','.']).map(k=>`<button type="button" data-k="${k}" ${k=='='?'class="p"':''} ${k=='⌫'?'aria-label="مسح"':''}>${k}</button>`).join('')}</div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x' in d)return show(false);if(d.t)tab=+d.t;if(d.f)sel=d.f;if(d.k)press(d.k);draw();const q=d.k?`[data-k="${d.k}"]`:d.t?`[data-t="${d.t}"]`:`[data-f="${d.f}"]`;el.querySelector(q)?.focus({preventScroll:true})};
 el.onkeydown=e=>{const k={'*':'×','/':'÷','-':'−',Enter:'=',Backspace:'⌫',Delete:'C'}[e.key]||e.key;if(e.key=='Escape')return show(false);if(el.querySelector(`[data-k="${k}"]`)&&!(e.key=='Enter'&&tab)){e.preventDefault();e.stopPropagation();press(k);draw();el.querySelector('[data-k="0"]')?.focus({preventScroll:true})}};
 const show=v=>{el.hidden=!v;if(v)draw();onToggle?.(v)};
 return{show,toggle:()=>show(el.hidden),reset(){D={w:'',m:'',c:'',v:'5'};cur='0';acc=op=null;fresh=true;line='';sel='w'},get open(){return!el.hidden}}}
