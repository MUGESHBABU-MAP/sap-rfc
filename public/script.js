document.addEventListener('DOMContentLoaded', async () => {
  const refreshBtn = document.getElementById('refresh-btn');
  const statusIndicator = document.getElementById('system-status');
  const statusText = document.getElementById('status-text');
  const lastUpdated = document.getElementById('last-updated');
  const categoryTabs = document.getElementById('category-tabs');
  const categoryTitle = document.getElementById('current-category-title');
  const subcategoriesContainer = document.getElementById('subcategories-container');

  let kpiConfig = [];
  let currentCategory = '';
  
  // 1. Fetch Configuration of the 87 KPIs
  async function fetchConfig() {
    try {
      const res = await fetch('/api/dash/config');
      const data = await res.json();
      if (data.success) {
        kpiConfig = data.data;
        buildCategories();
      }
    } catch (e) {
      console.error('Failed to load KPI configs');
    }
  }

  // 2. Build Category Sidebar logic
  function buildCategories() {
    const categoriesSet = new Set(kpiConfig.map(k => k.category));
    const categories = Array.from(categoriesSet);
    
    categoryTabs.innerHTML = '';
    categories.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
      btn.textContent = cat;
      btn.onclick = () => switchCategory(cat);
      categoryTabs.appendChild(btn);
    });

    if (categories.length > 0) {
      switchCategory(categories[0]);
    }
  }

  // 3. Switch Category and render layout
  function switchCategory(cat) {
    currentCategory = cat;
    
    // Update active tab UI
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.textContent === cat);
    });
    
    categoryTitle.textContent = cat + ' Diagnostics';
    
    // Group KPIs by Subcategory
    const catKpis = kpiConfig.filter(k => k.category === cat);
    const subcats = {};
    
    catKpis.forEach(k => {
      if(!subcats[k.subcategory]) subcats[k.subcategory] = [];
      subcats[k.subcategory].push(k);
    });

    // Render HTML structure
    subcategoriesContainer.innerHTML = '';
    
    for (const [subcat, items] of Object.entries(subcats)) {
      const section = document.createElement('div');
      section.className = 'subcategory-section';
      
      const title = document.createElement('h3');
      title.className = 'subcategory-title';
      title.textContent = subcat;
      
      const grid = document.createElement('div');
      grid.className = 'kpi-grid';
      
      items.forEach(kpi => {
        const card = document.createElement('div');
        card.className = 'kpi-card';
        card.innerHTML = `
          <div class="card-icon ${kpi.color}">${kpi.icon}</div>
          <div class="card-content">
            <h3>${kpi.name}</h3>
            <div class="kpi-value" id="val-${kpi.id}">
              <div class="skeleton-loader"></div>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
      
      section.appendChild(title);
      section.appendChild(grid);
      subcategoriesContainer.appendChild(section);
    }

    // Now fetch the data for these KPIs
    pollCategoryData(catKpis);
  }

  // 4. Check Health Status
  async function checkHealth() {
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      if (data.success && data.data.isHealthy) {
        statusIndicator.className = 'status-indicator healthy';
        statusText.textContent = 'SAP Linked';
      } else {
        throw new Error();
      }
    } catch {
      statusIndicator.className = 'status-indicator error';
      statusText.textContent = 'SAP Offline';
    }
  }

  // 5. Fetch Data for a subset of KPIs
  async function pollCategoryData(kpisToFetch) {
    refreshBtn.classList.add('loading');
    
    await Promise.all(kpisToFetch.map(async (kpi) => {
      const el = document.getElementById(`val-${kpi.id}`);
      if (!el) return;
      try {
        const res = await fetch(`/api/dash/${kpi.id}`);
        const data = await res.json();
        if (data.success) {
          if (data.data.pending_logic) {
            el.innerHTML = `${data.data.count} <span class="pending-badge" title="${data.data.message}">Pending Logic</span>`;
          } else {
            // Animate value
            animateValue(el, 0, data.data.count, 1000);
          }
        } else {
          el.innerHTML = '<span class="kpi-err">Error</span>';
        }
      } catch (err) {
        el.innerHTML = '<span class="kpi-err">Error</span>';
      }
    }));
    
    const now = new Date();
    lastUpdated.textContent = `Updated: ${now.toLocaleTimeString()}`;
    refreshBtn.classList.remove('loading');
  }

  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    let endVal = parseInt(end) || 0;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      obj.innerHTML = Math.floor(easeOutQuart * (endVal - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = endVal;
      }
    };
    window.requestAnimationFrame(step);
  }

  // Bind actions
  refreshBtn.addEventListener('click', () => {
    checkHealth();
    // Refresh only current category based on config
    const currentKpis = kpiConfig.filter(k => k.category === currentCategory);
    
    // Reset to skeletons
    currentKpis.forEach(k => {
      const el = document.getElementById(`val-${k.id}`);
      if(el) el.innerHTML = '<div class="skeleton-loader"></div>';
    });
    
    pollCategoryData(currentKpis);
  });

  // Initialization
  checkHealth();
  fetchConfig();
});
