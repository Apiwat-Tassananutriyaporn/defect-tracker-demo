'use strict';

// All demo data lives in this page. No storage, network, or authentication is used.
const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/><path d="M9 7h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>', back: '<path d="M19 12H5m5-5-5 5 5 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>', checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  wrench: '<path d="M14 5a6 6 0 0 0-7 7L3 16a3 3 0 0 0 5 5l5-5a6 6 0 0 0 7-8l-4 4-4-4 4-4Z"/>',
  pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  door: '<path d="M4 21h16M6 21V3h12v18M14 12h1"/>',
  bed: '<path d="M3 18V8m18 10V8M3 14h18v6M3 11h18M6 11V6h12v5M8 8h2m4 0h2"/>',
  bath: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6Zm2 9v1m12-1v1M6 11V5a2 2 0 0 1 4 0v1m-1 2h3"/>',
  sofa: '<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M5 10a2 2 0 0 0-3 2v6h20v-6a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-1-2ZM5 18v3m14-3v3"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  paint: '<path d="M4 4h12v7H4zM16 7h4v8h-9v6H8v-6a3 3 0 0 1 3-3h9"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8L21 9h-8z"/>',
  droplet: '<path d="M12 3S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12-7-12Z"/>',
  tile: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 3v18M3 12h18"/>',
  air: '<path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h5a3 3 0 1 1-3 3"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  camera: '<path d="M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v12H3V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
  edit: '<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14Z"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.home}</svg>`;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const statusLabels = {open:'รอแก้ไข',pending:'รอตรวจ',rejected:'ส่งกลับแก้ไข',approved:'ผ่านแล้ว'};
const categories = ['งานสี','งานไม้','งานกระเบื้อง','งานไฟฟ้า','งานประปา','งานแอร์'];
const categoryIcons = ['paint','door','tile','bolt','droplet','air'];
const projectPhotos = [
  {src:'assets/house-01.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสีเทาพร้อมระเบียงและสนามหญ้า'},
  {src:'assets/house-02.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสองชั้นสีขาวท่ามกลางต้นไม้'},
  {src:'assets/house-03.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสไตล์โมเดิร์นสีน้ำตาลและดำ'}
];
const roomNames = ['ห้องนั่งเล่น','ห้องนอนใหญ่','ห้องน้ำ','ห้องครัว','ภายนอกบ้าน'];
const main = document.querySelector('#main');
const modal = document.querySelector('#modal');
let serial = 100;
let toastTimer;
let modalContext = null;
let draftImage = null;
const objectURLs = new Set();
let state = {page:'projects', projectId:null, roomId:null, tab:'rooms', filter:'all', query:'', category:'all', projectQuery:'', projectSort:'default'};

function houseArt(tone = 0) {
  const palette = [['#e7eee4','#b7c7ad','#fcfcf4','#728772'],['#e9edea','#a8bdb6','#f3f3ea','#5c7771'],['#ece9df','#b6bca0','#f8f4e8','#818d6f']][tone % 3];
  return `<svg viewBox="0 0 500 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="500" height="210" fill="${palette[0]}"/><circle cx="405" cy="47" r="26" fill="#fffdf1" opacity=".7"/><path d="M0 152Q95 125 178 150T500 144V210H0Z" fill="${palette[1]}" opacity=".45"/><path d="M0 175Q150 149 500 175V210H0Z" fill="${palette[1]}" opacity=".35"/><path d="m96 167 136-17 176 30-149 20Z" fill="#798b78" opacity=".13"/><path d="M135 82h212v92H135Z" fill="${palette[2]}"/><path d="m123 85 109-53 128 53Z" fill="${palette[3]}"/><path d="m143 78 90-43 104 43Z" fill="${palette[3]}"/><path d="M246 96h114v79H246Z" fill="#e1e5d7"/><path d="M237 92h132v8H237Z" fill="${palette[3]}"/><path d="M155 101h43v47h-43Zm60 0h24v73h-24Zm51 12h74v36h-74Z" fill="#829f9a"/><path d="M158 104h37v40h-37Zm111 12h68v27h-68Z" fill="#b9d2c9"/><path d="M176 102v45m-20-22h40m107-10v32" stroke="#f7f6e9" stroke-width="3"/><path d="M250 175h115M132 175h107" stroke="#c5cdb8" stroke-width="4"/><path d="m220 174-14 36h50l-18-36Z" fill="#d3dacb"/><path d="M383 172v-59M109 172v-48" stroke="#8b9979" stroke-width="4"/><ellipse cx="383" cy="103" rx="26" ry="37" fill="${palette[1]}"/><ellipse cx="109" cy="119" rx="20" ry="29" fill="${palette[1]}"/><ellipse cx="374" cy="97" rx="15" ry="26" fill="#c5d2b8"/><path d="M80 177h52m231 0h50" stroke="#9eb18f" stroke-width="6" stroke-linecap="round"/><path d="M30 190h55m335-5h32" stroke="#a5b797" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function samplePhoto(type) {
  const scenes = {
    wall: '<rect width="600" height="400" fill="#dedbd2"/><path d="M0 325h600v75H0Z" fill="#b4a691"/><path d="M0 317h600v12H0Z" fill="#eae6dc"/><path d="m330 0-22 75 20 36-38 48 10 43-32 28 8 54" fill="none" stroke="#8d8476" stroke-width="4"/><path d="m310 75-36 15-18 31m44 81 35 20 13 33" fill="none" stroke="#a49b8c" stroke-width="2"/><rect x="62" y="90" width="45" height="65" rx="3" fill="#f4f0e8"/><path d="M75 120h19M80 114v14m11-14v14" stroke="#b4aea0" stroke-width="3"/>',
    tile: '<rect width="600" height="400" fill="#d8d5c9"/><path d="M0 100h600M0 200h600M0 300h600M100 0v400M250 0v400M400 0v400M550 0v400" stroke="#f1eee5" stroke-width="7"/><path d="m250 103 30 35-12 24 41 38m-29-62 30-14" fill="none" stroke="#908b7a" stroke-width="4"/><path d="M102 304h146v93H102Z" fill="#c3c0b0"/><path d="M250 201v99" stroke="#847b67" stroke-width="8"/>',
    wood: '<rect width="600" height="400" fill="#ddd9cf"/><rect x="125" y="20" width="310" height="380" fill="#827464"/><rect x="142" y="33" width="280" height="367" fill="#b4a28a"/><path d="M160 45v355M196 45v355M231 45v355M267 45v355M302 45v355M338 45v355M373 45v355M407 45v355" stroke="#a49279" stroke-width="2"/><path d="M142 34v366" stroke="#4e4e43" stroke-width="9"/><rect x="362" y="200" width="36" height="8" rx="4" fill="#676e66"/><path d="m140 265 35-14 13 16-15 11 16 18-48 13Z" fill="#d7c9ae"/>',
    ac: '<rect width="600" height="400" fill="#dadfd9"/><path d="M0 315h600v85H0Z" fill="#c6cfc7"/><rect x="110" y="75" width="380" height="130" rx="16" fill="#f4f5ee"/><path d="M125 170h350m-345 9h340" stroke="#a3b1a8" stroke-width="4"/><rect x="442" y="100" width="21" height="7" rx="3" fill="#9bb4aa"/><path d="M290 206v40m15-10v33m-32-27v35" stroke="#90aca4" stroke-width="3"/><ellipse cx="290" cy="324" rx="54" ry="8" fill="#93b2a6" opacity=".4"/>',
    pipe: '<rect width="600" height="400" fill="#d2d8d4"/><path d="M0 100h600M0 200h600M0 300h600M150 0v400M300 0v400M450 0v400" stroke="#e8ece5" stroke-width="3"/><path d="M205 30v135q0 30 30 30h75v145" fill="none" stroke="#a3aca5" stroke-width="32"/><path d="M205 30v135q0 30 30 30h75v145" fill="none" stroke="#e6e8df" stroke-width="22"/><path d="M289 267h42M185 118h40" stroke="#a9b7ac" stroke-width="9"/><path d="m328 279 5 14a5 5 0 0 1-10 0Z" fill="#88a9aa"/>'
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">${scenes[type] || scenes.wall}<rect width="600" height="400" fill="#b8c3a6" opacity=".06"/><rect x="20" y="361" width="128" height="23" rx="4" fill="#263d35" opacity=".65"/><text x="30" y="377" font-family="sans-serif" font-size="11" fill="white">DEMO · ILLUSTRATION</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

let projects = [
  {id:'p1',name:'บ้าน A-01',tone:0,rooms:roomNames.map((name,i)=>({id:`a${i}`,name}))},
  {id:'p2',name:'บ้าน A-02',tone:1,rooms:roomNames.slice(0,4).map((name,i)=>({id:`b${i}`,name}))},
  {id:'p3',name:'บ้านสุขุมวิท 71',tone:2,rooms:roomNames.map((name,i)=>({id:`c${i}`,name}))}
];
const seeds = [
  ['p1','a0','งานสี','รอยแตกร้าวบริเวณผนัง','พบรอยแตกร้าวแนวตั้งบริเวณข้างปลั๊กไฟ กรุณาอุดรอยและเก็บสีให้เรียบเนียน','open','wall'],
  ['p1','a2','งานกระเบื้อง','ยาแนวกระเบื้องไม่เต็มร่อง','เก็บยาแนวบริเวณพื้นห้องน้ำและทำความสะอาดก่อนส่งตรวจ','pending','tile'],
  ['p1','a1','งานไม้','ขอบประตูมีรอยบิ่น','เก็บผิวและสีบริเวณขอบประตูให้กลมกลืนกับบานเดิม','rejected','wood'],
  ['p1','a0','งานแอร์','แอร์มีน้ำหยด','ตรวจสอบแนวท่อน้ำทิ้งและทดสอบการระบายน้ำ','pending','ac'],
  ['p1','a3','งานประปา','ข้อต่อท่อน้ำใต้ซิงก์รั่ว','ทดสอบแล้วไม่พบการรั่วซึม','approved','pipe'],
  ['p1','a4','งานสี','สีผนังภายนอกไม่สม่ำเสมอ','เก็บสีผนังบริเวณทางเข้าบ้าน','approved','wall'],
  ['p2','b0','งานสี','เก็บสีผนังห้องนั่งเล่น','เก็บสีให้สม่ำเสมอตลอดแนว','open','wall'],
  ['p2','b2','งานประปา','น้ำซึมบริเวณข้อต่อ','ตรวจสอบข้อต่อหลังอ่างล้างหน้า','pending','pipe'],
  ['p2','b1','งานไม้','มือจับประตูหลวม','','open','wood'],
  ['p2','b3','งานกระเบื้อง','กระเบื้องพื้นเป็นรอย','เปลี่ยนแผ่นที่เป็นรอยเรียบร้อย','approved','tile'],
  ['p3','c0','งานแอร์','ท่อน้ำทิ้งแอร์ระบายช้า','ทดสอบระบบระบายน้ำอีกครั้ง','pending','ac'],
  ['p3','c1','งานสี','ผนังมีรอยแตกร้าว','ซ่อมรอยและทาสีใหม่','rejected','wall'],
  ['p3','c2','งานกระเบื้อง','เก็บยาแนวพื้นห้องน้ำ','','approved','tile']
];
let defects = seeds.map((s,i)=>({id:`DF-${String(i+1).padStart(3,'0')}`,projectId:s[0],roomId:s[1],category:s[2],title:s[3],description:s[4],status:s[5],image:s[5]==='approved'?null:samplePhoto(s[6]),created:'7 ธ.ค. 2569',reason:s[5]==='rejected'?'ยังเก็บผิวไม่เรียบ กรุณาตรวจสอบและแก้ไขอีกครั้ง':''}));
const getProject = id => projects.find(project=>project.id===id);
const getDefect = id => defects.find(defect=>defect.id===id);
const roomName = defect => getProject(defect.projectId)?.rooms.find(room=>room.id===defect.roomId)?.name || 'ไม่ระบุตำแหน่ง';
const badge = status => `<span class="badge ${status}">${status==='open'?'รอแก้':statusLabels[status]}</span>`;
function counts(list) {return {all:list.length,open:list.filter(d=>d.status==='open'||d.status==='rejected').length,pending:list.filter(d=>d.status==='pending').length,approved:list.filter(d=>d.status==='approved').length,rejected:list.filter(d=>d.status==='rejected').length};}
function statsHTML(list, projectMode = false) {
  const c=counts(list);
  const cards = projectMode ? [['งานทั้งหมด',c.all,'รายการ','layers',''],['รอแก้ไข',c.open,'รายการ','wrench','amber'],['รอตรวจ',c.pending,'รายการ','clipboard','blue'],['ผ่านแล้ว',c.approved,'รายการ','checkCircle','green']] : [['โครงการทั้งหมด',projects.length,'โครงการ','home',''],['รอแก้ไข',c.open,'รายการ','wrench','amber'],['รอตรวจ',c.pending,'รายการ','clipboard','blue'],['ผ่านแล้ว',c.approved,'รายการ','checkCircle','green']];
  return `<section class="stats" aria-label="สรุปสถานะ">${cards.map(([label,value,unit,glyph,color])=>`<div class="stat"><div class="stat-top">${label}<span class="stat-icon ${color}">${icon(glyph)}</span></div><div class="stat-value">${value}<small>${unit}</small></div></div>`).join('')}</section>`;
}
function searchHTML(value,placeholder,kind) {return `<label class="search">${icon('search')}<input type="search" data-search="${kind}" value="${escapeHTML(value)}" placeholder="${placeholder}" aria-label="${placeholder}"></label>`;}
function projectCardsHTML() {
  let list = projects.filter(p=>p.name.toLocaleLowerCase().includes(state.projectQuery.toLocaleLowerCase()));
  if(state.projectSort==='name') list.sort((a,b)=>a.name.localeCompare(b.name,'th'));
  if(state.projectSort==='pending') list.sort((a,b)=>counts(defects.filter(d=>d.projectId===b.id)).pending-counts(defects.filter(d=>d.projectId===a.id)).pending);
  return list.map(p=>{
    const jobs=defects.filter(d=>d.projectId===p.id),c=counts(jobs);
    const percent=c.all?Math.round(c.approved/c.all*100):0;
    const photo=projectPhotos[p.tone % projectPhotos.length];
    return `<a class="project-card" href="#project/${p.id}" aria-label="เปิด ${escapeHTML(p.name)}"><div class="project-art"><img src="${photo.src}" alt="${photo.alt}" width="1200" height="800" loading="lazy" decoding="async"><span class="project-art-label"><i></i>${c.all&&c.all===c.approved?'ตรวจครบแล้ว':'กำลังดำเนินการ'}</span><span class="project-open">${icon('arrow')}</span></div><div class="project-body"><h3>${escapeHTML(p.name)}</h3><div class="project-meta">${icon('door')}${p.rooms.length} ห้อง<span class="separator">·</span>${c.all} งาน</div>${statusPillsHTML(jobs,false,true)}<div class="project-progress"><div class="progress-label"><span>ตรวจผ่านแล้ว</span><strong>${percent}%</strong></div><div class="progress-bar" role="progressbar" aria-label="งานผ่านแล้ว" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${percent}%"></i></div></div></div></a>`;
  }).join('')+(list.length===0?emptyHTML('ไม่พบบ้าน','ลองค้นหาด้วยชื่ออื่น','home'):'')+`<button class="add-card" data-action="new-project"><span class="add-circle">${icon('plus')}</span><strong>เพิ่มบ้าน</strong></button>`;
}
function renderProjects() {
  main.innerHTML=`<div class="page-heading"><div><h1>โครงการทั้งหมด</h1><p>${projects.length} บ้านที่ดูแล · ${defects.length} งานทั้งหมด</p></div><button class="btn primary" data-action="new-project">${icon('plus')}เพิ่มบ้าน</button></div>${statusPillsHTML(defects)}<div class="section-heading"><h2>บ้านทั้งหมด <span>${projects.length}</span></h2></div><div class="toolbar project-toolbar">${searchHTML(state.projectQuery,'ค้นหาชื่อบ้าน','projects')}<select data-select="project-sort" aria-label="เรียงโครงการ"><option value="default">เรียงตามบ้าน</option><option value="pending">รอตรวจมากที่สุด</option><option value="name">ชื่อ ก–ฮ</option></select></div><section class="project-grid" id="project-cards" aria-label="รายการโครงการ">${projectCardsHTML()}</section>`;
  main.querySelector('[data-select="project-sort"]').value=state.projectSort;
}

function emptyHTML(title,description,glyph='clipboard',action='') {return `<div class="empty">${icon(glyph)}<h3>${title}</h3><p>${description}</p>${action}</div>`;}
function defectCardHTML(d) {
  return `<button class="defect-card task-row" data-action="detail" data-id="${d.id}" aria-label="เปิด ${d.id} ${escapeHTML(d.title)} ${statusLabels[d.status]}"><div class="defect-photo">${d.image?`<img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" loading="lazy">`:removedPhotoHTML()}</div><div class="defect-body"><h3>${escapeHTML(d.title)}</h3><p>${escapeHTML(d.category)}${state.page==='review'?` · ${escapeHTML(getProject(d.projectId).name)} · ${escapeHTML(roomName(d))}`:!state.roomId?` · ${escapeHTML(roomName(d))}`:''}</p>${badge(d.status)}</div>${icon('chevron')}</button>`;
}

function removedPhotoHTML() {return `<div class="photo-removed">${icon('checkCircle')}<strong>ตรวจรับเรียบร้อยแล้ว</strong><span>ลบรูปหลังตรวจผ่านตามข้อกำหนด</span></div>`;}
function scopedDefects() {return state.page==='review'?defects.filter(d=>d.status==='pending'):defects.filter(d=>d.projectId===state.projectId&&(!state.roomId||d.roomId===state.roomId));}
function filteredDefects() {
  return scopedDefects().filter(d=>(state.filter==='all'||(state.filter==='open'?(d.status==='open'||d.status==='rejected'):d.status===state.filter))&&(state.category==='all'||d.category===state.category)&&[d.id,d.title,d.description,roomName(d),getProject(d.projectId).name].join(' ').toLowerCase().includes(state.query.toLowerCase()));
}
function defectListHTML() {
  const list=filteredDefects();
  return list.map(defectCardHTML).join('') || emptyHTML(state.page==='review'?'ไม่มีงานรอตรวจในรายการนี้':'ยังไม่มีจุดตรวจในรายการนี้',state.query||state.category!=='all'||state.filter!=='all'?'ลองเปลี่ยนคำค้นหาหรือตัวกรอง':state.page==='review'?'งานที่ช่างส่งตรวจจะปรากฏที่นี่':'เริ่มบันทึกปัญหาด้วยรูปภาพและตำแหน่ง','clipboard',state.page!=='review'&&state.filter==='all'&&!state.query?'<button class="btn primary" data-action="new-defect">บันทึก Defect แรก</button>':'');
}
function defectToolbarHTML() {return `<div class="toolbar">${searchHTML(state.query,'ค้นหารหัส จุดตรวจ หรือห้อง','defects')}<select data-select="category" aria-label="กรองประเภทงาน"><option value="all">ประเภทงานทั้งหมด</option>${categories.map(c=>`<option>${c}</option>`).join('')}</select><span class="result-count" id="defect-result-count">${filteredDefects().length} รายการ</span></div>`;}
function roomIcon(name) {
  return /นอน/.test(name)?'bed':/น้ำ/.test(name)?'bath':/นั่งเล่น/.test(name)?'sofa':/ภายนอก/.test(name)?'home':'door';
}
function statusPillsHTML(list, interactive=false, compact=false) {
  const c=counts(list),tag=interactive?'button':'span';
  return `<div class="status-pills ${compact?'compact-status':'summary-status'}" aria-label="สรุปสถานะ">${[['open','รอแก้',c.open,'wrench'],['pending','รอตรวจ',c.pending,'clock'],['approved','ผ่านแล้ว',c.approved,'checkCircle']].map(([value,label,total,glyph])=>`<${tag} class="status-pill ${value} ${total===0?'is-zero':''}" ${interactive?`data-action="project-filter" data-filter="${value}"`:''}><span class="status-label">${compact?'<i></i>':icon(glyph)}${label}</span><b>${total}${compact?'':'<small>งาน</small>'}</b></${tag}>`).join('')}</div>`;
}
function roomCardsHTML(p) {
  return `<section class="room-cards" aria-label="ห้องในบ้าน">${p.rooms.map(r=>{
    const list=defects.filter(d=>d.projectId===p.id&&d.roomId===r.id);
    return `<a class="room-card" href="#project/${p.id}/room/${r.id}"><span class="room-symbol ${roomIcon(r.name)}">${icon(roomIcon(r.name))}</span><div class="room-card-title"><h2>${escapeHTML(r.name)}</h2><p>${list.length} งาน</p></div><span class="room-chevron">${icon('chevron')}</span>${statusPillsHTML(list,false,true)}</a>`;
  }).join('')||emptyHTML('ยังไม่มีห้อง','', 'door','<button class="btn primary" data-action="add-room">เพิ่มห้อง</button>')}</section>`;
}
function renderProject() {
  const p=getProject(state.projectId),room=p.rooms.find(r=>r.id===state.roomId);
  const list=scopedDefects(),c=counts(list),showRooms=!room&&state.tab==='rooms';
  main.classList.add('inspection-page');
  main.innerHTML=`<div class="inspection-heading"><a class="page-back" href="${room||state.tab!=='rooms'?`#project/${p.id}`:'#projects'}" data-action="${!room&&state.tab!=='rooms'?'back-rooms':''}" aria-label="${room?'กลับไปห้องในบ้าน':'กลับ'}">${icon('back')}</a><span class="heading-symbol">${icon(room?roomIcon(room.name):'home')}</span><div><h1>${escapeHTML(room?room.name:state.tab==='defects'?'งานทั้งหมด':state.tab==='manage'?'จัดการห้อง':p.name)}</h1><p>${room||state.tab!=='rooms'?escapeHTML(p.name):`${p.rooms.length} ห้อง · ${c.all} งานทั้งหมด`}</p></div>${showRooms?`<button class="btn outline" data-action="add-room">${icon('plus')}เพิ่มห้อง</button>`:''}</div>
  ${showRooms?`${statusPillsHTML(list,true)}<div class="section-heading"><h2>ห้องทั้งหมด <span>${p.rooms.length}</span></h2><button class="manage-rooms" data-action="rooms">${icon('edit')}จัดการห้อง</button></div>${roomCardsHTML(p)}`:state.tab==='manage'?roomsHTML(p):`
    <div class="task-section-heading"><button class="all-tasks" data-action="filter" data-filter="all" aria-pressed="${state.filter==='all'}">งานทั้งหมด <span>${c.all}</span></button><details class="task-search"><summary aria-label="ค้นหาหรือกรองงาน">${icon('search')}<span>ค้นหา / กรอง</span></summary>${defectToolbarHTML()}</details></div>
    <div class="status-tabs" role="group" aria-label="กรองสถานะ">${[['open','รอแก้',c.open],['pending','รอตรวจ',c.pending],['approved','ผ่านแล้ว',c.approved]].map(([value,label,total])=>`<button class="status-tab ${value} ${state.filter===value?'active':''}" data-action="filter" data-filter="${value}" aria-pressed="${state.filter===value}"><i></i>${label}<b>${total}</b></button>`).join('')}</div>
    <section class="defect-grid" id="defect-list" aria-label="รายการ Defect">${defectListHTML()}</section>`}
    <div class="create-bar"><button class="btn primary" data-action="new-defect">${icon('camera')}เพิ่ม Defect ${icon('plus')}</button></div>`;
  if(main.querySelector('[data-select="category"]'))main.querySelector('[data-select="category"]').value=state.category;
}

function renderReview() {
  const list=defects.filter(d=>d.status==='pending');
  main.innerHTML=`<div class="page-heading"><div><h1>งานรอตรวจ</h1><p>${list.length} งาน</p></div></div>${defectToolbarHTML()}<section class="defect-grid" id="defect-list" aria-label="รายการงานรอตรวจ">${defectListHTML()}</section>`;
  main.querySelector('[data-select="category"]').value=state.category;
}
function addRoom() {
  showModal('เพิ่มห้อง',escapeHTML(getProject(state.projectId).name),`<label class="field">ชื่อห้อง<input name="name" required maxlength="80" placeholder="เช่น ห้องนอน" autofocus></label>`,`${cancelButton}<button class="btn primary" type="submit">เพิ่มห้อง</button>`,'add-room-form');
}

function roomsHTML(p) {
  return `<section class="room-panel"><div class="panel-head"><div><h2>จัดการห้อง</h2></div><span class="badge approved">${p.rooms.length} ตำแหน่ง</span></div><div class="room-list">${p.rooms.map(r=>{const used=defects.filter(d=>d.projectId===p.id&&d.roomId===r.id).length;return `<div class="room-row"><span class="stat-icon">${icon('door')}</span><div><strong>${escapeHTML(r.name)}</strong><small>${used} รายการ Defect</small></div><div class="room-actions"><button class="icon-btn" data-action="rename-room" data-id="${r.id}" aria-label="แก้ชื่อ ${escapeHTML(r.name)}">${icon('edit')}</button><button class="icon-btn" data-action="delete-room" data-id="${r.id}" ${used?'disabled title="มี Defect อ้างอิงอยู่ จึงยังลบไม่ได้"':''} aria-label="ลบ ${escapeHTML(r.name)}">${icon('trash')}</button></div></div>`;}).join('')||'<div class="notice"><p>ยังไม่มีห้อง เพิ่มห้องแรกได้ด้านล่าง</p></div>'}</div><form class="room-add" id="room-form"><input name="name" required maxlength="80" placeholder="ชื่อห้อง / ตำแหน่งใหม่" aria-label="ชื่อห้อง / ตำแหน่งใหม่"><button class="btn primary" type="submit">${icon('plus')}เพิ่มห้อง</button></form></section>`;
}
function render() {
  if(state.page==='project'&&!getProject(state.projectId)) {location.hash='projects';return;}
  const nav=state.page==='review'?'review':'projects';
  document.querySelectorAll('[data-nav]').forEach(el=>{el.classList.toggle('active',el.dataset.nav===nav);if(el.dataset.nav===nav) el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  document.querySelector('#review-count').textContent=defects.filter(d=>d.status==='pending').length;
  document.querySelector('#breadcrumb').innerHTML=state.page==='project'?`<a href="#projects">โครงการทั้งหมด</a><span>/</span><strong>${escapeHTML(getProject(state.projectId).name)}</strong>`:`พื้นที่ทำงาน <span>/</span><strong>${state.page==='review'?'งานรอตรวจ':'โครงการทั้งหมด'}</strong>`;
  main.classList.remove('inspection-page');
  if(state.page==='projects') renderProjects();else if(state.page==='review') renderReview();else renderProject();
  document.title=`${state.page==='project'?getProject(state.projectId).name:state.page==='review'?'งานรอตรวจ':'โครงการทั้งหมด'} · บ้านพร้อม`;
}
function route() {
  closeModal();
  const match=location.hash.match(/^#project\/(p\d+)(?:\/room\/([a-z]\d+))?$/);
  state={...state,page:match?'project':location.hash==='#review'?'review':'projects',projectId:match?match[1]:null,roomId:match?.[2]||null,tab:'rooms',filter:'all',query:'',category:'all'};
  if(state.roomId&&!getProject(state.projectId)?.rooms.some(r=>r.id===state.roomId)){location.hash=`project/${state.projectId}`;return;}
  render();window.scrollTo(0,0);
}
function toast(message) {clearTimeout(toastTimer);const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);}
function releaseImage(url) {if(objectURLs.has(url)){URL.revokeObjectURL(url);objectURLs.delete(url);}}
function cleanDraft() {if(draftImage){releaseImage(draftImage);draftImage=null;}}
function closeModal() {if(modal.open) modal.close();cleanDraft();modalContext=null;}
function showModal(title,subtitle,body,actions,formId=null,context={}) {
  cleanDraft();modalContext=context;
  modal.className=context.view||'';
  modal.innerHTML=`<div class="modal-head"><div><h2 id="modal-title">${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div><button class="icon-btn" type="button" data-action="close" aria-label="ปิดหน้าต่าง">${icon('close')}</button></div>${formId?`<form id="${formId}">`:''}<div class="modal-body">${body}</div><div class="modal-actions">${actions}</div>${formId?'</form>':''}`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  const focus=formId==='defect-form'&&!context.defectId?modal.querySelector('button'):modal.querySelector('[autofocus]')||modal.querySelector('input:not([type=file]),textarea')||modal.querySelector('button');
  focus?.focus();
}
const cancelButton = '<button class="btn" type="button" data-action="close">ยกเลิก</button>';
function newProject() {
  showModal('เพิ่มบ้าน','',`<label class="field">ชื่อบ้าน / โครงการ<input name="name" placeholder="เช่น บ้าน A-03" required maxlength="100" autofocus></label>`,`${cancelButton}<button class="btn primary" type="submit">เพิ่มบ้าน</button>`,'project-form');
}

function defectForm(id=null) {
  const d=id?getDefect(id):null;
  if(id&&(!d||!['open','rejected'].includes(d.status))) return;
  const p=getProject(d?d.projectId:state.projectId);
  if(!p.rooms.length) {addRoom();toast('เพิ่มห้องก่อนสร้าง Defect');return;}
  const selectedRoom=d?.roomId||state.roomId||(p.rooms.length===1?p.rooms[0].id:'');
  showModal(d?'แก้ไขคำอธิบาย':'เพิ่ม Defect',escapeHTML(p.name),`${!d?`<div class="field photo-field"><label class="upload" id="upload-preview">${icon('camera')}<strong>ถ่ายรูป / เลือกรูป</strong><span class="upload-hint">รูปจุดที่ต้องแก้ไข</span><input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/gif" required aria-label="ถ่ายรูปหรือเลือกรูปจุดตรวจ"></label><p class="form-error" id="image-error" role="alert"></p></div>`:''}<label class="field">ห้อง<select name="room" required ${d?'disabled':''}><option value="" disabled ${!selectedRoom?'selected':''}>เลือกห้อง</option>${p.rooms.map(r=>`<option value="${r.id}" ${selectedRoom===r.id?'selected':''}>${escapeHTML(r.name)}</option>`).join('')}</select></label><fieldset class="category-field"><legend>ประเภทงาน</legend><div class="category-options">${categories.map((c,i)=>`<label><input type="radio" name="category" value="${c}" required ${d?.category===c?'checked':''} ${d?'disabled':''}><span>${icon(categoryIcons[i])}${c.replace('งานกระเบื้อง','กระเบื้อง')}</span></label>`).join('')}</div></fieldset><label class="field">คำอธิบาย <small>(ไม่บังคับ)</small><textarea name="description" maxlength="2000" placeholder="เช่น สีผนังลอกข้างหน้าต่าง" rows="2">${escapeHTML(d?.description||'')}</textarea></label><p class="form-error" id="defect-error" role="alert"></p>`,d?'<button class="btn primary" type="submit">บันทึก</button>':'<button class="btn primary" type="submit" name="save" value="continue">บันทึกและเพิ่มต่อ</button><button class="btn text-primary" type="submit" name="save" value="done">บันทึก</button>','defect-form',{defectId:id,projectId:p.id,view:'defect-editor'});
}
function detail(id) {
  const d=getDefect(id);if(!d)return;
  const canEdit=['open','rejected'].includes(d.status);
  showModal(d.status==='pending'?'ตรวจงาน':'รายละเอียดงาน',`${escapeHTML(getProject(d.projectId).name)} · ${escapeHTML(roomName(d))}`,`<div class="detail-status">${badge(d.status)}</div><div class="detail-image">${d.image?`<img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}">`:removedPhotoHTML()}</div><h3 class="detail-title">${escapeHTML(d.title)}</h3><dl class="detail-facts"><div>${icon('home')}<dt>ห้อง</dt><dd>${escapeHTML(roomName(d))}</dd></div><div>${icon('layers')}<dt>ประเภทงาน</dt><dd>${escapeHTML(d.category)}</dd></div><div>${icon('clipboard')}<dt>คำอธิบาย</dt><dd>${escapeHTML(d.description||'—')}</dd></div></dl>${d.status==='rejected'?`<div class="reason"><strong>เหตุผลที่ส่งกลับ</strong><br>${escapeHTML(d.reason||'ไม่ได้ระบุเหตุผล')}</div>`:''}<details class="detail-more"><summary>เพิ่มเติม</summary><p>${d.id} · ${d.created}</p><div class="detail-secondary">${canEdit?`<button class="btn" data-action="edit-defect" data-id="${d.id}">${icon('edit')}แก้คำอธิบาย</button>`:''}<button class="btn danger" data-action="delete-defect" data-id="${d.id}">${icon('trash')}ลบงาน</button></div></details>`,d.status==='pending'?`<button class="btn danger" data-action="reject" data-id="${d.id}">ส่งกลับแก้ไข</button><button class="btn success" data-action="approve" data-id="${d.id}">ตรวจผ่าน</button>`:'<button class="btn primary" data-action="close">ปิด</button>',null,{defectId:id,view:'defect-detail'});
}

function confirmApprove(id) {if(getDefect(id)?.status!=='pending')return;showModal('ยืนยันตรวจผ่านงาน','ตรวจสอบหน้างานเรียบร้อยแล้ว',`<p style="font-size:12px">รายการ <strong>${id}</strong> จะเปลี่ยนเป็น “ผ่านแล้ว” และลบรูปออกอัตโนมัติ โดยยังเก็บข้อมูลรายการไว้</p><p class="guide-note">เมื่อผ่านแล้วจะเปิดกลับมาแก้ไขไม่ได้ หากพบปัญหาใหม่ให้สร้าง Defect ใหม่</p>`,`<button class="btn" data-action="detail" data-id="${id}">กลับ</button><button class="btn primary" data-action="approve-confirm" data-id="${id}">${icon('check')}ยืนยันตรวจผ่าน</button>`,null,{defectId:id});}
function rejectForm(id) {if(getDefect(id)?.status!=='pending')return;showModal('ส่งกลับแก้ไข',`รายการ ${id}`,`<label class="field">เหตุผลที่ส่งกลับ <small>(ไม่บังคับ)</small><textarea name="reason" maxlength="2000" placeholder="ระบุจุดที่ยังต้องแก้ไข เพื่อให้ทีมงานตรวจสอบอีกครั้ง"></textarea></label>`,`<button class="btn" type="button" data-action="detail" data-id="${id}">กลับ</button><button class="btn primary" type="submit">ส่งกลับแก้ไข</button>`,'reject-form',{defectId:id});}
function guide() {showModal('ยินดีต้อนรับสู่บ้านพร้อม','เดโมสำหรับหัวหน้างาน',`<ol class="guide-list"><li><strong>เลือกหรือสร้างโครงการ</strong><br>บ้านหนึ่งหลังคือหนึ่งโครงการ สร้างด้วยชื่อโครงการ / บ้านเท่านั้น</li><li><strong>เตรียมห้อง แล้วบันทึก Defect</strong><br>เพิ่มห้องในโครงการ เลือกรูปจากเครื่อง 1 รูป ระบุห้องและประเภทงาน คำอธิบายกรอกหรือไม่ก็ได้</li><li><strong>ลองตรวจรับงานตัวอย่าง</strong><br>เปิดเมนูงานรอตรวจ แล้วเลือกตรวจผ่านหรือส่งกลับแก้ไข เมื่อผ่าน รูปจะถูกลบและรายการยังอยู่</li></ol><p class="guide-note">ข้อมูลและรูปอยู่ชั่วคราวในหน้าเว็บนี้ รีเฟรชแล้วกลับเป็นข้อมูลเริ่มต้น ไม่มีระบบล็อกอินหรือการส่งรูปขึ้นเซิร์ฟเวอร์</p><p style="font-size:11px;margin:15px 0 0">เดโมใช้หนึ่งประเภทงานต่อ Defect และภาพประกอบจำลอง ข้อกำหนดจำนวนประเภทงานยังรอยืนยันกับลูกค้า</p>`, '<button class="btn primary" data-action="close">เริ่มทดลองใช้งาน</button>');}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');if(!button||button.disabled)return;
  const {action,id}=button.dataset;
  switch(action) {
    case 'new-project':newProject();break;
    case 'guide':guide();break;
    case 'close':closeModal();break;
    case 'new-defect':defectForm();break;
    case 'detail':detail(id);break;
    case 'edit-defect':defectForm(id);break;
    case 'filter':state.filter=button.dataset.filter;render();break;
    case 'rooms':state.tab='manage';render();break;
    case 'back-rooms':event.preventDefault();state.tab='rooms';state.filter='all';render();break;
    case 'add-room':addRoom();break;
    case 'project-filter':state.tab='defects';state.filter=button.dataset.filter;render();break;
    case 'tab':state.tab=button.dataset.tab;render();break;
    case 'approve':confirmApprove(id);break;
    case 'approve-confirm':{
      const d=getDefect(id);if(d?.status!=='pending')return;
      releaseImage(d.image);d.image=null;d.status='approved';d.reason='';closeModal();render();toast('ตรวจผ่านแล้ว · ลบรูปและเก็บข้อมูลรายการไว้');break;
    }
    case 'reject':rejectForm(id);break;
    case 'delete-defect':showModal('ลบรายการ Defect',`รายการ ${id}`,`<p style="font-size:12px">ลบรายการนี้และรูปที่แนบออกจากเดโม การลบจะมีผลจนกว่าจะรีเฟรชหน้าเว็บ</p>`,`<button class="btn" data-action="detail" data-id="${id}">กลับ</button><button class="btn danger" data-action="delete-confirm" data-id="${id}">ยืนยันลบรายการ</button>`,null,{defectId:id});break;
    case 'delete-confirm':{const d=getDefect(id);if(!d)return;releaseImage(d.image);defects=defects.filter(item=>item.id!==id);closeModal();render();toast('ลบรายการ Defect แล้ว');break;}
    case 'rename-room':{const room=getProject(state.projectId).rooms.find(r=>r.id===id);showModal('แก้ไขชื่อห้อง / ตำแหน่ง','รายการ Defect ที่อ้างอิงอยู่จะใช้ชื่อใหม่นี้',`<label class="field">ชื่อห้อง / ตำแหน่ง<input name="name" required maxlength="80" value="${escapeHTML(room.name)}"></label>`,`${cancelButton}<button class="btn primary" type="submit">บันทึกชื่อ</button>`,'rename-room-form',{roomId:id});break;}
    case 'delete-room':{const p=getProject(state.projectId);if(defects.some(d=>d.projectId===p.id&&d.roomId===id))return;p.rooms=p.rooms.filter(r=>r.id!==id);render();toast('ลบห้อง / ตำแหน่งแล้ว');break;}
  }
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.dataset.search==='projects'){state.projectQuery=input.value;document.querySelector('#project-cards').innerHTML=projectCardsHTML();}
  if(input.dataset.search==='defects'){state.query=input.value;refreshDefects();}
  if(input.name==='name') input.setCustomValidity('');
});
function refreshDefects() {document.querySelector('#defect-list').innerHTML=defectListHTML();document.querySelector('#defect-result-count').textContent=`${filteredDefects().length} รายการ`;}
document.addEventListener('change',event=>{
  const input=event.target;
  if(input.dataset.select==='project-sort'){state.projectSort=input.value;document.querySelector('#project-cards').innerHTML=projectCardsHTML();}
  if(input.dataset.select==='category'){state.category=input.value;refreshDefects();}
  if(input.type==='file'&&input.name==='image') selectImage(input);
});
async function selectImage(input) {
  cleanDraft();input.setCustomValidity('');
  const file=input.files[0];const error=modal.querySelector('#image-error');const preview=modal.querySelector('#upload-preview');
  preview.querySelector('img')?.remove();
  preview.querySelector('strong').textContent='ถ่ายรูป / เลือกรูป';preview.classList.remove('has-image');error.textContent='';
  if(!file)return;
  if(!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)||file.size>10*1024*1024){input.value='';error.textContent='เลือกรูป JPG, PNG, WebP หรือ GIF ที่มีขนาดไม่เกิน 10 MB';return;}
  const url=URL.createObjectURL(file);objectURLs.add(url);draftImage=url;
  const image=new Image();image.alt='ตัวอย่างรูปที่เลือก';
  try {image.src=url;await image.decode();if(draftImage!==url||!modal.open)return;preview.prepend(image);preview.querySelector('strong').textContent='เปลี่ยนรูป';preview.classList.add('has-image');}
  catch {if(draftImage!==url)return;cleanDraft();input.value='';error.textContent='ไม่สามารถเปิดรูปนี้ได้ กรุณาเลือกไฟล์รูปอื่น';}
}
function validName(input,duplicate) {
  const value=input.value.trim();
  if(!value||duplicate){input.setCustomValidity(!value?'กรุณากรอกชื่อที่ไม่ใช่ช่องว่าง':'ชื่อนี้มีอยู่แล้ว กรุณาใช้ชื่ออื่น');input.reportValidity();return null;}
  input.setCustomValidity('');return value;
}
document.addEventListener('submit',event=>{
  const form=event.target;if(!['project-form','room-form','rename-room-form','add-room-form','defect-form','reject-form'].includes(form.id))return;
  event.preventDefault();
  const data=new FormData(form);
  if(form.id==='project-form') {
    const name=validName(form.elements.name,projects.some(p=>p.name.toLowerCase()===form.elements.name.value.trim().toLowerCase()));if(!name)return;
    const p={id:`p${++serial}`,name,tone:projects.length%3,rooms:[]};projects.push(p);closeModal();location.hash=`project/${p.id}`;toast('สร้างโครงการแล้ว · เพิ่มห้องเพื่อเริ่มบันทึก Defect');
  }
  if(form.id==='room-form'||form.id==='rename-room-form'||form.id==='add-room-form') {
    const p=getProject(state.projectId);const current=form.id==='rename-room-form'?modalContext.roomId:null;
    const name=validName(form.elements.name,p.rooms.some(r=>r.id!==current&&r.name.toLowerCase()===form.elements.name.value.trim().toLowerCase()));if(!name)return;
    if(current){p.rooms.find(r=>r.id===current).name=name;closeModal();}else p.rooms.push({id:`r${++serial}`,name});
    render();toast(current?'บันทึกชื่อห้องแล้ว':'เพิ่มห้อง / ตำแหน่งแล้ว');if(form.id==='add-room-form')closeModal();if(form.id==='room-form')main.querySelector('#room-form input')?.focus();
  }
  if(form.id==='defect-form') {
    const description=String(data.get('description')||'').trim();
    if(modalContext.defectId){const d=getDefect(modalContext.defectId);if(!['open','rejected'].includes(d.status))return;d.description=description;const id=d.id;render();detail(id);toast('บันทึกคำอธิบายแล้ว');return;}
    const fileInput=form.elements.image;
    if(!draftImage||!modal.querySelector('#upload-preview img')){modal.querySelector('#defect-error').textContent='กรุณาเลือกรูปที่เปิดดูได้ และรอให้แสดงตัวอย่างก่อนบันทึก';fileInput.focus();return;}
    const p=getProject(modalContext.projectId),roomId=data.get('room'),category=data.get('category');
    if(!p.rooms.some(r=>r.id===roomId)||!categories.includes(category))return;
    const image=draftImage;draftImage=null;
    const d={id:`DF-${String(++serial).padStart(3,'0')}`,projectId:p.id,roomId,category,title:description?description.split('\n')[0].slice(0,80):`${category} · ${p.rooms.find(r=>r.id===roomId).name}`,description,status:'open',image,reason:'',created:new Date().toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Bangkok'})};
    defects.unshift(d);closeModal();state.filter='all';state.query='';state.category='all';render();
    if(event.submitter?.value==='continue')defectForm();
    toast(`บันทึก ${d.id} แล้ว`);
  }
  if(form.id==='reject-form') {
    const d=getDefect(modalContext.defectId);if(d?.status!=='pending')return;
    d.reason=String(data.get('reason')||'').trim();d.status='rejected';closeModal();render();toast('ส่งกลับแก้ไขแล้ว · นับรวมในงานรอแก้ไข');
  }
});
modal.addEventListener('cancel',event=>{event.preventDefault();closeModal();});
modal.addEventListener('click',event=>{if(event.target===modal){const rect=modal.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeModal();}});
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',event=>{
  // A page restored from the browser's back/forward cache still needs its images.
  if(!event.persisted){objectURLs.forEach(url=>URL.revokeObjectURL(url));objectURLs.clear();}
});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
route();
