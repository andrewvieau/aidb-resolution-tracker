// Simple Resolution Tracker - Vanilla JS
const STORAGE_KEY = 'resolutions_v1';

const DEFAULT_DATA = [
  { "id": "res-wk1", "title": "Weekend 1: Resolution Tracker", "content": "Mission: Create a personal resolution tracker using AI. Design a system that helps you set, monitor, and achieve your goals throughout the year. Use natural language processing to log updates and get intelligent feedback on your progress.\n\nDelierable: A working web app that tracks your progress through the 10 weekends.\n\nResources: ChatGPT or Claude for natural language interaction, Notion AI for structured tracking, Zapier for automation workflows.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk1-1", "title": "Start with 3-5 specific, measurable resolutions", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-2", "title": "Use AI to categorize and prioritize goals", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-3", "title": "Set up automated check-in prompts", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-4", "title": "Include sentiment analysis on your progress updates", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-5", "title": "Ship it: Deploy live.", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk1-6", "title": "Use it: Log Weekend 1 as \"Complete\".", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk2", "title": "Weekend 2: Model Mapping", "content": "Mission: Develop a comprehensive map of AI models and their optimal use cases. Test different models with the same prompts, document their strengths and weaknesses, and create a personal reference guide for when to use each tool.\n\nDeliverable: Model Topography Sheet and AI Rules of Thumb document.\n\nResources: OpenAI GPT-4, Claude, Gemini, Llama, Comparison frameworks and benchmarks, Prompt libraries for testing.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk2-1", "title": "Test at least 5 different AI models", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-2", "title": "Use consistent prompts across all models", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-3", "title": "Document response time, accuracy, and style", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk2-4", "title": "Create a decision tree for model selection", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk3", "title": "Weekend 3: Deep Research", "content": "Mission: Pick a topic you're curious about and conduct thorough research using AI tools. Learn to verify sources, cross-reference information, and synthesize findings into a comprehensive report or presentation.\n\nDeliverable: A 2-page research brief with a clear recommendation.\n\nResources: Perplexity AI for research, Consensus for academic papers, Elicit for literature reviews.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk3-1", "title": "Choose a topic with multiple perspectives", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-2", "title": "Use AI to find primary sources", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-3", "title": "Cross-reference AI outputs with authoritative sources", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk3-4", "title": "Create a structured research methodology", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk4", "title": "Weekend 4: Data Analyst", "content": "Mission: Find or create a dataset relevant to your interests and use AI tools to analyze it. Generate visualizations, identify patterns, and create a data story that communicates your findings effectively.\n\nDeliverable: Cleaned dataset and a one-page Insights Memo.\n\nResources: ChatGPT Code Interpreter, Julius AI for data analysis, Tableau or Observable for visualization.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk4-1", "title": "Start with a question you want to answer", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-2", "title": "Clean your data before analysis", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-3", "title": "Use multiple visualization types", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk4-4", "title": "Document your analytical process", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk5", "title": "Weekend 5: Visual Reasoning", "content": "Mission: Work with AI vision capabilities to analyze images, extract information, and create visual content. Build a project that combines text and image understanding.\n\nDeliverable: One infographic or visual explainer.\n\nResources: GPT-4 Vision, Claude Vision, DALL-E, Midjourney, Stable Diffusion, Google Lens for comparison.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk5-1", "title": "Test image analysis with different types of visuals", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-2", "title": "Combine vision AI with text generation", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-3", "title": "Explore image generation and editing", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk5-4", "title": "Document accuracy and limitations", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk6", "title": "Weekend 6: Information Pipelines", "content": "Mission: Design and implement an information pipeline that automatically collects data from multiple sources, processes it with AI, and delivers insights in a useful format. Think of it as your personal AI news/research assistant.\n\nDeliverable: Reusable NotebookLM + Gamma workflow.\n\nResources: Make.com or Zapier for automation, RSS feeds and web scrapers, AI summarization APIs.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk6-1", "title": "Identify your information sources", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-2", "title": "Define filtering and prioritization rules", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-3", "title": "Set up summarization workflows", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk6-4", "title": "Create a delivery schedule that works for you", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk7", "title": "Weekend 7: Automation - Distribution", "content": "Mission: Create an automated system that helps you create, adapt, and distribute content across multiple platforms. Learn to repurpose content efficiently while maintaining quality and authenticity.\n\nDeliverable: Content production or distribution automation.\n\nResources: Buffer, Hootsuite for scheduling, Repurpose.io for content adaptation, Canva AI for visual content.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk7-1", "title": "Map your content distribution channels", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk7-2", "title": "Create templates for different platforms", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk7-3", "title": "Maintain your authentic voice", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk7-4", "title": "Set up scheduling and cross-posting", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk8", "title": "Weekend 8: Automation - Productivity", "content": "Mission: Identify repetitive tasks in your work or personal life and create AI-powered automations to handle them. Focus on workflows that save significant time and reduce cognitive load.\n\nDeliverable: Productivity automation with dashboard or tracker.\n\nResources: Notion AI, Coda AI, Mac Shortcuts, Windows Power Automate, Custom GPTs and Claude Projects.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk8-1", "title": "Audit your tasks for automation potential", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk8-2", "title": "Start with high-frequency, low-complexity tasks", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk8-3", "title": "Build error handling into your automations", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk8-4", "title": "Measure time saved", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk9", "title": "Weekend 9: Context Engineering", "content": "Mission: Deep dive into advanced prompting techniques. Learn to structure context, create system prompts, use few-shot examples, and design prompts that consistently produce excellent results.\n\nDeliverable: Personal AI operating system and context document.\n\nResources: OpenAI Prompt Engineering Guide, Anthropic's Claude documentation, DAIR.AI Prompt Engineering Guide.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk9-1", "title": "Study prompt engineering frameworks", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk9-2", "title": "Create a personal prompt library", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk9-3", "title": "Test systematic variations", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk9-4", "title": "Document what works and why", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk10", "title": "Weekend 10: Build an AI App", "content": "Mission: Apply everything you've learned to build a functional AI-powered application. This could be a tool for yourself, your community, or the world. Focus on solving a real problem.\n\nDeliverable: Deploy an application with AI as a core feature.\n\nResources: Lovable for web apps, Streamlit for data apps, FlutterFlow for mobile.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk10-1", "title": "Start with a specific problem to solve", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk10-2", "title": "Keep the MVP scope small", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk10-3", "title": "Use no-code/low-code tools if needed", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk10-4", "title": "Get feedback from real users", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] },
  { "id": "res-wk11", "title": "Weekend 11: Agent Evaluation Gauntlet (BONUS)", "content": "Mission: Design a comprehensive evaluation framework for AI agents. Test autonomous AI systems on real-world tasks, measure their capabilities, and document your findings for the community.\n\nDeliverable: Agent evaluation methodology and findings report.\n\nResources: AutoGPT, CrewAI, LangGraph, Agent evaluation frameworks, Community benchmarks.", "isComplete": false, "isFavorite": false, "createdAt": "2026-01-08T20:00:00.000Z", "subtasks": [{ "id": "sub-wk11-1", "title": "Define clear evaluation criteria", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk11-2", "title": "Create reproducible test scenarios", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk11-3", "title": "Compare multiple agent frameworks", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }, { "id": "sub-wk11-4", "title": "Share your methodology and results", "content": "", "isComplete": false, "createdAt": "2026-01-08T20:00:00.000Z" }] }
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
