function duration(value,unit){const s=String(value).trim();if(!/^\d+(?:\.\d+)?$/.test(s))return 0;let ms;if(unit==='Minutes'){const [m,sec='']=s.split('.');const seconds=Number(sec.padEnd(2,'0'));if(sec.length>2||seconds>59)return 0;ms=(Number(m)*60+seconds)*1000;}else if(unit==='Hours'||unit==='Days'){ms=Number(s)*(unit==='Hours'?3600000:86400000);}else return 0;return Number.isSafeInteger(Math.round(ms))&&ms>=1000&&ms<=Number.MAX_SAFE_INTEGER-Date.now()?Math.round(ms):0;}
function remaining(deadline,now){return Math.max(0,deadline-now);}
function clock(ms){const sec=Math.ceil(Math.max(0,ms)/1000);return [Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,'0')).join(':');}
module.exports={duration,remaining,clock};
