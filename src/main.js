import './styles.css'

const countries = {
  usa: {
    name: 'United States', tag: 'USA', flag: '🇺🇸', color: '#b8d8ff',
    stats: { treasury: 245, influence: 72, research: 68, stability: 82, military: 76 },
    bonus: 'Global Technology',
    ability: '+15% research output',
    description: 'A diverse superpower with unmatched innovation capacity and a global military network.'
  },
  china: {
    name: 'People\'s Republic of China', tag: 'CHN', flag: '🇨🇳', color: '#ffb8b8',
    stats: { treasury: 310, influence: 66, research: 64, stability: 78, military: 74 },
    bonus: 'Industrial Scale',
    ability: '+20% industrial output',
    description: 'The world\'s largest industrial engine, backed by extensive infrastructure and manpower.'
  },
  india: {
    name: 'Republic of India', tag: 'IND', flag: '🇮🇳', color: '#ffd39a',
    stats: { treasury: 155, influence: 58, research: 61, stability: 69, military: 64 },
    bonus: 'Digital Workforce',
    ability: '+10% growth and influence',
    description: 'A rising democratic power with a young workforce and rapidly expanding digital economy.'
  },
  germany: {
    name: 'Federal Republic of Germany', tag: 'DEU', flag: '🇩🇪', color: '#d8d8d8',
    stats: { treasury: 210, influence: 63, research: 72, stability: 88, military: 48 },
    bonus: 'Advanced Engineering',
    ability: '+18% efficiency',
    description: 'An industrial and diplomatic anchor with elite engineering and manufacturing systems.'
  }
}

const bots = [
  { name: 'Artemis AI', tag: 'USA', score: 1840, change: 12, stance: 'Dominant' },
  { name: 'NorthernGrid', tag: 'DEU', score: 1712, change: 8, stance: 'Rival' },
  { name: 'Red Phoenix', tag: 'CHN', score: 1688, change: -3, stance: 'Alert' },
  { name: 'Saffron Logic', tag: 'IND', score: 1594, change: 15, stance: 'Growing' }
]

let state = {
  country: 'usa',
  month: 'October',
  year: 2035,
  turn: 1,
  influence: 4,
  projects: [
    { name: 'Quantum Computing', icon: '⚛', level: 2, target: 6, cost: 36, category: 'Technology', progress: 34 },
    { name: 'Advanced Batteries', icon: '▰', level: 1, target: 5, cost: 28, category: 'Industry', progress: 12 }
  ],
  selectedProject: null
}

const app = document.querySelector('#app')

function stat(name, value, icon) {
  return `<div class="stat">
    <span class="stat-icon">${icon}</span>
    <div class="stat-copy"><span>${name}</span><strong>${value}${name === 'Treasury' ? 'B' : '%'}</strong></div>
  </div>`
}

function render() {
  const country = countries[state.country]
  app.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark"><span></span></div>
        <div><strong>STRATEGIC</strong><small>LEAGUE</small></div>
      </div>
      <nav>
        <button class="nav-item active"><span>◫</span> Command</button>
        <button class="nav-item" data-view="world"><span>◎</span> World</button>
        <button class="nav-item" data-view="research"><span>⌁</span> Research</button>
        <button class="nav-item" data-view="bots"><span>◉</span> Competitors</button>
      </nav>
      <div class="turn-box">
        <div><small>TURN ${state.turn}</small><strong>${state.month} ${state.year}</strong></div>
        <button class="end-turn" id="endTurn">End Turn <span>→</span></button>
      </div>
    </header>

    <main>
      <aside class="left-panel">
        <button class="country-card" id="countryPicker">
          <span class="flag">${country.flag}</span>
          <span><small>YOUR NATION</small><strong>${country.name}</strong></span>
          <span class="chevron">⌄</span>
        </button>

        <div class="section-title">National Status</div>
        <div class="stats-grid">
          ${stat('Treasury', country.stats.treasury, '◈')}
          ${stat('Influence', country.stats.influence, '◇')}
          ${stat('Research', country.stats.research, '⌁')}
          ${stat('Stability', country.stats.stability, '▰')}
        </div>

        <div class="ability-card">
          <div class="ability-head"><span class="ability-icon">✦</span><div><small>NATIONAL ABILITY</small><strong>${country.bonus}</strong></div></div>
          <p>${country.ability}</p>
        </div>

        <div class="objective">
          <div class="section-title"><span>Primary Objective</span><b>68%</b></div>
          <div class="objective-ring"><span>68</span></div>
          <strong>Technological Leadership</strong>
          <p>Reach 75 research power to establish global technological dominance.</p>
          <div class="progress"><span style="width:68%"></span></div>
        </div>
      </aside>

      <section class="command-center">
        <div class="command-heading">
          <div><small>STRATEGIC COMMAND</small><h1>Global Operations</h1></div>
          <div class="threat"><span>GLOBAL THREAT</span><strong>Elevated</strong></div>
        </div>

        <div class="world-card">
          <div class="world-toolbar">
            <button class="map-mode active">Geopolitical</button>
            <button class="map-mode">Economic</button>
            <button class="map-mode">Military</button>
          </div>
          <div class="world-map" id="worldMap">
            <svg viewBox="0 0 860 430" role="img" aria-label="World strategic map">
              <g class="continents">
                <path d="M55 92l38-38 80-20 94 24 27 43-18 44-55 20-25 52-63-16-35-56z"/>
                <path d="M205 229l48 19 32 56-19 73-43-24-30-78z"/>
                <path d="M350 75l48-28 87 10 25 30-31 32-91 7z"/>
                <path d="M391 142l71-18 83 27 23 92-48 92-71 14-39-62-32-79z"/>
                <path d="M497 91l72-42 142 19 88 55-28 63-89 13-70-29-45 16-49-47z"/>
                <path d="M657 260l68-21 61 45-17 62-77 23-42-51z"/>
                <path d="M784 175l30 9 9 31-25 18-25-24z"/>
              </g>
              <g class="routes">
                <path d="M198 142 Q430 18 562 130"/>
                <path d="M562 130 Q690 188 735 290"/>
                <path d="M198 142 Q250 280 402 228"/>
              </g>
              <g class="nodes">
                <circle cx="198" cy="142" r="9" class="player"/>
                <circle cx="562" cy="130" r="7" class="bot"/>
                <circle cx="735" cy="290" r="7" class="bot"/>
                <circle cx="402" cy="228" r="7" class="bot"/>
              </g>
            </svg>
            <div class="map-label usa-label"><b>USA</b><span>Your territory</span></div>
            <div class="map-label de-label"><b>DEU</b><span>Rival</span></div>
            <div class="map-label cn-label"><b>CHN</b><span>Alert</span></div>
            <div class="map-label ind-label"><b>IND</b><span>Growing</span></div>
          </div>
        </div>

        <div class="operations">
          <div class="section-heading"><div><small>AVAILABLE ACTIONS</small><h2>Operations</h2></div><button id="viewAll">View all</button></div>
          <div class="action-grid">
            <button class="action-card" data-action="research">
              <span class="action-icon">⌁</span><div><small>RESEARCH</small><strong>Initiate Project</strong><p>Fund a new strategic capability</p></div><b>→</b>
            </button>
            <button class="action-card" data-action="diplomacy">
              <span class="action-icon">◇</span><div><small>DIPLOMACY</small><strong>Open Channels</strong><p>Improve relations with rivals</p></div><b>→</b>
            </button>
            <button class="action-card" data-action="economy">
              <span class="action-icon">◈</span><div><small>ECONOMY</small><strong>Industrial Plan</strong><p>Boost long-term production</p></div><b>→</b>
            </button>
          </div>
        </div>
      </section>

      <aside class="right-panel">
        <div class="rank-card">
          <div class="section-heading"><div><small>GLOBAL RANKING</small><h2>Leaderboard</h2></div><button>•••</button></div>
          ${bots.map((bot, i) => `
            <div class="bot-row ${i === 0 ? 'leader' : ''}">
              <span class="rank">${i + 1}</span>
              <span class="bot-avatar ${bot.tag.toLowerCase()}">${bot.tag.slice(0,1)}</span>
              <div class="bot-name"><strong>${bot.name}</strong><small>${bot.tag} · ${bot.stance}</small></div>
              <div class="score"><strong>${bot.score}</strong><small class="${bot.change >= 0 ? 'up' : 'down'}">${bot.change >= 0 ? '▲' : '▼'} ${Math.abs(bot.change)}</small></div>
            </div>`).join('')}
        </div>

        <div class="project-card">
          <div class="section-heading"><div><small>ACTIVE PROJECTS</small><h2>Research</h2></div><button id="addProject">＋</button></div>
          ${state.projects.map((project, i) => `
            <button class="project-row" data-project="${i}">
              <span class="project-icon">${project.icon}</span>
              <div class="project-copy"><strong>${project.name}</strong><small>Level ${project.level} / ${project.target}</small><div class="progress"><span style="width:${project.progress}%"></span></div></div>
              <span class="project-cost">${project.cost} <small>P</small></span>
            </button>`).join('')}
        </div>

        <div class="feed">
          <div class="section-heading"><div><small>INTELLIGENCE</small><h2>Live Feed</h2></div><span class="live-dot"></span></div>
          <div class="feed-item"><span class="feed-icon amber">▲</span><div><strong>Market volatility detected</strong><small>Global trade · 2 turns ago</small></div></div>
          <div class="feed-item"><span class="feed-icon blue">◎</span><div><strong>AI Summit negotiations opened</strong><small>Diplomatic · 4 turns ago</small></div></div>
          <div class="feed-item"><span class="feed-icon red">!</span><div><strong>NorthernGrid launched a project</strong><small>Military · 5 turns ago</small></div></div>
        </div>
      </aside>
    </main>
  `
  bindEvents()
}

function bindEvents() {
  document.querySelector('#endTurn').addEventListener('click', endTurn)
  document.querySelector('#countryPicker').addEventListener('click', openCountryPicker)
  document.querySelector('#addProject').addEventListener('click', openResearch)
  document.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => handleAction(el.dataset.action)))
  document.querySelectorAll('.project-row').forEach(el => el.addEventListener('click', () => showProject(Number(el.dataset.project))))
  document.querySelectorAll('.map-mode').forEach(el => el.addEventListener('click', () => {
    document.querySelectorAll('.map-mode').forEach(x => x.classList.remove('active'))
    el.classList.add('active')
  }))
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => showToast(`${el.textContent.trim()} view is ready`)))
}

function endTurn() {
  state.turn++
  const country = countries[state.country]
  country.stats.treasury += 8
  country.stats.research = Math.min(100, country.stats.research + 2)
  state.projects.forEach(p => p.progress = Math.min(100, p.progress + 8))
  bots.forEach(bot => bot.score += Math.floor(Math.random() * 18) - 4)
  const months = ['October','November','December','January','February','March']
  state.month = months[(state.turn - 1) % months.length]
  if (state.turn > 3) state.year = 2036
  showToast(`Turn ${state.turn} begun — national output collected`)
  render()
}

function openCountryPicker() {
  const choices = Object.entries(countries).map(([key, c]) => `
    <button class="country-choice ${key === state.country ? 'selected' : ''}" data-country="${key}">
      <span>${c.flag}</span><div><strong>${c.name}</strong><small>${c.bonus} · ${c.ability}</small></div>
    </button>`).join('')
  openModal('Choose Your Nation', choices)
  document.querySelectorAll('[data-country]').forEach(el => el.addEventListener('click', () => {
    state.country = el.dataset.country
    closeModal()
    showToast(`Now leading ${countries[state.country].name}`)
    render()
  }))
}

function openResearch() {
  const options = [
    { name: 'Clean Energy Grid', icon: 'ϟ', cost: 24, desc: 'Expand renewable infrastructure and grid resilience.' },
    { name: 'Artificial Intelligence', icon: '◇', cost: 38, desc: 'Build strategic research and automation capacity.' },
    { name: 'Orbital Systems', icon: '◎', cost: 52, desc: 'Develop communications and monitoring capability.' }
  ]
  openModal('Initiate Research', options.map(o => `
    <button class="research-choice" data-name="${o.name}" data-cost="${o.cost}" data-icon="${o.icon}">
      <span>${o.icon}</span><div><strong>${o.name}</strong><small>${o.desc}</small></div><b>${o.cost} P</b>
    </button>`).join(''))
  document.querySelectorAll('.research-choice').forEach(el => el.addEventListener('click', () => {
    const country = countries[state.country]
    const cost = Number(el.dataset.cost)
    if (country.stats.research < 20) return showToast('Insufficient research capacity')
    if (state.projects.length >= 4) return showToast('Maximum active projects reached')
    state.projects.push({ name: el.dataset.name, icon: el.dataset.icon, level: 1, target: 5, cost, category: 'Technology', progress: 5 })
    country.stats.research = Math.max(20, country.stats.research - 4)
    closeModal()
    showToast(`${el.dataset.name} research initiated`)
    render()
  }))
}

function handleAction(action) {
  if (action === 'research') openResearch()
  if (action === 'diplomacy') {
    const country = countries[state.country]
    country.stats.influence = Math.min(100, country.stats.influence + 3)
    showToast('Diplomatic channels opened · Influence +3')
    render()
  }
  if (action === 'economy') {
    const country = countries[state.country]
    country.stats.treasury = Math.max(0, country.stats.treasury - 20)
    country.stats.stability = Math.min(100, country.stats.stability + 4)
    showToast('Industrial plan funded · Stability +4')
    render()
  }
}

function showProject(index) {
  const p = state.projects[index]
  openModal(p.name, `
    <div class="project-detail">
      <div class="detail-icon">${p.icon}</div>
      <div><small>ACTIVE PROJECT</small><strong>Level ${p.level} of ${p.target}</strong></div>
    </div>
    <div class="progress detail-progress"><span style="width:${p.progress}%"></span></div>
    <button class="modal-primary" id="fundProject">Fund Project · ${p.cost} P</button>`)
  document.querySelector('#fundProject').addEventListener('click', () => {
    p.progress = Math.min(100, p.progress + 20)
    if (p.progress >= 100) {
      p.level = Math.min(p.target, p.level + 1)
      p.progress = 0
    }
    closeModal()
    showToast(`${p.name} funding complete`)
    render()
  })
}

function openModal(title, content) {
  const overlay = document.createElement('div')
  overlay.className = 'modal-overlay'
  overlay.innerHTML = `<div class="modal"><div class="modal-head"><h2>${title}</h2><button id="closeModal">×</button></div><div class="modal-content">${content}</div></div>`
  document.body.appendChild(overlay)
  document.querySelector('#closeModal').addEventListener('click', closeModal)
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal() })
}

function closeModal() {
  document.querySelector('.modal-overlay')?.remove()
}

function showToast(message) {
  const old = document.querySelector('.toast')
  old?.remove()
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  document.body.appendChild(toast)
  setTimeout(() => toast.remove(), 2600)
}

render()
