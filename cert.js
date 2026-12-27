// شهادة الجولة، مرسومة على لوحة واحدة عشان تنحفظ كصورة
const AR='"IBM Plex Sans Arabic",Tahoma,sans-serif',HD='"Alexandria",Tahoma,sans-serif',RQ='"Aref Ruqaa","IBM Plex Sans Arabic",serif';
export const CREDIT='الصيدلانية أنوار اللواتي',CREDIT2='مركز ودام الصحي  |  الرقم الوظيفي 85590';
export async function certificate({name,pct,level,strong,weak,ok,total,no}){
 await Promise.allSettled(['700 60px "Aref Ruqaa"','700 60px "Alexandria"','500 40px "IBM Plex Sans Arabic"','700 40px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f,'شهادة أنوار')));
 const W=2000,H=1414,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.direction='rtl';
 const gold=(x0,y0,x1,y1)=>{const q=g.createLinearGradient(x0,y0,x1,y1);[['0','#8a6424'],['.25','#e8c877'],['.5','#b98a3a'],['.75','#f3dc9c'],['1','#8f6a2a']].forEach(a=>q.addColorStop(+a[0],a[1]));return q};
 const fit=(t,x,y,w,s,wt,f)=>{do g.font=`${wt} ${s}px ${f}`;while(g.measureText(t).width>w&&(s-=2)>12);g.fillText(t,x,y)};
 // deep green frame with an eight-point star lattice
 let q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#0f3b39');q.addColorStop(.5,'#16504c');q.addColorStop(1,'#0b2f2e');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(232,200,119,.34)';g.lineWidth=2;const s=62,star=(x,y,r)=>{for(const o of[0,Math.PI/4]){g.beginPath();for(let i=0;i<4;i++){const a=o+i*Math.PI/2+Math.PI/4;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.stroke()}};for(let y=0;y<=H/s+1;y++)for(let x=0;x<=W/s+1;x++)star(x*s,y*s,s*.5);
 const M=92;g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=40;g.fillStyle='#fbf7ec';g.beginPath();const k=70;g.moveTo(M+k,M);g.lineTo(W-M-k,M);g.quadraticCurveTo(W-M-k,M+k,W-M,M+k);g.lineTo(W-M,H-M-k);g.quadraticCurveTo(W-M-k,H-M-k,W-M-k,H-M);g.lineTo(M+k,H-M);g.quadraticCurveTo(M+k,H-M-k,M,H-M-k);g.lineTo(M,M+k);g.quadraticCurveTo(M+k,M+k,M+k,M);g.closePath();g.fill();g.shadowBlur=0;g.strokeStyle=gold(0,0,W,H);g.lineWidth=10;g.stroke();
 g.save();g.clip();g.globalAlpha=.05;g.strokeStyle='#16504c';g.lineWidth=3;for(let r=60;r<900;r+=60)star(W/2,H/2,r);g.restore();
 g.strokeStyle=gold(W,0,0,H);g.lineWidth=3;g.strokeRect(M+88,M+88,W-2*M-176,H-2*M-176);
 g.textAlign='center';g.fillStyle='#16504c';g.font=`700 104px ${RQ}`;g.fillText('شهادة إنجاز',W/2,318);
 g.fillStyle='#7a6a4a';g.font=`500 34px ${AR}`;g.fillText('محاكي الصيدلية الافتراضية',W/2,376);
 g.strokeStyle=gold(W/2-260,0,W/2+260,0);g.lineWidth=3;g.beginPath();g.moveTo(W/2-300,404);g.lineTo(W/2-28,404);g.moveTo(W/2+28,404);g.lineTo(W/2+300,404);g.stroke();g.lineWidth=2.4;star(W/2,404,16);
 g.fillStyle='#3b4a48';g.font=`500 36px ${AR}`;g.fillText('تُمنح هذه الشهادة إلى',W/2,470);
 g.fillStyle='#0f3b39';fit(name,W/2,572,1180,92,700,HD);
 g.fillStyle='#3b4a48';fit(`لإتمام جولة من ${total} مرضى، مستوى ${level}`+(ok?`، واتخاذ ${ok==1?'قرار صحيح واحد':ok==2?'قرارين صحيحين':ok+' قرارات صحيحة'} من ${total}`:''),W/2,672,1400,36,500,AR);
 // score seal
 const cx=W/2,cy=872,R=138;g.fillStyle=gold(cx-R,cy-R,cx+R,cy+R);g.beginPath();for(let i=0;i<48;i++){const a=i*Math.PI/24,r=i%2?R+10:R+26;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#0f3b39';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.strokeStyle='#e8c877';g.lineWidth=14;g.lineCap='round';g.globalAlpha=.25;g.beginPath();g.arc(cx,cy,R-22,0,7);g.stroke();g.globalAlpha=1;if(pct>0){g.beginPath();g.arc(cx,cy,R-22,-Math.PI/2,-Math.PI/2+Math.PI*2*pct/100);g.stroke()}g.fillStyle='#fbf7ec';g.direction='ltr';g.font=`700 92px ${HD}`;g.fillText(pct+'%',cx,cy+30);g.direction='rtl';g.font=`500 28px ${AR}`;g.fillStyle='#e8c877';g.fillText(pct>=90?'ممتاز':pct>=75?'جيد جدًا':pct>=60?'جيد':'يحتاج تدريب',cx,cy+76);
 const col=(x,t,a,c)=>{g.textAlign='right';g.fillStyle=c;g.font=`700 38px ${HD}`;g.fillText(t,x,786);g.fillStyle='#2a3b39';a.forEach((l,i)=>{const y=846+i*54;g.save();g.fillStyle=c;g.translate(x-9,y-12);g.rotate(Math.PI/4);g.fillRect(-7,-7,14,14);g.restore();g.fillStyle='#2a3b39';fit(l,x-34,y,500,32,500,AR)})};
 col(W-M-140,'نقاط القوة',strong,'#16504c');col(cx-R-84,'نقاط للتطوير',weak,'#a4532f');
 // date + number (right) , name line (left)
 g.textAlign='center';const y0=1092;g.fillStyle='#7a6a4a';g.font=`500 28px ${AR}`;g.fillText('التاريخ',W-470,y0+30);g.fillText('رقم الشهادة',W-470,y0+118);g.fillStyle='#14262a';g.font=`700 34px ${AR}`;g.direction='ltr';g.fillText(new Date().toLocaleDateString('en-GB'),W-470,y0-10);g.fillText(no,W-470,y0+78);g.direction='rtl';
 g.fillStyle='#0f3b39';g.save();g.translate(560,y0-6);g.rotate(-.035);g.font=`700 84px ${RQ}`;g.fillText('أنوار اللواتي',0,0);g.restore();g.strokeStyle=gold(300,0,820,0);g.lineWidth=3;g.beginPath();g.moveTo(300,y0+34);g.lineTo(820,y0+34);g.stroke();g.fillStyle='#14262a';g.font=`700 34px ${AR}`;g.fillText(CREDIT,560,y0+78);g.fillStyle='#5a5340';g.font=`500 27px ${AR}`;g.fillText(CREDIT2,560,y0+118);
 g.fillStyle='#7a6a4a';g.font=`500 24px ${AR}`;g.fillText('من تصميم '+CREDIT+'. مبادرة تدريبية شخصية.',W/2,H-M-44+0);
 return c}
