import {inflateSync} from "node:zlib";
import {createHash} from "node:crypto";
const table=Uint32Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
export function crc32(b){let c=0xffffffff;for(const x of b)c=table[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
export function inspectPNG(b){
 if(!Buffer.isBuffer(b)||b.length<45||b.subarray(0,8).toString("hex")!=="89504e470d0a1a0a")throw Error("PNG inválido");
 let off=8,h,ended=false,data=[],seenIDAT=false,idatEnded=false,palette=false;
 while(off+12<=b.length){
  const len=b.readUInt32BE(off),end=off+12+len;
  if(end>b.length)throw Error("PNG truncado");
  const type=b.toString("ascii",off+4,off+8),p=b.subarray(off+8,end-4);
  if(crc32(b.subarray(off+4,end-4))!==b.readUInt32BE(end-4))throw Error("CRC PNG inválido: "+type);
  if(!h&&type!=="IHDR")throw Error("IHDR ausente");
  if(type==="IHDR"){if(h||len!==13)throw Error("IHDR inválido");h={w:p.readUInt32BE(0),h:p.readUInt32BE(4),depth:p[8],color:p[9],interlace:p[12]};if(p[10]||p[11]||h.interlace>1)throw Error("Método PNG inválido");}
  else if(type==="PLTE"){if(seenIDAT||palette||!len||len%3||len>768)throw Error("Paleta inválida");palette=true;}
  else if(type==="IDAT"){if(idatEnded)throw Error("IDAT descontínuo");seenIDAT=true;data.push(p);}
  else if(type==="IEND"){if(len||!seenIDAT||end!==b.length)throw Error("IEND inválido");ended=true;break;}
  else if(type[0]===type[0].toUpperCase())throw Error("Chunk crítico desconhecido");
  if(seenIDAT&&type!=="IDAT")idatEnded=true;
  off=end;
 }
 if(!h||!ended||!h.w||!h.h||h.w*h.h>25000000)throw Error("Dimensões ou final PNG inválidos");
 const depths={0:[1,2,4,8,16],2:[8,16],3:[1,2,4,8],4:[8,16],6:[8,16]},channels={0:1,2:3,3:1,4:2,6:4};
 if(!depths[h.color]?.includes(h.depth)||(h.color===3&&!palette))throw Error("Formato de cor inválido");
 const passes=h.interlace?[[0,0,8,8],[4,0,8,8],[0,4,4,8],[2,0,4,4],[0,2,2,4],[1,0,2,2],[0,1,1,2]]:[[0,0,1,1]];
 const rows=[];let total=0;
 for(const [x,y,dx,dy] of passes){const w=Math.max(0,Math.ceil((h.w-x)/dx)),n=Math.max(0,Math.ceil((h.h-y)/dy));if(!w||!n)continue;const stride=1+Math.ceil(w*channels[h.color]*h.depth/8);rows.push([stride,n]);total+=stride*n;}
 const raw=inflateSync(Buffer.concat(data),{maxOutputLength:total});
 if(raw.length!==total)throw Error("Tamanho de pixels PNG inválido");
 let pos=0;for(const [stride,n] of rows)for(let k=0;k<n;k++,pos+=stride)if(raw[pos]>4)throw Error("Filtro PNG inválido");
 return {format:"PNG",width:h.w,height:h.h,sha256:createHash("sha256").update(b).digest("hex"),bytes:b.length,integrity:true};
}
