// Catálogo libre: discos con licencia Creative Commons en Internet Archive (archive.org). No pide cuenta.
// Para quitar un disco, borra su línea.
const DISCOS=[
"OrquestaDePerros-RolesYOficios","jac51","Underflavour-Samizdat","MNF022_DCM--Elevacion","MNF021_Eviru_Dibad--Altitud_Sur",
"MNF018_Sir_Leaks--Sonidos_Bajotierra","tranz017dubmastor-SegurandoAsPontas_826","ourwastedyouth","sc-anthology","KSBPCoast2Coast",
"dmitriy-samoylenko-apple-juice-in-my-mixer","dmitriy-samoylenko-elements-knowledge","dmitriy-samoylenko-life-we-dance","alma-sententia","kenji-daylight",
"modergrade-eternal-triang","DLR070","DLR087","DLR055","toulp1","MK-ODDyssey","MK-SongsAndWrongs","hpr093_Taker51","onmp071","mt021",
"breaknorth","TDCD015","BLUnderwood_Geo_Sync_Deluxe","Dewback_842","badpanda006"];
// Lee un disco y devuelve sus canciones; descarta licencias que no sean CC BY, CC BY-SA o CC0
async function leerDisco(id){
  const k='disco2:'+id;
  try{const c=JSON.parse(localStorage.getItem(k));if(c&&Date.now()-c.t<6048e5)return c.d}catch{}
  const r=await fetch('https://archive.org/metadata/'+id);if(!r.ok)throw 0;
  const j=await r.json(),m=j.metadata||{},lic=String(m.licenseurl||'');
  const uno=x=>String(Array.isArray(x)?x[0]:x||'');
  const seg=l=>String(l||0).split(':').reduce((a,b)=>a*60+ +b,0);
  const d={id,disco:uno(m.title)||id,artista:uno(m.creator),lic,c:[]};
  if(/creativecommons\.org\/(licenses\/by(-sa)?\/|publicdomain\/zero)/.test(lic)){
    const base=new Map();
    for(const f of j.files||[]){
      if(!/\.mp3$/i.test(f.name)||f.private)continue;
      const b=(f.source==='derivative'&&f.original?f.original:f.name).replace(/\.[^.]+$/,'').replace(/_(64|128)kb$/i,''),o=base.get(b);
      if(!o||(/VBR/.test(f.format)&&!/VBR/.test(o.format)))base.set(b,f)}
    for(const f of base.values()){const s=seg(f.length);if(s&&(s<60||s>600))continue;
      d.c.push({f:f.name,n:uno(f.title)||f.name.split('/').pop().replace(/\.mp3$/i,'').replace(/_/g,' '),a:uno(f.artist||f.creator)||d.artista})}
    d.c=d.c.slice(0,14);
  }
  try{localStorage.setItem(k,JSON.stringify({t:Date.now(),d}))}catch{}
  return d;
}
const urlCancion=(id,f)=>'https://archive.org/download/'+id+'/'+f.split('/').map(encodeURIComponent).join('/');
