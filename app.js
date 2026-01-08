// Simple Resolution Tracker - Vanilla JS
const STORAGE_KEY = 'resolutions_v1';

const DEFAULT_DATA = [
  { "id": "res-wk1", "title": "Weekend 1: The Vibe Code Kickoff – Build Your Resolution Tracker", "content": "A working web app that tracks your progress through the 10 weekends.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk1-1", "title": "Build it: Use Replit Agent, Lovable, or Cursor to create a simple tracker app.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-2", "title": "Core Features: List of all 10 weekends, completion checkboxes, notes field, progress bar.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-3", "title": "Ship it: Deploy live.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-4", "title": "Use it: Log Weekend 1 as \"Complete\".", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-5", "title": "Advanced: Add user authentication for multi-user support.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-6", "title": "Advanced: Build as a PWA for mobile access.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-7", "title": "Advanced: Add \"suggest next weekend\" logic.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-8", "title": "Advanced: Add time-tracking field.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk2", "title": "Weekend 2: The Model Mapping Project – Build Your Personal AI Topography", "content": "Model Topography Sheet and AI Rules of Thumb document.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk2-1", "title": "Pick 2–3 models (Claude, ChatGPT, Gemini).", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-2", "title": "Run the same tasks through each model.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-3", "title": "Compare speed, quality, and questioning.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-4", "title": "Synthesize a one-page Rules of Thumb document.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-5", "title": "Advanced: Test specialized tools and compare costs/context windows.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk3", "title": "Weekend 3: The Deep Research Sprint", "content": "A 2-page research brief with a clear recommendation.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk3-1", "title": "Choose a real decision question.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-2", "title": "Use deep research tools (Claude, Gemini, ChatGPT).", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-3", "title": "Iterate and request disconfirming evidence.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-4", "title": "Structure findings into problem, options, recommendation, risks.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk4", "title": "Weekend 4: The Analysis Project", "content": "Cleaned dataset and a one-page Insights Memo.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk4-1", "title": "Collect real data (CSV or spreadsheet).", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-2", "title": "Upload data and define metrics and hypotheses.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-3", "title": "Produce cleaned dataset, insights, and actions.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-4", "title": "Write a one-page Insights Memo.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk5", "title": "Weekend 5: The Visual Reasoning Project", "content": "One infographic or visual explainer.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk5-1", "title": "Choose a concept to visualize.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-2", "title": "Ask AI for best visualization logic and tradeoffs.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-3", "title": "Draft two alternate visual approaches.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-4", "title": "Finalize the visual and QA clarity.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk6", "title": "Weekend 6: The Information Pipeline", "content": "Reusable NotebookLM + Gamma workflow.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk6-1", "title": "Input a corpus into NotebookLM.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-2", "title": "Generate summary, glossary, FAQ, and audio overview.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-3", "title": "Create an 8–12 slide Gamma deck.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-4", "title": "Document prompts and workflow.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk7", "title": "Weekend 7: The First Automation", "content": "Content production or distribution automation.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk7-1", "title": "Define automation components.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk7-2", "title": "Build automation using chosen tool.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk7-3", "title": "Run successfully twice and document.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk8", "title": "Weekend 8: The Second Automation", "content": "Productivity automation with dashboard or tracker.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk8-1", "title": "Select productivity workflow to automate.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk8-2", "title": "Build automation with logging and approvals.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk8-3", "title": "Create dashboard or tracker.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk9", "title": "Weekend 9: The Context Engineering Project", "content": "Personal AI operating system and context document.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk9-1", "title": "Create AI OS structure in Notion or Obsidian.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk9-2", "title": "Set up capture habit and weekly review.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk9-3", "title": "Write and deploy Context Document.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk10", "title": "Weekend 10: The AI-Powered Build", "content": "Deploy an application with AI as a core feature.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk10-1", "title": "Choose platform and build core AI logic.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk10-2", "title": "Implement one option: chatbot, voice agent, or mini-agent.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk10-3", "title": "Deploy and test with real usage.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] }
];

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

let data = [];
let activeId = null;

function uid(prefix='id'){
  return prefix + '-' + Math.random().toString(36).slice(2,9);
}

function load(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    data = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  }catch(e){ data = JSON.parse(JSON.stringify(DEFAULT_DATA)); }
}

function save(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function createResolution(title, content){
  const r = { id: uid('res'), title, content, isComplete:false, isFavorite:false, createdAt: new Date().toISOString(), subtasks: [] };
  data.unshift(r);
  save();
  renderList();
}

function calcProgress(res){
  if(!res.subtasks.length) return res.isComplete ? 100 : 0;
  const done = res.subtasks.filter(s=>s.isComplete).length;
  return Math.round((done/res.subtasks.length)*100);
}

function renderList(filter=''){
  const el = $('#list');
  el.innerHTML = '';
  const list = data.filter(r => r.title.toLowerCase().includes(filter.toLowerCase()));
  list.forEach(r => {
    const tmpl = document.getElementById('resolution-template');
    const node = tmpl.content.cloneNode(true);
    const root = node.querySelector('.resolution');
    root.dataset.id = r.id;
    root.querySelector('.title').textContent = r.title;
    const favBtn = root.querySelector('.fav');
    if(r.isFavorite) favBtn.classList.add('active');
    const bar = root.querySelector('.bar');
    bar.style.width = calcProgress(r) + '%';
    const chk = root.querySelector('.complete');
    chk.checked = r.isComplete;
    if(r.isComplete) root.style.opacity = '0.6';

    favBtn.addEventListener('click', ()=>{
      r.isFavorite = !r.isFavorite; save(); renderList($('#search').value);
    });
    root.querySelector('.up').addEventListener('click', ()=> moveUp(r.id));
    root.querySelector('.down').addEventListener('click', ()=> moveDown(r.id));
    root.querySelector('.open').addEventListener('click', ()=> openModal(r.id));
    chk.addEventListener('change', ()=>{ r.isComplete = chk.checked; save(); renderList($('#search').value); });
    el.appendChild(node);
  });
}

function moveUp(id){
  const idx = data.findIndex(r=>r.id===id); if(idx>0){ [data[idx-1], data[idx]] = [data[idx], data[idx-1]]; save(); renderList($('#search').value); }
}
function moveDown(id){
  const idx = data.findIndex(r=>r.id===id); if(idx<data.length-1){ [data[idx+1], data[idx]] = [data[idx], data[idx+1]]; save(); renderList($('#search').value); }
}

function openModal(id){
  const r = data.find(x=>x.id===id); if(!r) return;
  activeId = id;
  $('#modalTitle').textContent = r.title;
  $('#modalContent').value = r.content || '';
  $('#subList').innerHTML = '';
  r.subtasks.forEach(s=>{
    const li = document.createElement('li');
    const chk = document.createElement('input'); chk.type='checkbox'; chk.checked = s.isComplete;
    const span = document.createElement('span'); span.textContent = s.title;
    const del = document.createElement('button'); del.textContent='Del';
    del.addEventListener('click', ()=>{ r.subtasks = r.subtasks.filter(x=>x.id!==s.id); save(); openModal(id); renderList($('#search').value); });
    chk.addEventListener('change', ()=>{ s.isComplete = chk.checked; save(); renderList($('#search').value); });
    li.appendChild(chk); li.appendChild(span); li.appendChild(del);
    $('#subList').appendChild(li);
  });
  $('#modal').classList.remove('hidden');
}

function closeModal(){
  const r = data.find(x=>x.id===activeId); if(r){ r.content = $('#modalContent').value; save(); }
  activeId = null;
  $('#modal').classList.add('hidden');
  renderList($('#search').value);
}

function addSub(title){
  const r = data.find(x=>x.id===activeId); if(!r) return;
  r.subtasks.push({ id: uid('sub'), title, content:'', isComplete:false, createdAt:new Date().toISOString() });
  save(); openModal(activeId);
}

function deleteResolution(id){
  data = data.filter(r=>r.id!==id); save(); closeModal(); renderList($('#search').value);
}

function exportJson(){
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'resolutions.json'; a.click(); URL.revokeObjectURL(url);
}

function importJson(file){
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const imported = JSON.parse(reader.result);
      if(!Array.isArray(imported)) throw new Error('Invalid format');
      data = imported; save(); renderList($('#search').value);
    }catch(e){ alert('Import failed: '+e.message); }
  };
  reader.readAsText(file);
}

// UI hooks
$('#addBtn').addEventListener('click', ()=>{ const t=$('#newTitle').value.trim(); if(!t) return alert('Title required'); createResolution(t,$('#newContent').value); $('#newTitle').value=''; $('#newContent').value=''; });
$('#search').addEventListener('input', (e)=> renderList(e.target.value));
$('#closeModal').addEventListener('click', closeModal);
$('#addSub').addEventListener('click', ()=>{ const t=$('#subTitle').value.trim(); if(!t) return; addSub(t); $('#subTitle').value=''; });
$('#deleteResolution').addEventListener('click', ()=>{ if(confirm('Delete this resolution?')) deleteResolution(activeId); });
$('#exportBtn').addEventListener('click', exportJson);
$('#importFile').addEventListener('change', (e)=>{ if(e.target.files && e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; });

// init
load(); renderList();
