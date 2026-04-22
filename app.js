
const HISTORY_KEY = 'yituliu-v5-history';
const defaultData = {
  template: 'strategy',
  brand: {
    logoText: 'Biostime 合生元',
    logoImage: '',
    slogan: '宝宝强大 自在当妈',
    primary: '#2146D0',
    secondary: '#EEF3FF',
    accent: '#FF9A2A'
  },
  project: {
    title: '合生元派星春日大通关',
    subtitle: '明星+达人微综艺直播项目一图流',
    platform: '抖音直播',
    summary: '以风筝节场景为传播载体，通过明星引爆、达人联动与现场统筹，实现品牌曝光、内容互动与直播体验的多维提升。'
  },
  flowSteps: ['场景造势','内容联动','现场执行','传播转化','结果沉淀'],
  leftColumn: {
    title: '项目背景',
    content: '依托潍坊国际风筝节场景资源，结合明星与达人联动直播，强化品牌春日内容表达，提升直播间热度与用户互动体验。',
    metrics: [
      { label: '在线峰值', value: '达成预期', sub: '较日常直播提升 220%+' },
      { label: '互动表现', value: '活跃稳定', sub: '' },
      { label: '核心目标', value: '持续沉淀', sub: '' }
    ]
  },
  rightMetrics: [
    { label: '直播表现', value: '峰值明显提升', sub: '整体流量与互动峰值大幅增长' },
    { label: '现场协同', value: '高强度稳定交付', sub: '多方协同保障直播顺利进行' },
    { label: '项目价值', value: '模板可复制', sub: '本次打法可沉淀为标准化模板' }
  ],
  cards: [
    { title: '内容玩法设计', desc: '围绕户外微综艺场景设置直播互动环节，以春日氛围、风筝元素与明星出场节点形成内容记忆点。' },
    { title: '现场执行亮点', desc: '通过多轮彩排、点位优化与灵活交通调度，保障明星、达人与设备准时进场，推动直播顺利落地。' },
    { title: '场景与品牌呈现', desc: '户外大场景与内景直播间同步承接，兼顾品牌视觉统一与现场出片效果。' }
  ],
  imageCards: [
    { title: '风筝春日氛围开场', desc: '营造春日出游氛围，引出明星与达人登场。', src: '', scale: 1, x: 50, y: 50 },
    { title: '明星互动引爆直播', desc: '明星惊喜现身，带动直播间气氛与互动热度。', src: '', scale: 1, x: 50, y: 50 },
    { title: '产品种草与福利转化', desc: '结合产品卖点讲解与福利放送，促进转化与购买。', src: '', scale: 1, x: 50, y: 50 }
  ],
  keyData: [
    { label: '曝光量', value: '1200w+' },
    { label: '互动量', value: '80w+' },
    { label: '涨粉量', value: '15w+' },
    { label: 'GMV', value: '300w+' }
  ],
  gallery: [],
  styles: {
    titleSize: 30,
    bodySize: 13,
    titleColor: '#0f172a',
    bodyColor: '#475569',
    tagColor: '#ffffff',
    backgroundMode: 'gradient',
    bgColor1: '#EEF3FF',
    bgColor2: '#ffffff',
    bgOpacity: 0.12,
    bgBlur: 0,
    bgFit: 'cover',
    bgPosition: 'center center',
    cardBg: '#ffffff',
    cardOpacity: 0.88,
    cardRadius: 22,
    cardShadow: 12,
    autoCanvas: true,
    fixedCanvas: false
  },
  backgroundImage: ''
};

const templateDescriptions = {
  strategy: ['横向策略型', '适合复盘、链路汇报、逻辑拆解'],
  stacked: ['内容堆叠型', '适合品牌活动、线下执行、视觉展示'],
  ip: ['IP运营型', '适合账号矩阵、内容运营、结果总结']
};

let state = structuredClone(defaultData);
let historyList = [];

const $ = (id) => document.getElementById(id);

function toDataURL(file){
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onload = ()=>resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function safeHistoryLoad(){
  try{
    const raw = localStorage.getItem(HISTORY_KEY);
    if(raw) historyList = JSON.parse(raw) || [];
  }catch{}
}
function saveHistory(){
  localStorage.setItem(HISTORY_KEY, JSON.stringify(historyList.slice(0,30)));
}
function snapshotCurrent(){
  historyList.unshift({
    id: `snap_${Date.now()}`,
    name: state.project.title,
    time: new Date().toISOString(),
    payload: structuredClone(state)
  });
  historyList = historyList.slice(0,30);
  saveHistory();
  renderHistory();
}
function exportJson(){
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${state.project.title || 'template'}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
async function exportPng(){
  const canvasEl = $('previewCanvas');
  const clone = canvasEl.cloneNode(true);
  clone.style.width = '1600px';
  clone.classList.add('fixed');
  clone.classList.remove('auto');
  clone.style.position = 'fixed';
  clone.style.left = '-99999px';
  clone.style.top = '0';
  document.body.appendChild(clone);
  const canvas = await html2canvas(clone, {backgroundColor: null, scale: 2, useCORS: true});
  document.body.removeChild(clone);
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `${state.project.title || 'onepage'}.png`;
  a.click();
}
function setupTabs(){
  document.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.tab-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    });
  });
}
function bindBasics(){
  $('brandLogoText').value = state.brand.logoText;
  $('projectTitle').value = state.project.title;
  $('projectSubtitle').value = state.project.subtitle;
  $('projectPlatform').value = state.project.platform;
  $('brandSlogan').value = state.brand.slogan;
  $('projectSummary').value = state.project.summary;
  $('flowSteps').value = state.flowSteps.join(' / ');
  $('leftTitle').value = state.leftColumn.title;
  $('leftContent').value = state.leftColumn.content;

  $('brandLogoText').oninput = e => { state.brand.logoText = e.target.value; render(); };
  $('projectTitle').oninput = e => { state.project.title = e.target.value; render(); };
  $('projectSubtitle').oninput = e => { state.project.subtitle = e.target.value; render(); };
  $('projectPlatform').oninput = e => { state.project.platform = e.target.value; render(); };
  $('brandSlogan').oninput = e => { state.brand.slogan = e.target.value; render(); };
  $('projectSummary').oninput = e => { state.project.summary = e.target.value; render(); };
  $('flowSteps').oninput = e => { state.flowSteps = e.target.value.split('/').map(s=>s.trim()).filter(Boolean); render(); };
  $('leftTitle').oninput = e => { state.leftColumn.title = e.target.value; render(); };
  $('leftContent').oninput = e => { state.leftColumn.content = e.target.value; render(); };

  $('brandLogoImage').onchange = async e => {
    const file = e.target.files?.[0];
    if(file){ state.brand.logoImage = await toDataURL(file); render(); }
  };
  $('bgImageInput').onchange = async e => {
    const file = e.target.files?.[0];
    if(file){ state.backgroundImage = await toDataURL(file); render(); }
  };
  $('galleryInput').onchange = async e => {
    const files = Array.from(e.target.files || []);
    const urls = await Promise.all(files.map(toDataURL));
    state.gallery.push(...urls);
    renderGalleryMini();
    render();
  };
  $('mobileShotsInput').onchange = async e => {
    const files = Array.from(e.target.files || []).slice(0,3);
    const urls = await Promise.all(files.map(toDataURL));
    urls.forEach((src,idx)=>{ if(state.imageCards[idx]) state.imageCards[idx].src = src; });
    renderImageEditors();
    render();
  };
}
function bindStyles(){
  const mappings = {
    titleFontSize:['titleSize', 'titleFontSizeValue', v=>`${v}px`],
    bodyFontSize:['bodySize', 'bodyFontSizeValue', v=>`${v}px`],
    titleColor:['titleColor'],
    bodyColor:['bodyColor'],
    tagColor:['tagColor'],
    backgroundMode:['backgroundMode'],
    bgColor1:['bgColor1'],
    bgColor2:['bgColor2'],
    bgOpacity:['bgOpacity','bgOpacityValue', v=>Number(v).toFixed(2)],
    bgBlur:['bgBlur','bgBlurValue', v=>`${v}px`],
    bgFit:['bgFit'],
    bgPosition:['bgPosition'],
    cardBg:['cardBg'],
    cardOpacity:['cardOpacity','cardOpacityValue', v=>Number(v).toFixed(2)],
    cardRadius:['cardRadius','cardRadiusValue', v=>`${v}px`],
    cardShadow:['cardShadow','cardShadowValue', v=>`${v}px`]
  };
  Object.entries(mappings).forEach(([id,[key,valueId,fmt]])=>{
    const el = $(id);
    const val = state.styles[key];
    el.value = val;
    if(valueId) $(valueId).textContent = fmt ? fmt(val) : val;
    el.oninput = e => {
      state.styles[key] = ['titleSize','bodySize','bgOpacity','bgBlur','cardOpacity','cardRadius','cardShadow'].includes(key) ? Number(e.target.value) : e.target.value;
      if(valueId) $(valueId).textContent = fmt ? fmt(state.styles[key]) : state.styles[key];
      render();
    };
  });
  $('autoCanvas').checked = state.styles.autoCanvas;
  $('fixedCanvas').checked = state.styles.fixedCanvas;
  $('autoCanvas').onchange = e => { state.styles.autoCanvas = e.target.checked; if(e.target.checked) state.styles.fixedCanvas = false, $('fixedCanvas').checked=false; render(); };
  $('fixedCanvas').onchange = e => { state.styles.fixedCanvas = e.target.checked; if(e.target.checked) state.styles.autoCanvas = false, $('autoCanvas').checked=false; render(); };
}
function renderTemplateList(){
  const el = $('templateList');
  el.innerHTML = '';
  Object.entries(templateDescriptions).forEach(([key,[name,desc]])=>{
    const div = document.createElement('div');
    div.className = `template-item ${state.template===key?'active':''}`;
    div.innerHTML = `<div><strong>${name}</strong></div><div class="muted">${desc}</div>`;
    div.onclick = ()=>{ state.template = key; renderTemplateList(); render(); };
    el.appendChild(div);
  });
}
function renderMetricsEditor(containerId, list, onChangeList){
  const el = $(containerId);
  el.innerHTML = '';
  list.forEach((item,idx)=>{
    const row = document.createElement('div');
    row.className = 'metric-row';
    row.innerHTML = `
      <input type="text" value="${item.label || ''}" placeholder="标题">
      <input type="text" value="${item.value || ''}" placeholder="数值">
      <button type="button">删</button>
    `;
    const [a,b,c] = row.children;
    a.oninput = e => { list[idx].label = e.target.value; render(); };
    b.oninput = e => { list[idx].value = e.target.value; render(); };
    c.onclick = () => { list.splice(idx,1); onChangeList(list); };
    el.appendChild(row);
  });
}
function renderImageEditors(){
  const el = $('imageEditors');
  el.innerHTML = '';
  state.imageCards.forEach((card, idx)=>{
    const wrap = document.createElement('div');
    wrap.className = 'image-editor';
    wrap.innerHTML = `
      <h4>第 ${idx+1} 张图：${card.title}</h4>
      ${card.src ? `<img src="${card.src}" style="width:100%;height:120px;object-fit:cover;border-radius:12px;border:1px solid var(--border);margin-bottom:8px">` : '<div class="muted" style="margin-bottom:8px">暂未上传</div>'}
      <label>缩放 <input type="range" min="0.8" max="2.2" step="0.01" value="${card.scale}"></label>
      <label>X 位置 <input type="range" min="0" max="100" step="1" value="${card.x}"></label>
      <label>Y 位置 <input type="range" min="0" max="100" step="1" value="${card.y}"></label>
    `;
    const ranges = wrap.querySelectorAll('input[type="range"]');
    ranges[0].oninput = e => { card.scale = Number(e.target.value); render(); };
    ranges[1].oninput = e => { card.x = Number(e.target.value); render(); };
    ranges[2].oninput = e => { card.y = Number(e.target.value); render(); };
    el.appendChild(wrap);
  });
}
function renderGalleryMini(){
  const el = $('galleryMini');
  el.innerHTML = '';
  state.gallery.slice(0,6).forEach(src=>{
    const img = document.createElement('img');
    img.src = src;
    el.appendChild(img);
  });
}
function renderHistory(){
  const el = $('historyList');
  el.innerHTML = '';
  historyList.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML = `
      <div><strong>${item.name}</strong></div>
      <div class="muted">${new Date(item.time).toLocaleString('zh-CN')}</div>
      <div class="history-actions">
        <button type="button">恢复</button>
        <button type="button">删除</button>
      </div>
    `;
    const btns = div.querySelectorAll('button');
    btns[0].onclick = ()=>{ state = structuredClone(item.payload); syncUIFromState(); render(); };
    btns[1].onclick = ()=>{ historyList = historyList.filter(h=>h.id!==item.id); saveHistory(); renderHistory(); };
    el.appendChild(div);
  });
}
function syncUIFromState(){
  bindBasics();
  bindStyles();
  renderTemplateList();
  renderMetricsEditor('leftMetricsEditor', state.leftColumn.metrics, (list)=>{ state.leftColumn.metrics = list; renderMetricsEditor('leftMetricsEditor', list, ()=>{}); render(); });
  renderMetricsEditor('rightMetricsEditor', state.rightMetrics, (list)=>{ state.rightMetrics = list; renderMetricsEditor('rightMetricsEditor', list, ()=>{}); render(); });
  renderImageEditors();
  renderGalleryMini();
  renderHistory();
}
function getCardStyleVars(){
  const hex = state.styles.cardBg.replace('#','');
  const bigint = parseInt(hex,16);
  const r = (bigint>>16)&255, g=(bigint>>8)&255, b=bigint&255;
  return {
    '--primary': state.brand.primary,
    '--secondary': state.brand.secondary,
    '--accent': state.brand.accent,
    '--title-size': `${state.styles.titleSize}px`,
    '--body-size': `${state.styles.bodySize}px`,
    '--title-color': state.styles.titleColor,
    '--body-color': state.styles.bodyColor,
    '--tag-color': state.styles.tagColor,
    '--card-bg': `${r},${g},${b}`,
    '--card-opacity': state.styles.cardOpacity,
    '--card-radius': `${state.styles.cardRadius}px`,
    '--card-shadow': state.styles.cardShadow,
  };
}
function makeImageFrame(card){
  const img = card.src
    ? `<img src="${card.src}" style="left:${card.x}%;top:${card.y}%;transform:translate(-${card.x}%, -${card.y}%) scale(${card.scale});width:100%;height:100%;object-fit:cover;">`
    : `<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:12px">手机图</div>`;
  return `<div class="image-frame">${img}</div>`;
}
function renderStrategy(){
  const m0 = state.leftColumn.metrics[0] || {label:'在线峰值', value:'达成预期', sub:''};
  const m1 = state.rightMetrics[1] || {label:'现场协同', value:'高强度稳定交付', sub:''};
  const m2 = state.rightMetrics[2] || {label:'项目价值', value:'模板可复制', sub:''};

  return `
    <div class="flow-row">
      ${state.flowSteps.slice(0,5).map(s=>`<div class="flow-card">${s}</div>`).join('')}
    </div>
    <div class="layout-3">
      <div class="left-stack">
        <div class="info-card">
          <div class="info-title">${state.leftColumn.title}</div>
          <div class="info-text">${state.leftColumn.content}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">${m0.label}</div>
          <div class="metric-value">${m0.value}</div>
          <div class="metric-sub">${m0.sub || '较日常直播提升 220%+'}</div>
        </div>
        <div class="info-card">
          <div class="info-title">核心目标</div>
          <div class="info-text">
            • 品牌曝光量破圈<br>
            • 直播间互动率提升<br>
            • 用户关注与转化沉淀
          </div>
        </div>
      </div>
      <div class="module-card">
        <div class="module-head">
          <div>
            <div class="module-title">${state.cards[0].title}</div>
            <div class="module-desc">${state.cards[0].desc}</div>
          </div>
          <div class="module-badge">模块</div>
        </div>
        <div class="cards-3">
          ${state.imageCards.map((card,idx)=>`
            <div class="mini-card">
              <div class="step-head">
                <div class="step-num">${String(idx+1).padStart(2,'0')}</div>
                <div class="step-title">${card.title}</div>
              </div>
              <div class="step-desc">${card.desc}</div>
              ${makeImageFrame(card)}
              <div class="frame-caption">手机竖版画面示例</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="right-panel">
        <div class="right-title">项目结论</div>
        ${state.rightMetrics.slice(0,3).map(item=>`
          <div class="result-box">
            <div class="label">${item.label}</div>
            <div class="value">${item.value}</div>
            <div class="sub">${item.sub || ''}</div>
          </div>
        `).join('')}
        <div class="white-card">
          <div class="white-title">关键数据</div>
          <div class="key-grid">
            ${state.keyData.map(item=>`
              <div class="key-item">
                <div class="klabel">${item.label}</div>
                <div class="kvalue">${item.value}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}
function renderStacked(){
  return `
    <div class="flow-row">
      <div class="flow-card">线上线下全域联动</div>
      <div class="flow-card">内容预热种草</div>
      <div class="flow-card">现场体验</div>
      <div class="flow-card">传播放大</div>
      <div class="flow-card">项目沉淀</div>
    </div>
    <div class="layout-3">
      <div class="left-stack">
        <div class="info-card">
          <div class="info-title">项目背景</div>
          <div class="info-text">${state.leftColumn.content}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">${state.leftColumn.metrics[0]?.label || '全平台曝光'}</div>
          <div class="metric-value">${state.leftColumn.metrics[0]?.value || '180000'}</div>
          <div class="metric-sub">线下派样拉新 1200+</div>
        </div>
      </div>
      <div class="left-stack">
        <div class="module-card">
          <div class="module-title">${state.cards[1].title}</div>
          <div class="module-desc">${state.cards[1].desc}</div>
          <div style="margin-top:10px" class="gallery-mini">
            ${(state.gallery.length?state.gallery:Array(4).fill('')).slice(0,4).map(src=>src?`<img src="${src}" style="height:120px">`:`<div class="white-card" style="height:120px;display:flex;align-items:center;justify-content:center">图片</div>`).join('')}
          </div>
        </div>
        <div class="module-card">
          <div class="module-title">${state.cards[2].title}</div>
          <div class="module-desc">${state.cards[2].desc}</div>
        </div>
      </div>
      <div class="module-card">
        <div class="module-title">线下执行展示</div>
        <div class="module-desc">适合放快闪店、执行现场、装置互动、陈列细节等图片。</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:10px">
          ${(state.gallery.length?state.gallery:Array(6).fill('')).slice(0,6).map(src=>src?`<img src="${src}" style="width:100%;height:140px;object-fit:cover;border-radius:16px;border:1px solid var(--border)">`:`<div class="white-card" style="height:140px;display:flex;align-items:center;justify-content:center">执行图</div>`).join('')}
        </div>
      </div>
    </div>
  `;
}
function renderIP(){
  return `
    <div class="flow-row">
      <div class="flow-card">账号搭建</div>
      <div class="flow-card">定位诊断</div>
      <div class="flow-card">内容输出</div>
      <div class="flow-card">人群沉淀</div>
      <div class="flow-card">结果验证</div>
    </div>
    <div class="layout-3">
      <div class="left-stack">
        <div class="info-card">
          <div class="info-title">项目背景</div>
          <div class="info-text">${state.leftColumn.content}</div>
        </div>
        <div class="info-card">
          <div class="info-title">项目挑战</div>
          <div class="info-text">需要兼顾账号人设差异、内容持续性与结果转化，建立更稳定的品牌长期教育路径。</div>
        </div>
      </div>
      <div class="left-stack">
        <div class="module-card">
          <div class="module-title">IP矩阵</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px">
            ${[0,1,2].map(i=>`
              <div class="mini-card">
                <div style="aspect-ratio:1/1;border-radius:16px;overflow:hidden;background:#edf2f7;border:1px solid var(--border)">
                  ${state.gallery[i]?`<img src="${state.gallery[i]}" style="width:100%;height:100%;object-fit:cover">`:`<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#94a3b8">头像</div>`}
                </div>
                <div class="step-title">账号 ${i+1}</div>
                <div class="step-desc">适合展示人设标签、内容方向与账号定位。</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="module-card">
          <div class="module-title">内容样式</div>
          <div class="cards-3">
            ${state.imageCards.map(card=>`
              <div class="mini-card">
                ${makeImageFrame(card)}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="right-panel">
        <div class="right-title">结果表现</div>
        ${state.rightMetrics.slice(0,3).map(item=>`
          <div class="result-box">
            <div class="label">${item.label}</div>
            <div class="value">${item.value}</div>
            <div class="sub">${item.sub || ''}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
function render(){
  const canvas = $('previewCanvas');
  Object.entries(getCardStyleVars()).forEach(([k,v])=>canvas.style.setProperty(k, v));
  canvas.className = `canvas ${state.styles.fixedCanvas ? 'fixed' : ''} ${state.styles.autoCanvas ? 'auto' : ''}`;
  const bgMode = state.styles.backgroundMode;
  let bgStyle = '', overlay = '';
  if(bgMode === 'solid'){
    bgStyle = `background:${state.styles.bgColor1};`;
  }else if(bgMode === 'gradient'){
    bgStyle = `background:linear-gradient(135deg, ${state.styles.bgColor1} 0%, ${state.styles.bgColor2} 48%, ${state.styles.bgColor1} 100%);`;
  }else if(bgMode === 'image' || bgMode === 'image-overlay'){
    const bg = state.backgroundImage ? `url('${state.backgroundImage}')` : `linear-gradient(135deg, ${state.styles.bgColor1}, ${state.styles.bgColor2})`;
    bgStyle = `background-image:${bg};background-size:${state.styles.bgFit};background-position:${state.styles.bgPosition};opacity:${bgMode==='image-overlay' ? state.styles.bgOpacity : 1};`;
    if(bgMode === 'image-overlay'){
      overlay = `<div class="overlay-layer" style="background:rgba(255,255,255,${1-state.styles.bgOpacity});backdrop-filter:blur(${state.styles.bgBlur}px)"></div>`;
    }
  }
  if(bgMode === 'gradient' || bgMode === 'solid'){
    overlay = `<div class="overlay-layer" style="backdrop-filter:blur(${state.styles.bgBlur}px);background:rgba(255,255,255,${state.styles.bgOpacity})"></div>`;
  }

  const logoBlock = state.brand.logoImage
    ? `<div class="brand-logo-wrap"><img src="${state.brand.logoImage}" alt="logo"></div>`
    : `<div class="brand-logo-wrap"><div class="brand-logo-text">${state.brand.logoText}</div></div>`;

  const body = state.template === 'strategy' ? renderStrategy() : state.template === 'stacked' ? renderStacked() : renderIP();

  canvas.innerHTML = `
    <div class="bg-layer" style="${bgStyle}"></div>
    ${overlay}
    <div class="canvas-inner">
      <div class="hero-card">
        <div class="hero-top">
          <div>
            ${logoBlock}
            <div class="project-title">${state.project.title}</div>
            <div class="project-subtitle">${state.project.subtitle}</div>
          </div>
          <div class="platform-col">
            <div class="platform">${state.project.platform}</div>
            <div class="slogan">${state.brand.slogan}</div>
          </div>
        </div>
        <div class="summary-card">${state.project.summary}</div>
      </div>
      ${body}
    </div>
  `;
}
function init(){
  safeHistoryLoad();
  setupTabs();
  renderTemplateList();
  bindBasics();
  bindStyles();
  renderMetricsEditor('leftMetricsEditor', state.leftColumn.metrics, (list)=>{ state.leftColumn.metrics = list; renderMetricsEditor('leftMetricsEditor', list, ()=>{}); render(); });
  renderMetricsEditor('rightMetricsEditor', state.rightMetrics, (list)=>{ state.rightMetrics = list; renderMetricsEditor('rightMetricsEditor', list, ()=>{}); render(); });
  $('addLeftMetricBtn').onclick = ()=>{ state.leftColumn.metrics.push({label:'新指标',value:'内容',sub:''}); renderMetricsEditor('leftMetricsEditor', state.leftColumn.metrics, ()=>{}); render(); };
  $('addRightMetricBtn').onclick = ()=>{ state.rightMetrics.push({label:'新结果',value:'内容',sub:''}); renderMetricsEditor('rightMetricsEditor', state.rightMetrics, ()=>{}); render(); };
  $('saveSnapshotBtn').onclick = snapshotCurrent;
  $('exportJsonBtn').onclick = exportJson;
  $('exportPngBtn').onclick = exportPng;
  $('importJsonInput').onchange = async e => {
    const file = e.target.files?.[0];
    if(!file) return;
    try{
      state = JSON.parse(await file.text());
      syncAll();
    }catch{
      alert('JSON 模板读取失败');
    }
  };
  renderImageEditors();
  renderGalleryMini();
  renderHistory();
  render();
}
function syncAll(){
  renderTemplateList();
  bindBasics();
  bindStyles();
  renderMetricsEditor('leftMetricsEditor', state.leftColumn.metrics, (list)=>{ state.leftColumn.metrics = list; render(); });
  renderMetricsEditor('rightMetricsEditor', state.rightMetrics, (list)=>{ state.rightMetrics = list; render(); });
  renderImageEditors();
  renderGalleryMini();
  renderHistory();
  render();
}
init();
