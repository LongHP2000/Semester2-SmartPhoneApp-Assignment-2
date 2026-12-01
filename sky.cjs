function skyState(now){
 const d=new Date(now),h=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;
 const day=h>=6&&h<18, evening=day&&h>=16,dawn=day&&h<7;
 // Device time selects the environment; a separate 60-second visual sweep makes motion visible.
 const p=((now%60000)+60000)%60000/60000;
 return {day,light:day?1:0,top:evening?'#e9a173':dawn?'#e8b29c':day?'#69bce0':'#101b36',bottom:evening?'#f7d5a0':day?'#d3e7cb':'#394964',x:-65+490*p,y:105-55*Math.sin(Math.PI*p)};
}
module.exports={skyState};
