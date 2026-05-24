/* ============================================================
   Sketch Gallery — Main JS
   ============================================================ */

const DATA_URL = './data.json';

async function loadData() {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error('Failed to load data.json');
  return res.json();
}

/* ---- Utilities ---- */
function formatDate(str) {
  if (!str) return '';
  const d = new Date(str);
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key) || '';
}

function svgIcon(name) {
  const icons = {
    brand: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>`,
    github: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
    sketch: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    arrow: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    home: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    calendar: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    tag: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  };
  return icons[name] || '';
}

/* ---- Homepage ---- */
async function initHomepage() {
  const root = document.getElementById('app');
  try {
    const data = await loadData();
    const projects = data.projects || [];
    const totalSketches = projects.reduce((s, p) => s + (p.sketches || []).length, 0);

    root.innerHTML = `
      <nav class="nav">
        <div class="nav-brand">${svgIcon('brand')} Sketch Gallery</div>
        <span class="nav-subtitle">Copilot 草图知识库</span>
      </nav>

      <div class="hero">
        <h1>Copilot 草图知识库</h1>
        <p>收录与 Copilot 对话中生成的 HTML 草图，用于项目复盘和后期查看</p>
        <div class="hero-stats">
          <div>
            <div class="stat-num">${projects.length}</div>
            <div class="stat-label">个项目</div>
          </div>
          <div>
            <div class="stat-num">${totalSketches}</div>
            <div class="stat-label">张草图</div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">所有项目</div>
        <div class="cards-grid" id="cards-grid"></div>
      </div>
    `;

    const grid = document.getElementById('cards-grid');

    if (projects.length === 0) {
      grid.innerHTML = `<div class="placeholder">暂无项目，使用 sketch-save skill 添加第一张草图</div>`;
      return;
    }

    projects.forEach(project => {
      const sketches = project.sketches || [];
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="card-header">
          <div class="card-title">${project.name}</div>
          <span class="card-badge">${sketches.length} 张草图</span>
        </div>
        <div class="card-desc">${project.description || ''}</div>
        <div class="card-tags">
          ${(project.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          ${project.github ? `<a class="github-link" href="${project.github}" target="_blank" onclick="event.stopPropagation()">${svgIcon('github')} GitHub ${svgIcon('external')}</a>` : ''}
          <span class="card-date">${formatDate(project.date)}</span>
        </div>
        <div class="sketch-list" id="list-${project.id}">
          ${sketches.map(s => `
            <div class="sketch-item" data-project="${project.id}" data-sketch="${s.id}">
              <span class="sketch-item-icon">${svgIcon('sketch')}</span>
              <span class="sketch-item-title">${s.title}</span>
              <span class="sketch-item-date">${formatDate(s.date)}</span>
              <span class="sketch-item-arrow">${svgIcon('arrow')}</span>
            </div>
          `).join('')}
        </div>
      `;

      /* Toggle sketch list */
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const list = card.querySelector('.sketch-list');
        list.classList.toggle('open');
      });

      /* Navigate to viewer */
      card.querySelectorAll('.sketch-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const { project: pid, sketch: sid } = item.dataset;
          window.location.href = `viewer.html?project=${pid}&sketch=${sid}`;
        });
      });

      grid.appendChild(card);
    });

  } catch (err) {
    root.innerHTML = `<div class="placeholder">加载数据失败：${err.message}</div>`;
  }
}

/* ---- Viewer Page ---- */
async function initViewer() {
  const projectId = getParam('project');
  const sketchId = getParam('sketch');
  const root = document.getElementById('app');

  try {
    const data = await loadData();
    const project = (data.projects || []).find(p => p.id === projectId);
    if (!project) throw new Error(`未找到项目: ${projectId}`);
    const sketch = (project.sketches || []).find(s => s.id === sketchId);
    if (!sketch) throw new Error(`未找到草图: ${sketchId}`);

    root.innerHTML = `
      <nav class="nav">
        <div class="nav-brand">${svgIcon('brand')} Sketch Gallery</div>
      </nav>
      <div class="viewer-layout">
        <aside class="viewer-sidebar">
          <div class="breadcrumb">
            <a href="index.html">${svgIcon('home')} 首页</a>
            <span class="breadcrumb-sep">›</span>
            <span>${project.name}</span>
            <span class="breadcrumb-sep">›</span>
            <span>${sketch.title}</span>
          </div>

          <div class="sidebar-sketch-title">${sketch.title}</div>

          <div>
            <div class="sidebar-section-label" style="margin-bottom:8px">摘要</div>
            <div class="sidebar-summary">${sketch.summary || '暂无摘要'}</div>
          </div>

          <div class="sidebar-meta">
            <div class="sidebar-section-label">详情</div>
            <div class="meta-row">
              ${svgIcon('calendar')}
              <span class="meta-label">日期</span>
              <span>${formatDate(sketch.date)}</span>
            </div>
            <div class="meta-row">
              ${svgIcon('tag')}
              <span class="meta-label">标签</span>
              <div style="display:flex;flex-wrap:wrap;gap:4px">
                ${(project.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
              </div>
            </div>
            ${project.github ? `
            <div class="meta-row">
              ${svgIcon('github')}
              <span class="meta-label">仓库</span>
              <a href="${project.github}" target="_blank" style="color:var(--primary);font-size:13px">${project.name} ${svgIcon('external')}</a>
            </div>` : ''}
          </div>
        </aside>

        <div class="viewer-main">
          <div class="viewer-toolbar">
            <span>正在预览：${sketch.title}</span>
            <a class="open-new" href="${sketch.file}" target="_blank">
              ${svgIcon('external')} 新标签页打开
            </a>
          </div>
          <iframe class="viewer-frame" src="${sketch.file}" title="${sketch.title}"></iframe>
        </div>
      </div>
    `;

  } catch (err) {
    root.innerHTML = `
      <nav class="nav">
        <div class="nav-brand">${svgIcon('brand')} Sketch Gallery</div>
      </nav>
      <div class="placeholder" style="margin-top:80px">
        <div>加载失败：${err.message}</div>
        <a href="index.html" style="color:var(--primary)">← 返回首页</a>
      </div>
    `;
  }
}

/* ---- Router ---- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') initHomepage();
  else if (page === 'viewer') initViewer();
});
