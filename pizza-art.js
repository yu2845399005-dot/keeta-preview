// Original synthetic food artwork for a fictional restaurant; no existing merchant photographs.
const pizzaShopName = 'Ember & Crust Pizza';
const pizzaNames = ['Smoky Beef Pepperoni','Honey Lemon Chicken','Garden Margherita','Roasted Mushroom & Beef','Pineapple Chicken','Four Cheese Melt'];
const svgUrl = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
function pizzaDrawing(i,id) {
  let seed=(i+1)*14719;
  const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  const place=(r=86)=>{let a=rnd()*Math.PI*2,d=Math.sqrt(rnd())*r;return [110+Math.cos(a)*d,110+Math.sin(a)*d]};
  let bits='';
  const el=(x,y,rx,ry,fill,extra='')=>'<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+extra+'/>';
  for(let n=0;n<360;n++){let [x,y]=place(89);bits+=el(x,y,(1+rnd()*3.8).toFixed(1),(0.45+rnd()*1.5).toFixed(1),['#f5b54b','#a73b13','#f2d97e','#ffe7a1','#b66a24'][Math.floor(rnd()*5)],'opacity="'+(.18+rnd()*.42).toFixed(2)+'" transform="rotate('+Math.floor(rnd()*180)+' '+x+' '+y+')"')}
  for(let n=0;n<85;n++){let a=rnd()*Math.PI*2,d=90+rnd()*11,x=110+Math.cos(a)*d,y=110+Math.sin(a)*d;bits+=el(x,y,(1+rnd()*2.5).toFixed(1),(0.8+rnd()*1.3).toFixed(1),'#8c3d14','opacity="'+(.18+rnd()*.55).toFixed(2)+'"')}
  if(i===0){for(let n=0;n<26;n++){let [x,y]=place(78),r=6+rnd()*5;bits+=el(x+1,y+1,r,r,'#892c18','opacity=".9"')+el(x,y,r,r,'#c34b2b','stroke="#8b3417" stroke-width=".9"')+el(x-2,y-2,r*.58,r*.48,'#df783e','opacity=".6"');for(let j=0;j<5;j++)bits+=el(x+(rnd()-.5)*r,y+(rnd()-.5)*r,.8,.6,'#edd095','opacity=".6"')}}
  else if(i===1||i===4){for(let n=0;n<38;n++){let [x,y]=place(82),r=5+rnd()*4;bits+='<rect x="'+(x-r/2)+'" y="'+(y-r/2)+'" width="'+r*1.5+'" height="'+r+'" rx="2" fill="'+(n%3===0?(i===4?'#ffcf46':'#ebbd60'):'#c48736')+'" stroke="#8e571e" stroke-width=".6" transform="rotate('+rnd()*360+' '+x+' '+y+')"/>'}}
  else if(i===2){for(let n=0;n<25;n++){let [x,y]=place(80);bits+=el(x,y,7+rnd()*4,5+rnd()*3,n%2?'#e04d26':'#fff3ca','opacity=".94" transform="rotate('+rnd()*360+' '+x+' '+y+')"')}}
  else if(i===3){for(let n=0;n<37;n++){let [x,y]=place(82);bits+='<g transform="translate('+x+' '+y+') rotate('+rnd()*360+')"><path d="M-7 1Q-8-7 0-8Q8-7 8 1L3 2 2 6H-2L-3 2Z" fill="#b3916b" stroke="#735139" stroke-width=".7"/><path d="M-4-1Q0-4 5-1" fill="none" stroke="#f1cf93" stroke-width="1"/></g>'}}
  else {for(let n=0;n<36;n++){let [x,y]=place(84);bits+=el(x,y,5+rnd()*6,3+rnd()*4,n%3?'#ffe3a0':'#bd722b','opacity=".8" transform="rotate('+rnd()*360+' '+x+' '+y+')"')}}
  for(let n=0;n<(i===2?36:i===5?13:22);n++){let [x,y]=place(87);bits+='<path d="M-5 0Q1-7 7-3Q4 5-5 0Z" fill="'+(n%3?'#47772e':'#759844')+'" transform="translate('+x+' '+y+') rotate('+rnd()*360+')" opacity=".91"/>'}
  let cuts='';for(let n=0;n<8;n++){let a=n*Math.PI/4;cuts+='<path d="M110 110L'+(110+100*Math.cos(a))+' '+(110+100*Math.sin(a))+'" stroke="#7f3b1d" stroke-width="1.1" opacity=".55"/>'}
  return '<defs><radialGradient id="cr'+id+'"><stop offset=".68" stop-color="#bf6c25"/><stop offset=".86" stop-color="#d99642"/><stop offset=".93" stop-color="#f4bf69"/><stop offset="1" stop-color="#a75d29"/></radialGradient><radialGradient id="ch'+id+'"><stop stop-color="#ffdf87"/><stop offset=".7" stop-color="#f4b841"/><stop offset="1" stop-color="#d66428"/></radialGradient></defs><ellipse cx="111" cy="120" rx="102" ry="100" fill="#4c2e22" opacity=".16"/><circle cx="110" cy="110" r="103" fill="url(#cr'+id+')"/><circle cx="110" cy="110" r="90" fill="#b4411d"/><circle cx="110" cy="110" r="86" fill="url(#ch'+id+')"/>'+bits+cuts;
}
const pizzaArt={
 items:pizzaNames.map((_,i)=>svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" rx="20" fill="#f4f4f3"/><g transform="translate(10 10)">'+pizzaDrawing(i,'p'+i)+'</g></svg>')),
 hero:svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 530"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#d5cab9"/><stop offset="1" stop-color="#a79680"/></linearGradient></defs><rect width="750" height="530" fill="url(#bg)"/><ellipse cx="514" cy="250" rx="207" ry="139" fill="#70513b" opacity=".32"/><g transform="translate(310 8) scale(1.93 1.68)">'+pizzaDrawing(1,'h1')+'</g><ellipse cx="270" cy="418" rx="246" ry="105" fill="#6e4630" opacity=".38"/><g transform="translate(19 140) scale(2.26 1.67)">'+pizzaDrawing(0,'h2')+'</g></svg>'),
 logo:svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="25" fill="#9e3526"/><path d="M27 66 50 25 74 66Q50 82 27 66Z" fill="#f8d39b" stroke="#fff2d0" stroke-width="3"/><circle cx="49" cy="56" r="5" fill="#b8482a"/><circle cx="57" cy="44" r="4" fill="#b8482a"/><circle cx="41" cy="66" r="4" fill="#b8482a"/></svg>')
};
