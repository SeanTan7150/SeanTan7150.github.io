// node png2spr.js <pngdir> <out.js> : decode the NPC PNGs into a compact palette + pixel-string table
const fs=require('fs'),zlib=require('zlib'),path=require('path');
const dir=process.argv[2],out=process.argv[3];
function decode(buf){let p=8,w,h,bd,ct,il,plte=null,trns=null;const idat=[];
 while(p<buf.length){const len=buf.readUInt32BE(p),type=buf.toString('ascii',p+4,p+8),d=buf.slice(p+8,p+8+len);p+=12+len;
  if(type==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bd=d[8];ct=d[9];il=d[12]}
  else if(type==='PLTE')plte=d;else if(type==='tRNS')trns=d;else if(type==='IDAT')idat.push(d);else if(type==='IEND')break}
 if(il)throw new Error('interlaced');
 const raw=zlib.inflateSync(Buffer.concat(idat));
 const ch={0:1,2:3,3:1,4:2,6:4}[ct],bpp=Math.max(1,ch*bd/8),stride=Math.ceil(w*ch*bd/8);
 const px=[];let prev=Buffer.alloc(stride),q=0;
 for(let y=0;y<h;y++){const f=raw[q++],line=Buffer.from(raw.slice(q,q+stride));q+=stride;
  for(let i=0;i<stride;i++){const a=i>=bpp?line[i-bpp]:0,b=prev[i],c=i>=bpp?prev[i-bpp]:0;let v=line[i];
   if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pp=a+b-c,pa=Math.abs(pp-a),pb=Math.abs(pp-b),pc=Math.abs(pp-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c}
   line[i]=v&255}
  const row=[];
  for(let x=0;x<w;x++){let r,g,b2,al=255;
   if(ct===3){const bitpos=x*bd,byte=line[bitpos>>3],idx=bd===8?byte:(byte>>(8-bd-(bitpos&7)))&((1<<bd)-1);r=plte[idx*3];g=plte[idx*3+1];b2=plte[idx*3+2];al=trns&&idx<trns.length?trns[idx]:255}
   else if(ct===6){r=line[x*4];g=line[x*4+1];b2=line[x*4+2];al=line[x*4+3]}
   else if(ct===2){r=line[x*3];g=line[x*3+1];b2=line[x*3+2]}
   else if(ct===4){r=g=b2=line[x*2];al=line[x*2+1]}else{r=g=b2=line[x]}
   row.push(al<128?null:'#'+[r,g,b2].map(v=>v.toString(16).padStart(2,'0')).join(''))}
  px.push(row);prev=line}
 return{w,h,px}}
const CH='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~';
const res={};
const walk=d=>fs.readdirSync(d).sort().flatMap(n=>{const q=path.join(d,n);return fs.statSync(q).isDirectory()?walk(q):n.endsWith('.png')?[q]:[]});
/* sheets that hold several variations: keep one (fractions of the picture) */
const CROP={'desert_nuisance_body':[.5,0,1,.5],'desert_scourge_body':[.5,0,1,.5]};
for(const full of walk(dir)){const f=path.basename(full);
 let D=decode(fs.readFileSync(full));
 const key0=f.replace('.png','').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
 if(CROP[key0]){const[a,b,c2,d2]=CROP[key0],X0=Math.round(a*D.w),Y0=Math.round(b*D.h),X1=Math.round(c2*D.w),Y1=Math.round(d2*D.h);D={w:X1-X0,h:Y1-Y0,px:D.px.slice(Y0,Y1).map(r=>r.slice(X0,X1))}}
 /* the wiki art is drawn 2x: find the 2x2 grid it sits on, then take one pixel per block */
 let best=null,F=1;for(const fz of[3,2]){let b=null;for(let ox=0;ox<fz;ox++)for(let oy=0;oy<fz;oy++){let bad=0;for(let y=oy;y+fz-1<D.h;y+=fz)for(let x=ox;x+fz-1<D.w;x+=fz){const a=D.px[y][x];for(let j=0;j<fz;j++)for(let i=0;i<fz;i++)if(D.px[y+j][x+i]!==a){bad++;j=fz;break}}if(!b||bad<b.bad)b={ox,oy,bad}}
  const blocks=Math.max(1,Math.floor(D.w/fz)*Math.floor(D.h/fz));if(b.bad<=blocks*.03){best=b;F=fz;break}}
 const one=!best;if(one){best={ox:0,oy:0,bad:0};console.error(f,'kept at 1x')}
 let w,h,px=[];if(one){w=D.w;h=D.h;px=D.px}else{w=Math.ceil((D.w-best.ox)/F);h=Math.ceil((D.h-best.oy)/F);
 for(let y=0;y<h;y++){const row=[];for(let x=0;x<w;x++){const r=D.px[best.oy+y*F]||[];row.push(r[best.ox+x*F]||null)}px.push(row)}}
 if(best.bad)console.error(f,F+'x mismatches',best.bad);
 /* a solid black background (some wiki files have one): clear the black that touches the edges */
 {const bk=v=>v==='#000000';let edge=0;for(let x=0;x<w;x++){if(bk(px[0][x]))edge++;if(bk(px[h-1][x]))edge++}for(let y=0;y<h;y++){if(bk(px[y][0]))edge++;if(bk(px[y][w-1]))edge++}
  if(edge>(w+h)){const st=[];for(let x=0;x<w;x++){st.push([x,0],[x,h-1])}for(let y=0;y<h;y++){st.push([0,y],[w-1,y])}
   while(st.length){const[a,b]=st.pop();if(a<0||b<0||a>=w||b>=h||!bk(px[b][a]))continue;px[b][a]=null;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}console.error(f,'black background cleared')}}
 /* a cut-out sheet: keep only the biggest connected piece */
 if(CROP[key0]){const lab=px.map(r=>r.map(()=>0));let best=0,bestN=0,id=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!px[y][x]||lab[y][x])continue;id++;let n=0;const st=[[x,y]];lab[y][x]=id;while(st.length){const[a,b]=st.pop();n++;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=a+dx,Y=b+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&px[Y][X]&&!lab[Y][X]){lab[Y][X]=id;st.push([X,Y])}}}if(n>bestN){bestN=n;best=id}}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(lab[y][x]!==best)px[y][x]=null}
 let x0=w,x1=-1,y0=h,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(px[y][x]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 const pal=[],idx={};for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=px[y][x];if(v&&!(v in idx)){idx[v]=pal.length;pal.push(v)}}
 const two=pal.length>CH.length;let d='';
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=px[y][x];if(!v){d+=two?'..':'.';continue}const i=idx[v];d+=two?CH[Math.floor(i/CH.length)]+CH[i%CH.length]:CH[i]}
 const key=key0;/* where the feet are, so turning around pivots on the body, not on a held tool */
 let fs2=0,fn=0;for(let y=Math.max(y0,y1-3);y<=y1;y++)for(let x=x0;x<=x1;x++)if(px[y][x]){fs2+=x-x0+.5;fn++}
 res[key]={w:x1-x0+1,h:y1-y0+1,n:two?2:1,cx:+(fs2/fn).toFixed(1),p:pal.map(s=>s.slice(1)).join(''),d};
 console.error(key,res[key].w+'x'+res[key].h,pal.length+' colours')}
fs.writeFileSync(out,'/* NPC sprites from the game (c) Re-Logic, via terraria.wiki.gg: trimmed, palette + one char per pixel */\nconst NIMG='+JSON.stringify(res)+';\n');
console.error('bytes',fs.statSync(out).size);
