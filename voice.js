// أصوات الشخصيات من صوت الجهاز نفسه: مجاني، ويشتغل بدون نت إذا الصوت العربي منزل على الجهاز
const ss=self.speechSynthesis;let V=[],on=true,cur=null;const M=/maged|majed|tarik|hamed|naayf|shakir|fahed|bassel|hamdan|moaz|abdullah|taim|\bmale/i,F=/laila|mariam|zariyah|salma|hoda|fatima|amina|layla|noura|female/i;
const load=()=>{V=(ss?.getVoices()||[]).filter(v=>/^ar/i.test(v.lang));const r=v=>(/OM|AE|SA|KW|QA|BH/i.test(v.lang)?0:1)+(v.localService?0:.5)+(/enhanced|premium|natural/i.test(v.name)?-.6:0);V.sort((a,b)=>r(a)-r(b));self.dispatchEvent(new Event('voices'))};
if(ss){load();ss.addEventListener?.('voiceschanged',load)}
const say=t=>t.replace(/(\d)\s*ملغ/g,'$1 ملليغرام').replace(/ملغ/g,'ملليغرام').replace(/(^|\s)مل(?=[\s.،؟!]|$)/g,'$1ملليلتر').replace(/كجم/g,'كيلوغرام').replace(/د\.\s/g,'دكتور ').replace(/[«»*]/g,'').replace(/\.{2,}/g,'،');
export const voice={get has(){return V.length>0},get on(){return on},set on(v){on=v;if(!v)this.stop()},
 stop(){if(cur){cur=null;ss.cancel()}},
 // ينتهي الوعد لما يخلص الكلام؛ false يعني ما في صوت
 speak(t,{sex='m',age=40,k=0}={}){if(!on||!V.length)return Promise.resolve(false);this.stop();return new Promise(res=>{const g=V.filter(v=>(sex=='m'?M:F).test(v.name)),v=g.length?g[k%Math.min(g.length,2)]:V[0],known=M.test(v.name)?'m':F.test(v.name)?'f':'',u=new SpeechSynthesisUtterance(say(t)),me=u;
  u.voice=v;u.lang=v.lang;const kid=age<14;let p=known==sex?1:known?(sex=='m'?.72:1.3):(sex=='m'?.82:1.14);p+=((k*37%11)-5)*.018;if(age>60)p-=.05;if(kid)p=1.55;u.pitch=Math.max(.5,Math.min(1.8,p));u.rate=age>60?.92:kid?1.02:1.03;
  let started=false,done=false;const end=x=>{if(done)return;done=true;clearTimeout(w);if(cur==me)cur=null;res(x)};const w=setTimeout(()=>{if(!started){if(cur==me){cur=null;ss.cancel()}end(false)}},1800);u.onstart=()=>{started=true};u.onend=()=>end(started);u.onerror=()=>end(false);cur=u;ss.speak(u)})}};
