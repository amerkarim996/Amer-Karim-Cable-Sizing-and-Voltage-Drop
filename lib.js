(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CableLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const SIZES=[1,1.5,2.5,4,6,10,16,25,35,50,70,95,120];
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function check(parts){
  for(const [value,label] of parts){if(value<=0)throw Error('قيمة '+label+' يجب أن تكون أكبر من صفر.');}
}
function drop(i,a,l,v,rho){
  const I=num(i,'شدة التيار'),A=num(a,'مقطع الموصل'),L=num(l,'طول المسار'),V=num(v,'جهد المصدر'),R=num(rho,'المقاومية');
  check([[I,'شدة التيار'],[A,'مقطع الموصل'],[L,'طول المسار'],[V,'جهد المصدر'],[R,'المقاومية']]);
  const r=R*2*L/A,dv=I*r;
  return {r,dv,pct:dv/V*100,loss:I*I*r};
}
function size(i,l,pct,v,rho){
  const I=num(i,'شدة التيار'),L=num(l,'طول المسار'),P=num(pct,'النسبة المسموحة'),V=num(v,'جهد المصدر'),R=num(rho,'المقاومية');
  check([[I,'شدة التيار'],[L,'طول المسار'],[P,'النسبة المسموحة'],[V,'جهد المصدر'],[R,'المقاومية']]);
  if(P>=100)throw Error('النسبة المسموحة لهبوط الجهد تكون أقل من 100 بالمئة.');
  const rMax=P/100*V/I,area=R*2*L/rMax;
  const standard=SIZES.find(s=>s>=area);
  if(!standard)throw Error('المقطع المطلوب أكبر من أكبر مقاس في الجدول.');
  const r=R*2*L/standard,dv=I*r;
  return {rMax,area,standard,r,dv,pct:dv/V*100};
}
function run(a,i,pct,v,rho){
  const A=num(a,'مقطع الموصل'),I=num(i,'شدة التيار'),P=num(pct,'النسبة المسموحة'),V=num(v,'جهد المصدر'),R=num(rho,'المقاومية');
  check([[A,'مقطع الموصل'],[I,'شدة التيار'],[P,'النسبة المسموحة'],[V,'جهد المصدر'],[R,'المقاومية']]);
  if(P>=100)throw Error('النسبة المسموحة لهبوط الجهد تكون أقل من 100 بالمئة.');
  const dv=P/100*V,length=dv*A/(R*2*I);
  return {dv,length,r:R*2*length/A};
}
return {drop,size,run,fmt,SIZES};
}));