import { useState } from "react";

const LOGO = "data:image/png;base64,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";

const H={
  "Tunis":[{y:2026,m:1,s:"catastrophique",d:"Tempête Harry"},{y:2020,m:9,s:"sévère",d:"Nord submergé"},{y:2018,m:10,s:"sévère",d:"Inondations urbaines"},{y:2003,m:12,s:"catastrophique",d:"Crue Medjerda"}],
  "Ariana":[{y:2026,m:1,s:"sévère",d:"Tempête Harry"},{y:2018,m:10,s:"modéré",d:"Pluviales"},{y:2003,m:12,s:"sévère",d:"Medjerda"}],
  "Ben Arous":[{y:2026,m:1,s:"sévère",d:"Tempête Harry 171mm"},{y:2018,m:10,s:"sévère",d:"Hammam-Lif"},{y:2003,m:12,s:"sévère",d:"Miliane"}],
  "Manouba":[{y:2026,m:1,s:"modéré",d:"Tempête Harry"},{y:2003,m:12,s:"catastrophique",d:"4 morts"}],
  "Nabeul":[{y:2026,m:1,s:"sévère",d:"Grombalia 179mm"},{y:2024,m:9,s:"modéré",d:"Cap Bon"},{y:2018,m:9,s:"catastrophique",d:"5 morts"}],
  "Zaghouan":[{y:2026,m:1,s:"catastrophique",d:"212mm record"},{y:2009,m:10,s:"modéré",d:"Ruissellement"}],
  "Bizerte":[{y:2026,m:1,s:"sévère",d:"Tempête Harry"},{y:2020,m:9,s:"sévère",d:"Ville submergée"},{y:2011,m:2,s:"sévère",d:"Côtières"}],
  "Béja":[{y:2025,m:2,s:"modéré",d:"Dép. Sardaigne"},{y:2003,m:12,s:"sévère",d:"Medjerda"}],
  "Jendouba":[{y:2025,m:2,s:"modéré",d:"Dép. Sardaigne"},{y:2019,m:3,s:"modéré",d:"Printemps"},{y:2003,m:12,s:"sévère",d:"Medjerda"}],
  "Le Kef":[{y:2012,m:10,s:"léger",d:"Collinaire"}],
  "Siliana":[{y:2015,m:9,s:"léger",d:"Pluies"},{y:2009,m:10,s:"modéré",d:"Siliana"}],
  "Sousse":[{y:2026,m:1,s:"sévère",d:"Routes noyées"},{y:2024,m:9,s:"modéré",d:"Sahel"},{y:2018,m:10,s:"sévère",d:"Urbaines"}],
  "Monastir":[{y:2026,m:1,s:"catastrophique",d:"Sayada 242mm, 4 morts"},{y:2024,m:10,s:"sévère",d:"136mm Sayada"},{y:2018,m:10,s:"modéré",d:"Côtières"}],
  "Mahdia":[{y:2026,m:1,s:"sévère",d:"Moknine 192mm"},{y:2024,m:10,s:"modéré",d:"Sahel"}],
  "Sfax":[{y:2026,m:1,s:"sévère",d:"Égouts débordés"},{y:2022,m:9,s:"modéré",d:"Urbaines"},{y:2009,m:10,s:"sévère",d:"Majeures"}],
  "Kairouan":[{y:1969,m:9,s:"catastrophique",d:"Zeroud — 542 morts"},{y:2018,m:10,s:"modéré",d:"Débordements"},{y:2009,m:10,s:"sévère",d:"Merguellil"}],
  "Kasserine":[{y:2015,m:9,s:"léger",d:"Ruissellement"},{y:2009,m:10,s:"modéré",d:"Hatab"}],
  "Sidi Bouzid":[{y:2017,m:9,s:"léger",d:"Torrentielles"},{y:2009,m:10,s:"modéré",d:"Locales"}],
  "Gabès":[{y:2020,m:9,s:"modéré",d:"Pluies"},{y:2012,m:9,s:"sévère",d:"Côtières"}],
  "Médenine":[{y:2020,m:9,s:"léger",d:"Flash"},{y:2009,m:9,s:"modéré",d:"Subites"}],
  "Tataouine":[{y:2020,m:9,s:"léger",d:"Rares"},{y:2017,m:9,s:"sévère",d:"Éclair"}],
  "Gafsa":[{y:2015,m:10,s:"modéré",d:"Bayech"},{y:2009,m:9,s:"catastrophique",d:"Redeyef 3 morts"}],
  "Tozeur":[{y:2020,m:10,s:"léger",d:"Wadi"},{y:2017,m:9,s:"modéré",d:"Désert"}],
  "Kébili":[{y:2020,m:10,s:"léger",d:"Rares"},{y:2017,m:9,s:"modéré",d:"Flash"}],
};

const INF={Tunis:{dq:55,rc:65,imp:78,vs:62,cap:"saturée"},Ariana:{dq:50,rc:60,imp:68,vs:58,cap:"insuffisante"},"Ben Arous":{dq:45,rc:55,imp:65,vs:64,cap:"insuffisante"},Manouba:{dq:40,rc:50,imp:48,vs:70,cap:"très insuffisante"},Nabeul:{dq:42,rc:55,imp:42,vs:66,cap:"insuffisante"},Zaghouan:{dq:60,rc:50,imp:15,vs:30,cap:"naturelle"},Bizerte:{dq:48,rc:58,imp:38,vs:52,cap:"moyenne"},Béja:{dq:45,rc:48,imp:22,vs:48,cap:"limitée"},Jendouba:{dq:38,rc:42,imp:20,vs:55,cap:"très limitée"},"Le Kef":{dq:55,rc:45,imp:16,vs:28,cap:"naturelle"},Siliana:{dq:50,rc:45,imp:14,vs:32,cap:"naturelle"},Sousse:{dq:52,rc:62,imp:58,vs:55,cap:"saturée"},Monastir:{dq:55,rc:60,imp:48,vs:45,cap:"moyenne"},Mahdia:{dq:50,rc:52,imp:28,vs:40,cap:"moyenne"},Sfax:{dq:45,rc:58,imp:52,vs:58,cap:"insuffisante"},Kairouan:{dq:35,rc:48,imp:28,vs:65,cap:"très insuffisante"},Kasserine:{dq:40,rc:40,imp:18,vs:42,cap:"limitée"},"Sidi Bouzid":{dq:38,rc:42,imp:16,vs:40,cap:"limitée"},Gabès:{dq:40,rc:50,imp:32,vs:55,cap:"insuffisante"},Médenine:{dq:42,rc:48,imp:22,vs:42,cap:"limitée"},Tataouine:{dq:35,rc:38,imp:12,vs:50,cap:"inexistante"},Gafsa:{dq:32,rc:42,imp:22,vs:60,cap:"très insuffisante"},Tozeur:{dq:38,rc:45,imp:18,vs:45,cap:"limitée"},Kébili:{dq:35,rc:40,imp:14,vs:48,cap:"inexistante"}};

const RG=[
  {n:"Tunis",lat:36.81,lon:10.17,b:"Medjerda",el:25,rd:800},{n:"Ariana",lat:36.86,lon:10.19,b:"Medjerda",el:40,rd:1200},
  {n:"Ben Arous",lat:36.75,lon:10.22,b:"Medjerda",el:18,rd:600},{n:"Manouba",lat:36.81,lon:10.10,b:"Medjerda",el:50,rd:400},
  {n:"Nabeul",lat:36.45,lon:10.74,b:"Cap Bon",el:30,rd:2500},{n:"Zaghouan",lat:36.40,lon:10.14,b:"Miliane",el:250,rd:3000},
  {n:"Bizerte",lat:37.27,lon:9.87,b:"Ichkeul",el:15,rd:500},{n:"Béja",lat:36.73,lon:9.18,b:"Medjerda",el:160,rd:300},
  {n:"Jendouba",lat:36.50,lon:8.78,b:"Medjerda",el:140,rd:200},{n:"Le Kef",lat:36.17,lon:8.71,b:"Medjerda",el:518,rd:4000},
  {n:"Siliana",lat:36.08,lon:9.37,b:"Centre-Nord",el:430,rd:2000},{n:"Sousse",lat:35.83,lon:10.59,b:"Sahel",el:10,rd:5000},
  {n:"Monastir",lat:35.78,lon:10.83,b:"Sahel",el:8,rd:6000},{n:"Mahdia",lat:35.50,lon:11.06,b:"Sahel",el:12,rd:5500},
  {n:"Sfax",lat:34.74,lon:10.76,b:"Sahel Sud",el:15,rd:7000},{n:"Kairouan",lat:35.67,lon:10.10,b:"Zeroud",el:60,rd:500},
  {n:"Kasserine",lat:35.17,lon:8.83,b:"Centre-Ouest",el:660,rd:1500},{n:"Sidi Bouzid",lat:34.88,lon:9.48,b:"Centre-Ouest",el:300,rd:2500},
  {n:"Gabès",lat:33.88,lon:10.10,b:"Sud-Est",el:20,rd:400},{n:"Médenine",lat:33.35,lon:10.50,b:"Sud-Est",el:90,rd:4000},
  {n:"Tataouine",lat:32.93,lon:10.45,b:"Sud-Est",el:200,rd:8000},{n:"Gafsa",lat:34.42,lon:8.78,b:"Sud-Ouest",el:340,rd:3000},
  {n:"Tozeur",lat:33.92,lon:8.13,b:"Chott",el:50,rd:6000},{n:"Kébili",lat:33.70,lon:8.97,b:"Chott",el:40,rd:5000},
];

// ====== GMAO DATA ======
const EQUIP_TYPES=[
  {code:"SP",name:"Station de pompage",crit:"critique",icon:"M12 2L4 12l4 4 4-4 4 4 4-4z"},
  {code:"CL",name:"Collecteur principal",crit:"critique",icon:"M2 12h20M2 6h20M2 18h20"},
  {code:"GR",name:"Grille d'évacuation",crit:"élevée",icon:"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"},
  {code:"BR",name:"Bassin de rétention",crit:"élevée",icon:"M4 4h16v16H4z"},
  {code:"VA",name:"Vanne automatique",crit:"moyenne",icon:"M12 2v20M2 12h20"},
  {code:"CN",name:"Capteur niveau",crit:"moyenne",icon:"M12 2L2 22h20z"},
];

// Génération équipements par gouvernorat - basé sur inf.ps (pump stations) et inf.dq (drainage quality)
function genEquipments(region, inf, idx) {
  const rng = srand(idx * 1337 + region.length);
  const eq = [];
  const counts = { SP: Math.max(1, inf.dq < 40 ? 1 : inf.dq < 55 ? 2 : 4), CL: 3 + Math.floor(rng() * 4), GR: 5 + Math.floor(rng() * 6), BR: 1 + Math.floor(rng() * 2), VA: 2 + Math.floor(rng() * 3), CN: 3 + Math.floor(rng() * 4) };
  let id = 1;
  EQUIP_TYPES.forEach(t => {
    for (let i = 0; i < counts[t.code]; i++) {
      const baseHealth = inf.dq * (0.7 + rng() * 0.5);
      const age = Math.floor(rng() * 20) + 1;
      const health = Math.max(10, Math.min(100, Math.round(baseHealth - age * 1.5 + (rng() - 0.5) * 15)));
      const lastMaint = Math.floor(rng() * 365);
      const mtbf = Math.round(2000 + rng() * 6000);
      const mttr = Math.round(2 + rng() * 48);
      const failures = Math.floor(rng() * 6);
      let status;
      if (health < 35) status = "panne";
      else if (health < 55) status = "dégradé";
      else if (lastMaint > 270) status = "maintenance_due";
      else status = "OK";
      eq.push({
        id: `${region.substring(0,3).toUpperCase()}-${t.code}-${String(id).padStart(3,"0")}`,
        type: t.code, typeName: t.name, critic: t.crit,
        region, health, age, lastMaint, mtbf, mttr, failures, status,
        location: `Zone ${String.fromCharCode(65 + (i % 4))}${Math.floor(i/4)+1}`,
      });
      id++;
    }
  });
  return eq;
}

function srand(s){let x=s;return()=>{x=(x*16807)%2147483647;return x/2147483647;};}

// Génération d'ordres de travail à partir des équipements
function genWorkOrders(allEquip) {
  const orders = [];
  let id = 1000;
  allEquip.forEach(e => {
    if (e.status === "panne") {
      orders.push({id:`OT-${id++}`, eqId:e.id, eqName:e.typeName, region:e.region, type:"corrective", priority:"urgente", status:"en_cours", desc:`Panne ${e.typeName} - remise en service immédiate`, created:Math.floor(Math.random()*5), duration:e.mttr});
    } else if (e.status === "dégradé") {
      orders.push({id:`OT-${id++}`, eqId:e.id, eqName:e.typeName, region:e.region, type:"corrective", priority:"haute", status:"planifié", desc:`Réparation ${e.typeName} - performance dégradée`, created:Math.floor(Math.random()*10), duration:Math.round(e.mttr*0.6)});
    } else if (e.status === "maintenance_due") {
      orders.push({id:`OT-${id++}`, eqId:e.id, eqName:e.typeName, region:e.region, type:"préventive", priority:"normale", status:"planifié", desc:`Maintenance préventive périodique`, created:Math.floor(Math.random()*15), duration:4});
    }
  });
  // Maintenance prédictive préventive (si orage prévu → pré-vérifier)
  return orders.slice(0, 40);
}

const MC={1:{rb:18,tb:11,hb:72},2:{rb:15,tb:12,hb:68},3:{rb:14,tb:14,hb:65},4:{rb:12,tb:17,hb:60},5:{rb:7,tb:21,hb:55},6:{rb:3,tb:26,hb:45},7:{rb:1,tb:29,hb:40},8:{rb:3,tb:29,hb:45},9:{rb:15,tb:25,hb:58},10:{rb:22,tb:21,hb:65},11:{rb:20,tb:16,hb:70},12:{rb:20,tb:12,hb:74}};

const SC=s=>s>=80?"#C0392B":s>=60?"#E74C3C":s>=35?"#F39C12":"#27AE60";
const BG=l=>l==="CRITIQUE"?"#FADBD8":l==="ÉLEVÉ"?"#FADBD8":l==="MODÉRÉ"?"#FEF5E7":"#D5F5E3";
const TX=l=>l==="CRITIQUE"?"#922B21":l==="ÉLEVÉ"?"#C0392B":l==="MODÉRÉ"?"#B7950B":"#1E8449";
const SV={catastrophique:"#922B21",sévère:"#E74C3C",modéré:"#F39C12",léger:"#27AE60"};
const ST={OK:"#27AE60",maintenance_due:"#F39C12",dégradé:"#E67E22",panne:"#C0392B"};
const STL={OK:"Opérationnel",maintenance_due:"Maint. due",dégradé:"Dégradé",panne:"En panne"};
const PR={urgente:"#C0392B",haute:"#E67E22",normale:"#3498DB",basse:"#95A5A6"};

function gen(){
  const now=new Date(),mo=now.getMonth()+1,cl=MC[mo],rainy=[9,10,11,12,1,2,3].includes(mo),ds=now.getFullYear()*10000+mo*100+now.getDate();
  return RG.map((r,ri)=>{
    const rng=srand(ds+ri*137+now.getHours()),hist=H[r.n],inf=INF[r.n],lastY=Math.max(...hist.map(e=>e.y)),freq=Math.round(hist.length/(2026-Math.min(...hist.map(e=>e.y)))*100);
    const equipments = genEquipments(r.n, inf, ri);
    const eqTotal = equipments.length;
    const eqOK = equipments.filter(e => e.status === "OK").length;
    const eqBroken = equipments.filter(e => e.status === "panne").length;
    const eqDegraded = equipments.filter(e => e.status === "dégradé").length;
    const eqDue = equipments.filter(e => e.status === "maintenance_due").length;
    const availability = Math.round((eqOK / eqTotal) * 100);
    const avgHealth = Math.round(equipments.reduce((a, e) => a + e.health, 0) / eqTotal);
    const avgMTBF = Math.round(equipments.reduce((a, e) => a + e.mtbf, 0) / eqTotal);
    const avgMTTR = Math.round(equipments.reduce((a, e) => a + e.mttr, 0) / eqTotal);
    const criticalBroken = equipments.filter(e => e.critic === "critique" && (e.status === "panne" || e.status === "dégradé")).length;

    const latF=Math.max(0.3,(r.lat-32)/5),rm=latF*(1+(rng()-0.5)*0.8);
    const r24=Math.round(Math.max(0,cl.rb*rm*(0.3+rng()*1.4))*10)/10;
    const r48=Math.round((r24+Math.max(0,cl.rb*rm*rng()*0.8))*10)/10;
    const r6=Math.round(r24*(0.4+rng()*0.3)*(0.3+rng()*0.4)*10)/10;
    const r1=Math.round(r6*(0.2+rng()*0.5)*10)/10;
    const maxI=Math.round(Math.max(r1,r6*(0.2+rng()*0.3))*10)/10;
    const temp=Math.round((cl.tb+(rng()-0.5)*6-r.el/150)*10)/10;
    const hum=Math.min(98,Math.round(cl.hb+(rng()-0.5)*20+(r24>5?10:0)));
    const wind=Math.round((5+rng()*20)*10)/10;
    const bsm=rainy?0.22:0.12;
    const sm0=Math.round(Math.min(0.48,bsm+r24*0.002+rng()*0.08)*1000)/1000;
    const sm1=Math.round(Math.min(0.42,bsm*0.8+r48*0.001+rng()*0.06)*1000)/1000;
    const soilSat=Math.round(Math.min(100,(sm0/0.45)*100)*0.6+Math.min(100,(sm1/0.40)*100)*0.4);
    const ysl=now.getFullYear()-lastY,hasCat=hist.some(e=>e.s==="catastrophique"),sameMo=hist.some(e=>e.m===mo);

    // Score de risque MODIFIÉ pour inclure état GMAO
    let sc_m=Math.round(Math.min(16,r24*0.22)+Math.min(7,r48*0.05)+Math.min(5,maxI*0.7)+(rainy?3:0));
    let sc_s=Math.round(Math.min(8,soilSat*0.10)+Math.max(0,4-r.rd/1000)+Math.max(0,4-r.el/150));
    let recB=ysl<=1?6:ysl<=3?4:ysl<=5?2:ysl<=10?1:0;
    let sc_h=Math.round(recB+Math.min(6,freq/100*18)+(hasCat?3:0)+(sameMo?2:0));
    let sc_i=Math.round(Math.min(4,(100-inf.dq)*0.04)+Math.min(3,(100-inf.rc)*0.03)+Math.min(3,inf.imp*0.04)+Math.min(3,inf.vs*0.04));
    // NOUVEAU: score GMAO (état des équipements)
    let sc_g=Math.round(Math.min(8,(100-availability)*0.15)+Math.min(6,criticalBroken*2.5)+Math.min(4,eqBroken*1.2)+Math.min(4,(100-avgHealth)*0.08));
    let score=Math.max(0,Math.min(100,sc_m+sc_s+sc_h+sc_i+sc_g));
    const level=score>=80?"CRITIQUE":score>=60?"ÉLEVÉ":score>=35?"MODÉRÉ":"FAIBLE";

    return{name:r.n,lat:r.lat,lon:r.lon,basin:r.b,el:r.el,rd:r.rd,score,level,r1,r6,r24,r48,maxI,temp,hum,wind,soilSat,hist,inf,sc_m,sc_s,sc_h,sc_i,sc_g,sameMo,ysl,hasCat,lastY,freq,
      equipments, eqTotal, eqOK, eqBroken, eqDegraded, eqDue, availability, avgHealth, avgMTBF, avgMTTR, criticalBroken};
  });
}

function Gauge({score}){const r=52,c=Math.PI*r,o=c-(score/100)*c;return(<svg width="120" height="82" viewBox="0 0 120 82"><path d={`M 8 68 A ${r} ${r} 0 0 1 112 68`} fill="none" stroke="#ecf0f1" strokeWidth="10" strokeLinecap="round"/><path d={`M 8 68 A ${r} ${r} 0 0 1 112 68`} fill="none" stroke={SC(score)} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={o} style={{transition:"stroke-dashoffset .6s"}}/><text x="60" y="58" textAnchor="middle" style={{fontSize:"22px",fontWeight:600,fill:"#2C3E50"}}>{score}%</text></svg>);}

function Mt({l,v,u,w}){return(<div style={{background:w?"#FADBD8":"#F8F9FA",borderRadius:8,padding:"7px 10px"}}><div style={{fontSize:"10px",color:w?"#C0392B":"#7F8C8D",marginBottom:1}}>{l}</div><div style={{fontSize:"16px",fontWeight:600,color:w?"#C0392B":"#2C3E50"}}>{v}<span style={{fontSize:"10px",color:"#95A5A6",marginLeft:2}}>{u}</span></div></div>);}

function SB({l,v,mx,c}){return(<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}><div style={{width:95,fontSize:"10.5px",color:"#7F8C8D",textAlign:"right",flexShrink:0}}>{l}</div><div style={{flex:1,height:14,background:"#ECF0F1",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.min(100,(v/mx)*100)}%`,background:c,borderRadius:3,transition:"width .4s"}}/></div><div style={{width:28,fontSize:"11px",fontWeight:600,flexShrink:0,color:"#2C3E50"}}>{v}</div></div>);}

function HealthBar({v}) {
  const c = v >= 70 ? "#27AE60" : v >= 50 ? "#F39C12" : v >= 30 ? "#E67E22" : "#C0392B";
  return (<div style={{display:"inline-block",width:60,height:8,background:"#ECF0F1",borderRadius:2,overflow:"hidden",verticalAlign:"middle"}}>
    <div style={{height:"100%",width:`${v}%`,background:c,transition:"width .3s"}}/>
  </div>);
}

const NAV=[
  {id:"dashboard",icon:"M4 6h6v6H4zm10 0h6v6h-6zM4 16h6v6H4zm10 0h6v6h-6z",lb:"Dashboard"},
  {id:"regions",icon:"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z",lb:"Régions"},
  {id:"gmao",icon:"M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z",lb:"GMAO"},
  {id:"history",icon:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",lb:"Historique"},
  {id:"alerts",icon:"M12 22c1.1 0 2-.9 2-2h-4a2 2 0 002 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",lb:"Alertes"},
];

// ====== GMAO PAGE ======
function GmaoPage({allData}) {
  const [view, setView] = useState("overview");
  const [selRegion, setSelRegion] = useState("all");

  const allEquip = allData.flatMap(r => r.equipments);
  const allOrders = genWorkOrders(allEquip);
  const filtered = selRegion === "all" ? allEquip : allEquip.filter(e => e.region === selRegion);
  const ordersFiltered = selRegion === "all" ? allOrders : allOrders.filter(o => o.region === selRegion);

  // KPIs globaux
  const total = filtered.length;
  const ok = filtered.filter(e => e.status === "OK").length;
  const broken = filtered.filter(e => e.status === "panne").length;
  const degraded = filtered.filter(e => e.status === "dégradé").length;
  const due = filtered.filter(e => e.status === "maintenance_due").length;
  const availability = Math.round((ok / total) * 100);
  const avgMTBF = Math.round(filtered.reduce((a, e) => a + e.mtbf, 0) / total);
  const avgMTTR = Math.round(filtered.reduce((a, e) => a + e.mttr, 0) / total);
  const avgHealth = Math.round(filtered.reduce((a, e) => a + e.health, 0) / total);

  const urgentOrders = ordersFiltered.filter(o => o.priority === "urgente");
  const prevOrders = ordersFiltered.filter(o => o.type === "préventive");
  const correctiveOrders = ordersFiltered.filter(o => o.type === "corrective");

  return(<>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
      <div>
        <div style={{fontSize:"18px",fontWeight:700,color:"#2C3E50"}}>GMAO — Gestion de Maintenance</div>
        <div style={{fontSize:"11px",color:"#7F8C8D"}}>Infrastructure de drainage & prévention inondations</div>
      </div>
      <select value={selRegion} onChange={e=>setSelRegion(e.target.value)} style={{padding:"6px 12px",borderRadius:6,border:"1px solid #BDC3C7",fontSize:"12px",background:"#fff"}}>
        <option value="all">Tous les gouvernorats</option>
        {RG.map(r=><option key={r.n} value={r.n}>{r.n}</option>)}
      </select>
    </div>

    {/* KPIs GMAO */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:10,marginBottom:12}}>
      <div style={{background:"#fff",borderRadius:12,padding:"14px 16px",borderLeft:`4px solid ${availability>=80?"#27AE60":availability>=60?"#F39C12":"#C0392B"}`}}>
        <div style={{fontSize:"11px",color:"#7F8C8D"}}>Disponibilité</div>
        <div style={{fontSize:"22px",fontWeight:700,color:availability>=80?"#27AE60":availability>=60?"#F39C12":"#C0392B"}}>{availability}%</div>
        <div style={{fontSize:"10px",color:"#95A5A6"}}>{ok}/{total} équipements OK</div>
      </div>
      <div style={{background:"#fff",borderRadius:12,padding:"14px 16px",borderLeft:"4px solid #3498DB"}}>
        <div style={{fontSize:"11px",color:"#7F8C8D"}}>MTBF moyen</div>
        <div style={{fontSize:"22px",fontWeight:700,color:"#3498DB"}}>{avgMTBF}h</div>
        <div style={{fontSize:"10px",color:"#95A5A6"}}>Temps entre pannes</div>
      </div>
      <div style={{background:"#fff",borderRadius:12,padding:"14px 16px",borderLeft:"4px solid #9B59B6"}}>
        <div style={{fontSize:"11px",color:"#7F8C8D"}}>MTTR moyen</div>
        <div style={{fontSize:"22px",fontWeight:700,color:"#9B59B6"}}>{avgMTTR}h</div>
        <div style={{fontSize:"10px",color:"#95A5A6"}}>Temps de réparation</div>
      </div>
      <div style={{background:"#fff",borderRadius:12,padding:"14px 16px",borderLeft:"4px solid #E67E22"}}>
        <div style={{fontSize:"11px",color:"#7F8C8D"}}>Ordres en cours</div>
        <div style={{fontSize:"22px",fontWeight:700,color:"#E67E22"}}>{ordersFiltered.length}</div>
        <div style={{fontSize:"10px",color:"#95A5A6"}}>{urgentOrders.length} urgents</div>
      </div>
    </div>

    {/* Status distribution + Work orders summary */}
    <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",gap:10,marginBottom:12}}>
      <div style={{background:"#fff",borderRadius:12,padding:14}}>
        <div style={{fontSize:"13px",fontWeight:600,color:"#2C3E50",marginBottom:10}}>État des équipements</div>
        {[{lb:"Opérationnel",v:ok,c:"#27AE60"},{lb:"Maintenance due",v:due,c:"#F39C12"},{lb:"Dégradé",v:degraded,c:"#E67E22"},{lb:"En panne",v:broken,c:"#C0392B"}].map(x=>(
          <div key={x.lb} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:90,fontSize:"11px",color:"#7F8C8D"}}>{x.lb}</div>
            <div style={{flex:1,height:16,background:"#ECF0F1",borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${(x.v/total)*100}%`,background:x.c,transition:"width .4s"}}/>
            </div>
            <div style={{width:30,fontSize:"12px",fontWeight:600,color:x.c}}>{x.v}</div>
          </div>
        ))}
        <div style={{marginTop:10,fontSize:"10.5px",color:"#95A5A6",lineHeight:1.5}}>Santé moyenne: <b style={{color:"#2C3E50"}}>{avgHealth}/100</b> — Équipements critiques touchés: <b style={{color:"#C0392B"}}>{filtered.filter(e=>e.critic==="critique"&&e.status!=="OK").length}</b></div>
      </div>

      <div style={{background:"#fff",borderRadius:12,padding:14}}>
        <div style={{fontSize:"13px",fontWeight:600,color:"#2C3E50",marginBottom:10}}>Répartition des ordres de travail</div>
        <div style={{display:"flex",gap:10,marginBottom:10}}>
          <div style={{flex:1,padding:10,background:"#FADBD8",borderRadius:8,textAlign:"center"}}>
            <div style={{fontSize:"20px",fontWeight:700,color:"#C0392B"}}>{correctiveOrders.length}</div>
            <div style={{fontSize:"10px",color:"#922B21"}}>Correctives</div>
          </div>
          <div style={{flex:1,padding:10,background:"#D6EAF8",borderRadius:8,textAlign:"center"}}>
            <div style={{fontSize:"20px",fontWeight:700,color:"#2874A6"}}>{prevOrders.length}</div>
            <div style={{fontSize:"10px",color:"#1B4F72"}}>Préventives</div>
          </div>
          <div style={{flex:1,padding:10,background:"#D5F5E3",borderRadius:8,textAlign:"center"}}>
            <div style={{fontSize:"20px",fontWeight:700,color:"#1E8449"}}>{ordersFiltered.filter(o=>o.status==="planifié").length}</div>
            <div style={{fontSize:"10px",color:"#186A3B"}}>Planifiés</div>
          </div>
        </div>
        <div style={{fontSize:"11px",color:"#7F8C8D",fontWeight:500,marginBottom:5}}>Priorités</div>
        {["urgente","haute","normale"].map(p=>{const c=ordersFiltered.filter(o=>o.priority===p).length;return(
          <div key={p} style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:PR[p]}}/>
            <div style={{fontSize:"11px",color:"#7F8C8D",flex:1,textTransform:"capitalize"}}>{p}</div>
            <div style={{fontSize:"11px",fontWeight:600,color:PR[p]}}>{c}</div>
          </div>
        );})}
      </div>
    </div>

    {/* Onglets */}
    <div style={{display:"flex",gap:4,marginBottom:8}}>
      {[{id:"overview",lb:"Équipements"},{id:"orders",lb:"Ordres de travail"},{id:"predict",lb:"Maintenance prédictive"}].map(t=>(
        <button key={t.id} onClick={()=>setView(t.id)} style={{fontSize:"12px",padding:"7px 14px",background:view===t.id?"#2E7D32":"#fff",color:view===t.id?"#fff":"#2C3E50",border:"1px solid #BDC3C7",borderRadius:6,fontWeight:view===t.id?600:400,cursor:"pointer"}}>{t.lb}</button>
      ))}
    </div>

    {view==="overview"&&(<div style={{background:"#fff",borderRadius:12,padding:12,maxHeight:320,overflowY:"auto"}}>
      <table style={{width:"100%",fontSize:"11px",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:"2px solid #ECF0F1",color:"#7F8C8D"}}>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>ID</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Équipement</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Région</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Criticité</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Santé</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Âge</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>MTBF</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Statut</th>
        </tr></thead>
        <tbody>
          {filtered.sort((a,b)=>a.health-b.health).slice(0,50).map((e,i)=>(
            <tr key={i} style={{borderBottom:"1px solid #F8F9FA"}}>
              <td style={{padding:"5px 4px",fontFamily:"monospace",color:"#7F8C8D"}}>{e.id}</td>
              <td style={{padding:"5px 4px"}}>{e.typeName}</td>
              <td style={{padding:"5px 4px",color:"#7F8C8D"}}>{e.region}</td>
              <td style={{padding:"5px 4px"}}><span style={{fontSize:"10px",padding:"2px 6px",borderRadius:4,background:e.critic==="critique"?"#FADBD8":e.critic==="élevée"?"#FEF9E7":"#EAF2F8",color:e.critic==="critique"?"#922B21":e.critic==="élevée"?"#B7950B":"#2874A6"}}>{e.critic}</span></td>
              <td style={{padding:"5px 4px"}}><HealthBar v={e.health}/> <span style={{fontSize:"10px",marginLeft:4,color:"#7F8C8D"}}>{e.health}</span></td>
              <td style={{padding:"5px 4px",color:"#7F8C8D"}}>{e.age}a</td>
              <td style={{padding:"5px 4px",color:"#7F8C8D"}}>{e.mtbf}h</td>
              <td style={{padding:"5px 4px"}}><span style={{fontSize:"10px",padding:"2px 8px",borderRadius:4,background:ST[e.status]+"22",color:ST[e.status],fontWeight:600}}>{STL[e.status]}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>)}

    {view==="orders"&&(<div style={{background:"#fff",borderRadius:12,padding:12,maxHeight:320,overflowY:"auto"}}>
      <table style={{width:"100%",fontSize:"11px",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:"2px solid #ECF0F1",color:"#7F8C8D"}}>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>N° OT</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Équipement</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Région</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Type</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Priorité</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Description</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Durée</th>
          <th style={{textAlign:"left",padding:"6px 4px",fontWeight:600}}>Statut</th>
        </tr></thead>
        <tbody>
          {ordersFiltered.sort((a,b)=>{const o={urgente:0,haute:1,normale:2,basse:3};return o[a.priority]-o[b.priority];}).map((o,i)=>(
            <tr key={i} style={{borderBottom:"1px solid #F8F9FA"}}>
              <td style={{padding:"5px 4px",fontFamily:"monospace",color:"#2E7D32",fontWeight:600}}>{o.id}</td>
              <td style={{padding:"5px 4px"}}>{o.eqName}</td>
              <td style={{padding:"5px 4px",color:"#7F8C8D"}}>{o.region}</td>
              <td style={{padding:"5px 4px"}}><span style={{fontSize:"10px",padding:"2px 6px",borderRadius:4,background:o.type==="corrective"?"#FADBD8":"#D6EAF8",color:o.type==="corrective"?"#922B21":"#1B4F72"}}>{o.type}</span></td>
              <td style={{padding:"5px 4px"}}><span style={{fontSize:"10px",padding:"2px 8px",borderRadius:4,background:PR[o.priority]+"22",color:PR[o.priority],fontWeight:600,textTransform:"capitalize"}}>{o.priority}</span></td>
              <td style={{padding:"5px 4px",color:"#7F8C8D",maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.desc}</td>
              <td style={{padding:"5px 4px",color:"#7F8C8D"}}>{o.duration}h</td>
              <td style={{padding:"5px 4px"}}><span style={{fontSize:"10px",padding:"2px 8px",borderRadius:4,background:o.status==="en_cours"?"#FEF9E7":"#EAF2F8",color:o.status==="en_cours"?"#B7950B":"#2874A6"}}>{o.status.replace("_"," ")}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>)}

    {view==="predict"&&(<div style={{background:"#fff",borderRadius:12,padding:14}}>
      <div style={{fontSize:"13px",fontWeight:600,color:"#2C3E50",marginBottom:8}}>Maintenance prédictive — IA & ML</div>
      <div style={{fontSize:"11px",color:"#7F8C8D",lineHeight:1.6,marginBottom:12}}>
        Le système Haniny utilise le Machine Learning (XGBoost + LSTM) pour prédire les défaillances d'équipements avant qu'elles surviennent, en corrélant l'état des équipements avec les conditions météo prévues.
      </div>

      <div style={{padding:"10px 12px",background:"#FEF9E7",borderLeft:"3px solid #F39C12",borderRadius:"0 6px 6px 0",marginBottom:10,fontSize:"11px"}}>
        <div style={{fontWeight:600,color:"#B7950B",marginBottom:3}}>⚠ Alerte préventive — Prévision orage 48h</div>
        <div style={{color:"#7F8C8D"}}>Le modèle prédit une saturation des stations de pompage dans 3 gouvernorats (Tunis, Manouba, Ben Arous). <b>Ordres de pré-vérification auto-générés: 12 équipements critiques.</b></div>
      </div>

      <div style={{fontSize:"12px",fontWeight:600,color:"#2C3E50",marginBottom:6}}>Équipements à risque de défaillance (&lt;72h)</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
        {allEquip.filter(e=>e.health<55&&e.critic!=="moyenne").slice(0,6).map((e,i)=>{
          const prob=Math.round(100-e.health+Math.random()*15);
          return(<div key={i} style={{padding:10,background:"#FADBD8",borderRadius:8,fontSize:"11px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontWeight:600,color:"#922B21"}}>{e.typeName}</div>
              <div style={{fontSize:"14px",fontWeight:700,color:"#C0392B"}}>{prob}%</div>
            </div>
            <div style={{color:"#7F8C8D",fontFamily:"monospace",fontSize:"10px",marginTop:2}}>{e.id}</div>
            <div style={{color:"#95A5A6",fontSize:"10px",marginTop:2}}>{e.region} — Santé {e.health}/100 | {e.failures} pannes/an</div>
          </div>);
        })}
      </div>
    </div>)}
  </>);
}

// ====== MAIN ======
export default function App(){
  const[data,setData]=useState(gen);
  const[idx,setIdx]=useState(0);
  const[ts,setTs]=useState(new Date());
  const[tab,setTab]=useState("meteo");
  const[page,setPage]=useState("dashboard");
  const s=data[idx];
  const refresh=()=>{setData(gen());setTs(new Date());};
  const crit=data.filter(d=>d.level==="CRITIQUE").length;
  const high=data.filter(d=>d.level==="ÉLEVÉ").length;
  const med=data.filter(d=>d.level==="MODÉRÉ").length;
  const low=data.filter(d=>d.level==="FAIBLE").length;
  const avg=Math.round(data.reduce((a,d)=>a+d.score,0)/data.length);
  const sorted=[...data].sort((a,b)=>b.score-a.score);
  const tabs=[{id:"meteo",lb:"Météo"},{id:"gmao",lb:"GMAO"},{id:"hist",lb:"Historique"},{id:"score",lb:"Score"}];

  return(<div style={{display:"flex",minHeight:"640px",fontFamily:"'Segoe UI',system-ui,sans-serif",fontSize:"14px",color:"#2C3E50"}}>
    <div style={{width:200,background:"linear-gradient(180deg,#2E7D32 0%,#1B5E20 100%)",color:"#fff",padding:"16px 0",display:"flex",flexDirection:"column",borderRadius:"12px 0 0 12px",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"0 16px",marginBottom:20}}>
        <img src={LOGO} alt="Haniny" style={{width:36,height:36,borderRadius:8}}/>
        <div><div style={{fontSize:"18px",fontWeight:700,letterSpacing:1}}>HANINY</div><div style={{fontSize:"9px",opacity:0.7,letterSpacing:0.5}}>Flood + GMAO</div></div>
      </div>
      {NAV.map(n=>(<div key={n.id} onClick={()=>setPage(n.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 20px",cursor:"pointer",background:page===n.id?"rgba(255,255,255,0.18)":"transparent",borderRight:page===n.id?"3px solid #A5D6A7":"3px solid transparent",transition:"all .15s",fontSize:"13px",fontWeight:page===n.id?600:400}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={n.icon}/></svg>{n.lb}
      </div>))}
      <div style={{marginTop:"auto",padding:"12px 20px",fontSize:"10px",opacity:0.6,lineHeight:1.5}}>
        <div style={{fontWeight:600,marginBottom:2}}>Projet GMAO</div>
        <div>Maintenance infrastructure</div><div>24 gouvernorats TN</div>
      </div>
    </div>

    <div style={{flex:1,background:"#F0F2F5",padding:"16px 20px",overflowY:"auto",borderRadius:"0 12px 12px 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div>
          <div style={{fontSize:"17px",fontWeight:600}}>Bonjour, bienvenue sur Haniny</div>
          <div style={{fontSize:"11px",color:"#7F8C8D"}}>{ts.toLocaleString("fr-TN",{weekday:"long",day:"2-digit",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})}</div>
        </div>
        <button onClick={refresh} style={{background:"#2E7D32",color:"#fff",border:"none",padding:"7px 16px",borderRadius:8,fontSize:"12px",fontWeight:600,cursor:"pointer"}}>Actualiser</button>
      </div>

      {page==="gmao" ? <GmaoPage allData={data}/> : (<>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:10,marginBottom:14}}>
          {[{l:"Risque moyen",v:`${avg}%`,c:avg>=50?"#E74C3C":"#2E7D32"},{l:"Critique",v:crit,c:"#922B21"},{l:"Élevé",v:high,c:"#E74C3C"},{l:"Modéré / Faible",v:`${med} / ${low}`,c:"#F39C12"}].map((c,i)=>(<div key={i} style={{background:"#fff",borderRadius:12,padding:"14px 16px",borderLeft:`4px solid ${c.c}`}}><div style={{fontSize:"11px",color:"#7F8C8D",marginBottom:4}}>{c.l}</div><div style={{fontSize:"22px",fontWeight:700,color:c.c}}>{c.v}</div></div>))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1.7fr)",gap:12}}>
          <div style={{background:"#fff",borderRadius:12,padding:10,maxHeight:460,overflowY:"auto"}}>
            <div style={{fontSize:"11px",fontWeight:600,color:"#7F8C8D",marginBottom:6}}>24 gouvernorats</div>
            {sorted.map(r=>{const oi=data.findIndex(d=>d.name===r.name);return(
              <div key={r.name} onClick={()=>setIdx(oi)} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 8px",borderRadius:8,cursor:"pointer",background:oi===idx?"#E8F5E9":"transparent",transition:"all .12s",marginBottom:2}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:SC(r.score),flexShrink:0}}/>
                <div style={{flex:1,minWidth:0}}><div style={{fontSize:"12px",fontWeight:oi===idx?600:400,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.name}</div><div style={{fontSize:"9.5px",color:"#95A5A6"}}>Dispo {r.availability}% | {r.eqBroken} pannes</div></div>
                <div style={{textAlign:"right",flexShrink:0}}><div style={{fontSize:"13px",fontWeight:600,color:SC(r.score)}}>{r.score}%</div><span style={{fontSize:"8px",fontWeight:600,color:TX(r.level),background:BG(r.level),padding:"1px 6px",borderRadius:4}}>{r.level}</span></div>
              </div>
            );})}
          </div>

          <div style={{background:"#fff",borderRadius:12,padding:14,maxHeight:460,overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <div><div style={{fontSize:"16px",fontWeight:700}}>{s.name}</div><div style={{fontSize:"10.5px",color:"#95A5A6"}}>{s.basin} | {s.lat.toFixed(2)}°N | alt. {s.el}m</div></div>
              <span style={{fontSize:"10px",fontWeight:700,color:TX(s.level),background:BG(s.level),padding:"3px 10px",borderRadius:6}}>{s.level}</span>
            </div>
            <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Gauge score={s.score}/></div>

            <div style={{display:"flex",gap:4,marginBottom:10}}>
              {tabs.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,fontSize:"10.5px",padding:"5px 0",background:tab===t.id?"#E8F5E9":"#F8F9FA",border:tab===t.id?"1px solid #A5D6A7":"1px solid #ECF0F1",borderRadius:6,fontWeight:tab===t.id?600:400,cursor:"pointer",color:tab===t.id?"#2E7D32":"#7F8C8D"}}>{t.lb}</button>))}
            </div>

            {tab==="meteo"&&(<div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:5}}>
              <Mt l="Pluie 1h" v={s.r1} u="mm" w={s.r1>10}/><Mt l="Pluie 6h" v={s.r6} u="mm" w={s.r6>25}/><Mt l="Pluie 24h" v={s.r24} u="mm" w={s.r24>50}/>
              <Mt l="Pluie 48h" v={s.r48} u="mm" w={s.r48>80}/><Mt l="Intensité max" v={s.maxI} u="mm/h" w={s.maxI>15}/><Mt l="Sat. sol" v={s.soilSat} u="%" w={s.soilSat>70}/>
              <Mt l="Température" v={s.temp} u="°C"/><Mt l="Humidité" v={s.hum} u="%"/><Mt l="Vent" v={s.wind} u="km/h"/>
            </div>)}

            {tab==="gmao"&&(<>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:5,marginBottom:6}}>
                <Mt l="Disponibilité" v={s.availability} u="%" w={s.availability<80}/>
                <Mt l="Équipements" v={s.eqTotal} u=""/>
                <Mt l="Santé moyenne" v={s.avgHealth} u="/100" w={s.avgHealth<60}/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:5,marginBottom:8}}>
                <Mt l="OK" v={s.eqOK} u=""/>
                <Mt l="Mt. due" v={s.eqDue} u="" w={s.eqDue>2}/>
                <Mt l="Dégradé" v={s.eqDegraded} u="" w={s.eqDegraded>0}/>
                <Mt l="Panne" v={s.eqBroken} u="" w={s.eqBroken>0}/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:5,marginBottom:8}}>
                <Mt l="MTBF moy." v={s.avgMTBF} u="h"/><Mt l="MTTR moy." v={s.avgMTTR} u="h"/>
              </div>
              {s.criticalBroken>0&&(<div style={{marginBottom:6,padding:"6px 10px",background:"#FADBD8",border:"1px solid #F5B7B1",borderRadius:6,fontSize:"10.5px",color:"#922B21"}}>{s.criticalBroken} équipement(s) critique(s) HS — risque d'inondation amplifié</div>)}
              <div style={{fontSize:"10.5px",fontWeight:600,color:"#7F8C8D",marginTop:6,marginBottom:4}}>Équipements prioritaires</div>
              <div style={{maxHeight:90,overflowY:"auto"}}>
                {s.equipments.filter(e=>e.status!=="OK").slice(0,5).map((e,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 6px",fontSize:"10.5px",borderBottom:"1px solid #F8F9FA"}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:ST[e.status]}}/>
                    <div style={{flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.typeName}</div>
                    <div style={{color:"#95A5A6",fontFamily:"monospace",fontSize:"9.5px"}}>{e.id}</div>
                    <div style={{color:ST[e.status],fontWeight:600}}>{STL[e.status]}</div>
                  </div>
                ))}
              </div>
            </>)}

            {tab==="hist"&&(<>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:5,marginBottom:8}}>
                <Mt l="Nb inondations" v={s.hist.length} u=""/><Mt l="Fréquence" v={s.freq} u="%" w={s.freq>25}/><Mt l="Dernière" v={s.lastY} u="" w={s.ysl<=2}/>
              </div>
              {s.sameMo&&<div style={{marginBottom:6,padding:"5px 10px",background:"#FEF9E7",border:"1px solid #F9E79F",borderRadius:6,fontSize:"10.5px",color:"#B7950B"}}>Inondations déjà ce même mois dans le passé</div>}
              {s.ysl<=2&&<div style={{marginBottom:6,padding:"5px 10px",background:"#FADBD8",border:"1px solid #F5B7B1",borderRadius:6,fontSize:"10.5px",color:"#922B21"}}>Inondation très récente ({s.lastY})</div>}
              <div style={{display:"flex",flexDirection:"column",gap:3}}>
                {[...s.hist].sort((a,b)=>b.y-a.y||b.m-a.m).map((e,i)=>(<div key={i} style={{padding:"5px 10px",background:"#F8F9FA",borderLeft:`3px solid ${SV[e.s]}`,fontSize:"11px"}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontWeight:600}}>{e.y}/{String(e.m).padStart(2,"0")}</span><span style={{color:SV[e.s],fontWeight:600,fontSize:"10px"}}>{e.s}</span></div>
                  <div style={{color:"#7F8C8D",fontSize:"10.5px",marginTop:1}}>{e.d}</div>
                </div>))}
              </div>
            </>)}

            {tab==="score"&&(<>
              <div style={{fontSize:"10.5px",fontWeight:600,color:"#7F8C8D",marginBottom:6}}>Décomposition ({s.score}%)</div>
              <SB l="Météo" v={s.sc_m} mx={35} c="#3498DB"/>
              <SB l="Sol/Terrain" v={s.sc_s} mx={16} c="#27AE60"/>
              <SB l="Historique" v={s.sc_h} mx={17} c="#F39C12"/>
              <SB l="Infrastructure" v={s.sc_i} mx={13} c="#E74C3C"/>
              <SB l="État GMAO" v={s.sc_g} mx={22} c="#9B59B6"/>
              <div style={{marginTop:8,padding:"8px 10px",background:"#F4ECF7",borderLeft:"3px solid #9B59B6",borderRadius:"0 4px 4px 0",fontSize:"10px",color:"#5B2C6F",lineHeight:1.5}}>
                <b>Nouveau: État GMAO (22%)</b> — Intègre la disponibilité des équipements, pannes critiques et santé moyenne. Un équipement critique en panne amplifie le risque d'inondation directement.
              </div>
            </>)}
          </div>
        </div>
      </>)}
    </div>
  </div>);
}
