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
const projectPhotos = [
  {src:'../assets/house-01.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสีเทาพร้อมระเบียงและสนามหญ้า'},
  {src:'../assets/house-02.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสองชั้นสีขาวท่ามกลางต้นไม้'},
  {src:'../assets/house-03.jpg',alt:'ภาพถ่ายบ้านตัวอย่างสไตล์โมเดิร์นสีน้ำตาลและดำ'}
];
const roomNames = ['ห้องนั่งเล่น','ห้องนอนใหญ่','ห้องน้ำ','ห้องครัว','ภายนอกบ้าน'];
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
  {id:'p1',name:'บ้านเดี่ยว · แปลง A-01',tone:0,rooms:roomNames.map((name,i)=>({id:`a${i}`,name}))},
  {id:'p2',name:'บ้านเดี่ยว · แปลง A-02',tone:1,rooms:roomNames.slice(0,4).map((name,i)=>({id:`b${i}`,name}))},
  {id:'p3',name:'บ้านพักอาศัย · สุขุมวิท 71',tone:2,rooms:roomNames.map((name,i)=>({id:`c${i}`,name}))}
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
// Sample account: access differs by project. This is a prototype, not authentication.
const assignments = Object.freeze({p1:['งานสี','งานไม้','งานกระเบื้อง'],p2:['งานสี','งานกระเบื้อง']});
projects = projects.filter(p => Object.hasOwn(assignments, p.id));
defects = defects.filter(d => assignments[d.projectId]?.includes(d.category));
const getProject = id => projects.find(project=>project.id===id);
const getDefect = id => defects.find(defect=>defect.id===id);
const roomName = defect => getProject(defect.projectId)?.rooms.find(room=>room.id===defect.roomId)?.name || 'ไม่ระบุตำแหน่ง';
const badge = status => `<span class="badge ${status}"><span aria-hidden="true">●</span>${statusLabels[status]}</span>`;
function counts(list) {return {all:list.length,open:list.filter(d=>d.status==='open'||d.status==='rejected').length,pending:list.filter(d=>d.status==='pending').length,approved:list.filter(d=>d.status==='approved').length,rejected:list.filter(d=>d.status==='rejected').length};}

const main = document.querySelector('#main');
const modal = document.querySelector('#modal');
let state = {page:'projects', projectId:null, filter:'all', category:'all', query:'', projectQuery:''};
let toastTimer;

function statsHTML(list, projectMode = false) {
  const c = counts(list);
  const cards = [[projectMode?'งานทั้งหมด':'โครงการที่รับผิดชอบ',projectMode?c.all:projects.length,projectMode?'รายการ':'โครงการ','home',''],['รอแก้ไข',c.open,'รายการ','wrench','amber'],['รอตรวจ',c.pending,'รายการ','clipboard','blue'],['ผ่านแล้ว',c.approved,'รายการ','checkCircle','green']];
  return `<section class="stats" aria-label="สรุปสถานะงานที่รับผิดชอบ">${cards.map(([label,value,unit,glyph,color])=>`<div class="stat"><div class="stat-top">${label}<span class="stat-icon ${color}">${icon(glyph)}</span></div><div class="stat-value">${value}<small>${unit}</small></div></div>`).join('')}</section>`;
}
function searchHTML(value, placeholder, kind) {
  return `<label class="search">${icon('search')}<input type="search" data-search="${kind}" value="${escapeHTML(value)}" placeholder="${placeholder}" aria-label="${placeholder}"></label>`;
}
function emptyHTML(title, description, glyph='clipboard') {
  return `<div class="empty">${icon(glyph)}<h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p></div>`;
}
function projectCardsHTML() {
  const list = projects.filter(p=>p.name.toLocaleLowerCase().includes(state.projectQuery.toLocaleLowerCase()));
  return list.map(p=>{
    const c=counts(defects.filter(d=>d.projectId===p.id));
    const percent=c.all?Math.round(c.approved/c.all*100):0;
    const photo=projectPhotos[p.tone % projectPhotos.length];
    return `<a class="project-card" href="#project/${p.id}" aria-label="เปิดโครงการ ${escapeHTML(p.name)}"><div class="project-art"><img src="${photo.src}" alt="${photo.alt}" width="1200" height="800" loading="lazy" decoding="async"><span class="project-art-label">${c.open?'มีงานรอแก้ไข':'ติดตามสถานะงาน'}</span></div><div class="project-body"><span class="project-id">PROJECT ${String(projects.indexOf(p)+1).padStart(2,'0')}</span><h3>${escapeHTML(p.name)}</h3><div class="project-meta">${icon('clipboard')} งานที่รับผิดชอบ ${c.all} รายการ</div><div class="assignment-tags" aria-label="ประเภทงานที่รับผิดชอบ">${assignments[p.id].map(category=>`<span>${escapeHTML(category)}</span>`).join('')}</div><div class="project-progress"><div class="progress-label"><span>ความคืบหน้าการตรวจรับ</span><strong>${percent}%</strong></div><div class="progress-bar" role="progressbar" aria-label="งานที่รับผิดชอบผ่านแล้ว" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${percent}%"></i></div></div></div><div class="project-footer"><span><span class="status-dot"></span>รอแก้ไข <b>${c.open}</b> รายการ</span><span>ดูโครงการ ${icon('arrow')}</span></div></a>`;
  }).join('') || emptyHTML('ไม่พบโครงการ','ลองค้นหาด้วยชื่อโครงการอื่น','home');
}
function renderProjects() {
  main.innerHTML=`<div class="page-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h1>โครงการที่รับผิดชอบ</h1><p>ดูงานที่ได้รับมอบหมาย แก้ไขให้เรียบร้อย แล้วส่งตรวจ</p></div></div>${statsHTML(defects)}<div class="section-heading"><h2>โครงการของคุณ <span>${projects.length}</span></h2><small>แสดงเฉพาะโครงการและประเภทงานที่รับผิดชอบ</small></div><div class="toolbar">${searchHTML(state.projectQuery,'ค้นหาชื่อโครงการ / บ้าน','projects')}<span class="result-count">ทั้งหมด ${projects.length} โครงการ</span></div><div class="project-layout"><section class="project-grid technician-projects" id="project-cards" aria-label="โครงการที่รับผิดชอบ">${projectCardsHTML()}</section><aside class="project-aside"><div class="insight"><span class="eyebrow">READY FOR HANDOVER</span><h3>แก้ไขทุกจุด<br>ให้บ้านพร้อมส่งมอบ</h3><p>เปิดรูปและอ่านรายละเอียดงาน<br>เมื่อแก้ไขเรียบร้อยแล้ว กดส่งตรวจให้หัวหน้างาน</p><div class="insight-house">${houseArt(0)}</div><a class="btn" href="#work">ดูงานรอแก้ไข ${icon('arrow')}</a></div><div class="workflow"><h3>จากงานที่รับ สู่การส่งตรวจ</h3>${[['เปิดงานที่รับผิดชอบ','ดูรูป ห้อง และคำอธิบาย'],['แก้ไขตามรายละเอียด','ตรวจสอบงานก่อนส่งตรวจ'],['กดส่งตรวจทีละรายการ','รอหัวหน้างานตรวจรับ']].map(([title,sub],i)=>`<div class="workflow-step"><span class="step-number">${i+1}</span><div>${title}<small>${sub}</small></div></div>`).join('')}</div></aside></div>`;
}
function scopedDefects() {
  return state.page==='work'?defects.filter(d=>d.status==='open'||d.status==='rejected'):defects.filter(d=>d.projectId===state.projectId);
}
function allowedCategories() {
  return state.page==='work'?[...new Set(Object.values(assignments).flat())]:(assignments[state.projectId]||[]);
}
function filteredDefects() {
  return scopedDefects().filter(d=>(state.filter==='all'||(state.filter==='open'?(d.status==='open'||d.status==='rejected'):d.status===state.filter))&&(state.category==='all'||d.category===state.category)&&[d.id,d.title,d.description,roomName(d),getProject(d.projectId)?.name].join(' ').toLocaleLowerCase().includes(state.query.toLocaleLowerCase()));
}
function removedPhotoHTML() {
  return `<div class="photo-removed">${icon('checkCircle')}<strong>ตรวจรับเรียบร้อยแล้ว</strong><span>ลบรูปหลังตรวจผ่านตามข้อกำหนด</span></div>`;
}
function defectCardHTML(d) {
  return `<button class="defect-card" data-action="detail" data-id="${d.id}" aria-label="เปิด ${d.id} ${escapeHTML(d.title)} ${statusLabels[d.status]}"><div class="defect-photo">${d.image?`<img src="${escapeHTML(d.image)}" alt="จุดตรวจ ${escapeHTML(d.title)}" loading="lazy">`:removedPhotoHTML()}${badge(d.status)}</div><div class="defect-body"><span class="project-id">${d.id}${state.page==='work'?` · ${escapeHTML(getProject(d.projectId).name)}`:''}</span><h3>${escapeHTML(d.title)}</h3><p>${escapeHTML(d.description||'ไม่มีคำอธิบายเพิ่มเติม')}</p><div class="defect-meta">${icon('pin')} ${escapeHTML(roomName(d))}<span class="category">${escapeHTML(d.category)}</span></div></div></button>`;
}
function defectListHTML() {
  return filteredDefects().map(defectCardHTML).join('') || emptyHTML(state.page==='work'?'ไม่มีงานรอแก้ไขในรายการนี้':'ไม่พบงานในรายการนี้',state.query||state.category!=='all'||state.filter!=='all'?'ลองเปลี่ยนคำค้นหาหรือตัวกรอง':'งานที่คุณรับผิดชอบจะแสดงที่นี่');
}
function toolbarHTML() {
  return `<div class="toolbar">${searchHTML(state.query,'ค้นหารหัส จุดตรวจ หรือห้อง','defects')}<select data-select="category" aria-label="กรองประเภทงาน"><option value="all">ประเภทงานทั้งหมด</option>${allowedCategories().map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('')}</select><span class="result-count" id="defect-result-count">${filteredDefects().length} รายการ</span></div>`;
}
function filtersHTML(c, workOnly=false) {
  const filters=workOnly?[['all','รอแก้ไขทั้งหมด',c.open],['rejected','ส่งกลับแก้ไข',c.rejected]]:[['all','ทั้งหมด',c.all],['open','รอแก้ไข',c.open],['pending','รอตรวจ',c.pending],['rejected','ส่งกลับแก้ไข',c.rejected],['approved','ผ่านแล้ว',c.approved]];
  return `<div class="filters" role="group" aria-label="กรองสถานะ">${filters.map(([value,label,total])=>`<button class="filter ${state.filter===value?'active':''}" data-action="filter" data-filter="${value}" aria-pressed="${state.filter===value}">${label}<span>${total}</span></button>`).join('')}</div>`;
}
function renderProject() {
  const p=getProject(state.projectId), list=scopedDefects();
  main.innerHTML=`<a class="back-link" href="#projects">${icon('back')}กลับไปโครงการที่รับผิดชอบ</a><div class="page-heading"><div><span class="eyebrow">PROJECT OVERVIEW</span><h1>${escapeHTML(p.name)}</h1><p>เปิดงานเพื่อดูรายละเอียดและส่งตรวจหลังแก้ไข</p></div></div><div class="assignment-note">ประเภทงานที่คุณรับผิดชอบ: ${assignments[p.id].map(escapeHTML).join(' · ')}</div>${statsHTML(list,true)}${filtersHTML(counts(list))}${toolbarHTML()}<section class="defect-grid" id="defect-list" aria-label="รายการงานที่รับผิดชอบ">${defectListHTML()}</section>`;
  main.querySelector('[data-select="category"]').value=state.category;
}
function renderWork() {
  const list=scopedDefects();
  main.innerHTML=`<div class="page-heading"><div><span class="eyebrow">YOUR TASKS</span><h1>งานรอแก้ไข</h1><p>รวมงานรอแก้ไขและงานส่งกลับจากทุกโครงการที่คุณรับผิดชอบ</p></div><span class="badge">${list.length} รายการรอแก้ไข</span></div>${filtersHTML(counts(list),true)}${toolbarHTML()}<section class="defect-grid" id="defect-list" aria-label="รายการงานรอแก้ไข">${defectListHTML()}</section>`;
  main.querySelector('[data-select="category"]').value=state.category;
}
function render() {
  const unavailable=state.page==='project'&&!getProject(state.projectId);
  const nav=state.page==='work'?'work':'projects';
  document.querySelectorAll('[data-nav]').forEach(el=>{el.classList.toggle('active',el.dataset.nav===nav);if(el.dataset.nav===nav)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  document.querySelector('#work-count').textContent=counts(defects).open;
  const title=unavailable?'ไม่พบโครงการที่รับผิดชอบ':state.page==='project'?getProject(state.projectId).name:state.page==='work'?'งานรอแก้ไข':'โครงการที่รับผิดชอบ';
  document.querySelector('#breadcrumb').innerHTML=state.page==='project'?`<a href="#projects">โครงการที่รับผิดชอบ</a><span>/</span><strong>${escapeHTML(title)}</strong>`:`พื้นที่ทำงาน <span>/</span><strong>${title}</strong>`;
  document.title=`${title} · ช่าง · บ้านพร้อม`;
  if(unavailable){main.innerHTML=`${emptyHTML(title,'โครงการนี้ไม่มีอยู่ หรือไม่ได้อยู่ในรายการที่คุณได้รับมอบหมาย','home')}<p style="margin-top:20px"><a class="btn" href="#projects">กลับไปโครงการที่รับผิดชอบ</a></p>`;return;}
  if(state.page==='projects')renderProjects();else if(state.page==='work')renderWork();else renderProject();
}
function route() {
  closeModal();
  const match=location.hash.match(/^#project\/(p\d+)$/);
  state={...state,page:match?'project':location.hash==='#work'?'work':'projects',projectId:match?match[1]:null,filter:'all',category:'all',query:''};
  render();window.scrollTo(0,0);
}
function toast(message) {
  clearTimeout(toastTimer);const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);
}
function closeModal() {if(modal.open)modal.close();}
function showModal(title,subtitle,body,actions) {
  modal.innerHTML=`<div class="modal-head"><div><h2 id="modal-title">${escapeHTML(title)}</h2><p>${escapeHTML(subtitle)}</p></div><button class="icon-btn" data-action="close" aria-label="ปิดหน้าต่าง">${icon('close')}</button></div><div class="modal-body">${body}</div><div class="modal-actions">${actions}</div>`;
  if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button')?.focus();
}
function canSubmit(d) {return Boolean(d&&assignments[d.projectId]?.includes(d.category)&&(d.status==='open'||d.status==='rejected'));}
function detail(id) {
  const d=getDefect(id);if(!d){toast('ไม่พบงานที่รับผิดชอบ');return;}
  const note=d.status==='pending'?'ส่งตรวจแล้ว · รอหัวหน้างานตรวจรับ ไม่ต้องส่งซ้ำ':d.status==='approved'?'งานนี้ตรวจรับเรียบร้อยแล้ว หากพบปัญหาใหม่ ให้แจ้งหัวหน้างาน': 'เมื่อแก้ไขเรียบร้อยแล้ว กดส่งตรวจให้หัวหน้างาน โดยไม่ต้องแนบรูปหลังแก้ไข';
  showModal(d.id,getProject(d.projectId).name,`<div class="detail-image">${d.image?`<img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}">`:removedPhotoHTML()}</div>${badge(d.status)}<h3 style="margin:14px 0 5px">${escapeHTML(d.title)}</h3><dl class="detail-info"><div><dt>ห้อง / ตำแหน่ง</dt><dd>${escapeHTML(roomName(d))}</dd></div><div><dt>ประเภทงาน</dt><dd>${escapeHTML(d.category)}</dd></div><div><dt>บันทึกโดย</dt><dd>สมชาย ใจดี · หัวหน้างาน</dd></div><div><dt>วันที่บันทึก</dt><dd>${escapeHTML(d.created)}</dd></div></dl><div class="detail-label">คำอธิบาย</div><p class="detail-description">${escapeHTML(d.description||'ไม่มีคำอธิบายเพิ่มเติม')}</p>${d.status==='rejected'?`<div class="reason"><strong>เหตุผลที่ส่งกลับแก้ไข</strong><br>${escapeHTML(d.reason||'ไม่ได้ระบุเหตุผล')}</div>`:''}<p class="detail-lock">${note}</p>`,`<div class="detail-actions"><div><button class="btn" data-action="close">ปิด</button>${canSubmit(d)?`<button class="btn primary" data-action="submit-work" data-id="${d.id}">${icon('check')}ส่งตรวจ</button>`:''}</div></div>`);
}
function confirmSubmit(id) {
  const d=getDefect(id);if(!canSubmit(d))return;
  showModal('ยืนยันส่งตรวจ',`รายการ ${d.id}`,`<p style="font-size:12px">แก้ไขงาน <strong>${escapeHTML(d.title)}</strong> เรียบร้อยแล้วใช่ไหม?</p><p class="guide-note">รายการจะเปลี่ยนเป็น “รอตรวจ” เพื่อให้หัวหน้างานตรวจรับ กรุณาตรวจสอบงานให้เรียบร้อยก่อนยืนยัน</p>`,`<button class="btn" data-action="detail" data-id="${d.id}">กลับ</button><button class="btn primary" data-action="submit-confirm" data-id="${d.id}">${icon('check')}ยืนยันส่งตรวจ</button>`);
}
function submitWork(id) {
  const d=getDefect(id);if(!canSubmit(d))return;
  d.status='pending';d.reason='';closeModal();render();main.focus();toast('ส่งตรวจแล้ว · รอหัวหน้างานตรวจรับ');
}
function guide() {
  showModal('ยินดีต้อนรับสู่บ้านพร้อม','เดโมสำหรับช่าง',`<ol class="guide-list"><li><strong>เลือกโครงการที่รับผิดชอบ</strong><br>แต่ละโครงการแสดงเฉพาะประเภทงานที่คุณได้รับมอบหมาย</li><li><strong>เปิดงานเพื่ออ่านรายละเอียด</strong><br>ดูรูป ห้อง คำอธิบาย และเหตุผลที่ส่งกลับ ถ้ามี</li><li><strong>แก้ไขแล้วกดส่งตรวจ</strong><br>เปิดทีละรายการและยืนยันส่งตรวจ จากนั้นรอหัวหน้างานตรวจรับ ไม่ต้องแนบรูปหลังแก้ไข</li></ol><p class="guide-note">ข้อมูลตัวอย่างอยู่ชั่วคราวในหน้านี้ รีเฟรชแล้วกลับเป็นข้อมูลเริ่มต้น การส่งตรวจในเดโมนี้จะไม่เปลี่ยนข้อมูลในหน้าหัวหน้างาน</p><p style="font-size:11px;margin-top:15px">นี่คือบัญชีตัวอย่างที่กำหนดโครงการและประเภทงานไว้ล่วงหน้า ยังไม่มีระบบล็อกอินหรือ IAM จริง และใช้หนึ่งประเภทงานต่อ Defect เป็นสมมติฐานที่รอยืนยัน</p>`,'<button class="btn primary" data-action="close">เริ่มทดลองใช้งาน</button>');
}
function refreshDefects() {
  document.querySelector('#defect-list').innerHTML=defectListHTML();document.querySelector('#defect-result-count').textContent=`${filteredDefects().length} รายการ`;
}
// There are deliberately no create/edit/delete/review handlers in this view.
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');if(!button||button.disabled)return;
  const {action,id}=button.dataset;
  switch(action){
    case 'detail':detail(id);break;
    case 'submit-work':confirmSubmit(id);break;
    case 'submit-confirm':submitWork(id);break;
    case 'filter':if(['all','open','pending','rejected','approved'].includes(button.dataset.filter)){state.filter=button.dataset.filter;render();}break;
    case 'guide':guide();break;
    case 'close':closeModal();break;
  }
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.dataset.search==='projects'){state.projectQuery=input.value;document.querySelector('#project-cards').innerHTML=projectCardsHTML();}
  if(input.dataset.search==='defects'){state.query=input.value;refreshDefects();}
});
document.addEventListener('change',event=>{
  if(event.target.dataset.select==='category'){
    const value=event.target.value;
    if(value==='all'||allowedCategories().includes(value)){state.category=value;refreshDefects();}
  }
});
modal.addEventListener('cancel',event=>{event.preventDefault();closeModal();});
modal.addEventListener('click',event=>{if(event.target===modal){const rect=modal.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeModal();}});
window.addEventListener('hashchange',route);
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
route();
