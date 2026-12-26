import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowUpRight, Atom, Award, BriefcaseBusiness,
  Code2, Cpu, Github, Linkedin, Mail, Menu, Shield, Sparkles, Target, Zap, Search, Copy, Check, ExternalLink,
} from 'lucide-react';

type Mission = {
  id: string; code: string; name: string; role: string; color: string;
  symbol: string; weapon: string; effect: string; description: string; details: string[];
  fileLabel: string; briefing: string; status: string;
};

const missions: Mission[] = [
  {
    id: 'profile', code: 'AV-01', name: 'THE INITIATIVE', role: 'About Tharru', color: '#d7a64a', symbol: '✦', weapon: 'IRON MAN // NANOTECH SUIT', effect: 'repulsor', fileLabel: 'STARK TECH // ORIGIN PROFILE', briefing: 'PERSONNEL OVERVIEW', status: 'PROFILE ACTIVE',
    description: 'Computer Science undergraduate focused on software engineering and backend development, building full-stack applications and exploring secure, reliable systems.',
    details: [
      'Full name: Tharrunya Vaisnavi P',
      'B.E. Computer Science & Engineering — K.S.R. Institute for Engineering and Technology',
      'Expected graduation: April 2027',
      'CGPA: 8.425/10',
      'Focus: backend engineering, full-stack development and applied AI',
      'Approach: learn deeply, build deliberately and improve through feedback',
    ],
  },
  {
    id: 'arsenal', code: 'AV-02', name: 'THE ARSENAL', role: 'Technical skills', color: '#e45b4f', symbol: '◈', weapon: 'THOR // MJOLNIR', effect: 'lightning', fileLabel: 'ASGARDIAN ARMORY // SKILL MATRIX', briefing: 'TECHNICAL LOADOUT', status: 'ARSENAL READY',
    description: 'A growing engineering toolkit across programming, backend development, databases and developer infrastructure.',
    details: [
      'Languages — Java, Python, JavaScript, TypeScript, C',
      'Backend — Spring Boot, FastAPI, Node.js, Express.js, REST APIs',
      'Frontend — React.js, HTML, CSS',
      'Databases — PostgreSQL, MySQL, MongoDB, Firebase',
      'Cloud & tools — AWS, GCP, Azure, Docker, Git, GitHub, CI/CD',
      'Concepts — OOP, DSA, JWT, RBAC, OAuth, API security',
    ],
  },
  {
    id: 'projects', code: 'AV-03', name: 'FIELD OPERATIONS', role: 'Selected projects', color: '#55a9df', symbol: '⌘', weapon: 'CAPTAIN AMERICA // VIBRANIUM SHIELD', effect: 'shield', fileLabel: 'FIELD ARCHIVE // PROJECT DOSSIERS', briefing: 'BUILD & DEPLOYMENT LOG', status: 'PROJECTS INDEXED',
    description: 'Selected builds and research prototypes. Each project is an opportunity to turn a technical idea into a working system.',
    details: [
      'DevFlow AI — Java 21 and Spring Boot developer collaboration platform with PostgreSQL, React, Docker, JWT security, API workspace, GitHub integration and AI assistant.',
      'Foodos — multi-portal food delivery platform for customers, restaurants, delivery partners and administrators. See the repository notes for the current implementation scope.',
      'NeuroLite — EEG-based seizure analysis research prototype using channel selection and a CNN–BiLSTM approach.',
    ],
  },
  {
    id: 'achievements', code: 'AV-04', name: 'THE RECORD', role: 'Achievements', color: '#a78bfa', symbol: '✧', weapon: 'HAWKEYE // PRECISION ARROW', effect: 'arrow', fileLabel: 'HAWKEYE ARCHIVE // ACHIEVEMENT RECORD', briefing: 'MISSION ACCOMPLISHMENTS', status: 'TARGETS CONFIRMED',
    description: 'Milestones that reflect technical curiosity, consistency and a willingness to contribute to developer communities.',
    details: [
      'Google Developer Groups On Campus Lead — 2026–2027; previously Management Lead — 2025–2026',
      'Google Solution Challenge 2025 — Top 100 National Teams; Bootcamp invitation',
      'FarAway Japan International Hackathon — Top 100 selection; contributed to a live user project',
      'Facilitated GenAI Study Jams and Google Cloud Arcade, training 250+ students',
      'Solved 200+ algorithmic problems on LeetCode',
    ],
  },
  {
    id: 'experience', code: 'AV-05', name: 'ALLIANCE FILES', role: 'Leadership & involvement', color: '#62b98b', symbol: '⬡', weapon: 'BLACK PANTHER // VIBRANIUM', effect: 'claw', fileLabel: 'WAKANDAN ALLIANCE // EXPERIENCE LOG', briefing: 'LEADERSHIP & SERVICE', status: 'ALLIANCE ACTIVE',
    description: 'Community leadership and collaborative work alongside academic and technical development.',
    details: [
      'United IT & CAD Divisions — Cloud & Network Security Intern (Jun 2023 – Jul 2023)',
      'Explored Firebase integration for application authentication and backend connectivity',
      'Studied networking protocols and encryption techniques for secure application communication',
      'Stack Queue Education — Data Analytics Intern (Jul 2021 – Jul 2022)',
      'Created Power BI dashboards and performed SQL-based data cleaning, transformation and modelling',
    ],
  },
  {
    id: 'contact', code: 'AV-06', name: 'OPEN CHANNEL', role: 'Contact & profiles', color: '#e5e7eb', symbol: '⌁', weapon: 'THANOS // INFINITY GAUNTLET', effect: 'snap', fileLabel: 'AVENGERS COMMS // CONTACT DIRECTORY', briefing: 'ESTABLISH CONNECTION', status: 'CHANNEL OPEN',
    description: 'Open to connecting about software engineering opportunities, internships, collaborations and interesting technical problems.',
    details: [
      'LinkedIn — professional profile',
      'GitHub — code and project repositories',
      'LeetCode — problem-solving profile',
      'Email — tharrunyavaisnavi@gmail.com',
    ],
  },
];


const projectFiles = [
 {id:'devflow',name:'DEVFLOW AI',classification:'DEVELOPER COLLABORATION PLATFORM',summary:'An AI-powered developer workspace that combines project execution, API tooling, monitoring, webhooks and GitHub workflows.',stack:['Java 21','Spring Boot','PostgreSQL 17','React 19','TypeScript','Docker'],capabilities:['Workspaces, projects and Kanban task management','JWT authentication, refresh-token rotation and RBAC','API collections, environments and request history','SSRF protection, encrypted secrets and signed webhooks','GitHub integration and AI debugging assistant'],status:'PUBLIC REPOSITORY',url:'https://github.com/Hopefoundations/DevFlow-Ai'},
 {id:'foodos',name:'FOODOS',classification:'MULTI-PORTAL FOOD DELIVERY PLATFORM',summary:'A food delivery product organized around customer, restaurant-partner, delivery-partner and admin experiences. The repository README identifies parts of the frontend as prototype/mock-data flows and describes backend work as evolving; portfolio copy therefore distinguishes product scope from verified implementation.',stack:['React','Vite','Python','FastAPI','PostgreSQL','React Native'],capabilities:['Customer, restaurant and delivery-partner portal experiences','Separate admin dashboard project','Repository includes backend and database migration work','Authentication and payment features should be described as in-progress until verified in the current code'],status:'PUBLIC REPOSITORY',url:'https://github.com/Hopefoundations/Foodos'}
];

const skillGroups = [
 {name:'PROGRAMMING',skills:['Java','Python','JavaScript','TypeScript','C']},
 {name:'BACKEND',skills:['Spring Boot','FastAPI','Node.js','Express.js','REST APIs']},
 {name:'FRONTEND',skills:['React.js','HTML','CSS']},
 {name:'DATA',skills:['PostgreSQL','MySQL','MongoDB','Firebase']},
 {name:'CLOUD & TOOLS',skills:['AWS','GCP','Azure','Docker','Git','GitHub','CI/CD']},
 {name:'FOUNDATIONS',skills:['OOP','DSA','JWT','RBAC','OAuth','API Security']}
];

function App() {
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<Mission | null>(null);
  const [fileOpen, setFileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [weaponEffect, setWeaponEffect] = useState('');
  const [expandedProject, setExpandedProject] = useState('devflow');
  const [skillFilter, setSkillFilter] = useState('ALL');
  const [missionQuery, setMissionQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const visibleMissions = useMemo(() => missions.filter(m => `${m.name} ${m.role} ${m.description}`.toLowerCase().includes(missionQuery.toLowerCase().trim())), [missionQuery]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(null);
        setFileOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const enter = () => { setEntered(true); setActive(null); setFileOpen(false); };
  const selectMission = (mission: Mission) => {
    setWeaponEffect(mission.effect);
    setFileOpen(false);
    setMenuOpen(false);
    window.setTimeout(() => setActive(mission), 360);
    window.setTimeout(() => setWeaponEffect(''), 760);
  };
  const triggerMissionEffect = (effect: string) => {
    setWeaponEffect(effect);
    window.setTimeout(() => setWeaponEffect(''), 760);
  };
  const goHome = () => { setEntered(false); setActive(null); setFileOpen(false); setMenuOpen(false); };
  const copyProfile = async () => {
    const profile = ['Tharrunya Vaisnavi P','Computer Science undergraduate | Backend & Software Engineering','K.S.R. Institute for Engineering and Technology | Expected Apr 2027 | CGPA 8.425/10','Email: tharrunyavaisnavi@gmail.com','LinkedIn: https://www.linkedin.com/in/tharrunya-vaisnavi-p/','GitHub: https://github.com/Hopefoundations','LeetCode: https://leetcode.com/u/t1pdFG9djV/'].join('\n');
    try { await navigator.clipboard.writeText(profile); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };

  return (
    <main className={`app-shell ${weaponEffect ? `weapon-${weaponEffect}` : ''}`}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      {weaponEffect && <div className={`weapon-scene ${weaponEffect}`} aria-hidden="true">
        <div className="scene-grid"/><div className="scene-ring ring-one"/><div className="scene-ring ring-two"/>
        <div className="scene-emblem">{weaponEffect === 'lightning' ? '⚡' : weaponEffect === 'shield' ? '◉' : weaponEffect === 'snap' ? '✦' : weaponEffect === 'claw' ? '〽' : weaponEffect === 'arrow' ? '➤' : '✧'}</div>
        <div className="scene-caption">{weaponEffect === 'repulsor' ? 'NANOTECH SYSTEMS // ONLINE' : weaponEffect === 'lightning' ? 'MJOLNIR // STORM CALL' : weaponEffect === 'shield' ? 'VIBRANIUM // DEFENSE MODE' : weaponEffect === 'snap' ? 'INFINITY PROTOCOL // ACTIVATED' : weaponEffect === 'claw' ? 'VIBRANIUM // PANTHER MODE' : 'TARGET ACQUIRED // RELEASE'}</div>
        <i className="scene-shard shard-a"/><i className="scene-shard shard-b"/><i className="scene-shard shard-c"/><i className="scene-shard shard-d"/>
      </div>}
      <header className="topbar">
        <button className="wordmark" onClick={goHome} aria-label="Return to opening">T<span>.</span></button>
        <div className="topbar-center"><span className="status-dot" /> STARK INDUSTRIES // SECURE NETWORK</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu size={19}/></button>
        <nav className={`top-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <button onClick={goHome}>HOME</button>
          <button onClick={enter}>MISSIONS</button>
          <a href="https://github.com/Hopefoundations" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={12}/></a>
        </nav>
      </header>

      {!entered ? (
        <section className="tower-screen">
          <div className="tower-grid" />
          <div className="tower-beam beam-a"/><div className="tower-beam beam-b"/>
          <div className="tower-art" aria-hidden="true">
            <div className="tower-halo"/><div className="tower-core"><div className="tower-spire"/><div className="tower-body"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="tower-base"/></div>
            <div className="arc-reactor"><Zap size={26}/></div>
          </div>
          <div className="hero-copy">
            <p className="hero-name">THARRUNYA VAISNAVI P <span>— ENGINEER IN TRAINING</span></p>
            <p className="eyebrow"><span/> INITIATIVE PROTOCOL // 001</p>
            <h1>THE FUTURE<br/><em>NEEDS</em> BUILDERS.</h1>
            <p className="hero-sub">STARK TOWER IS ONLINE. THE INITIATIVE IS YOURS TO EXPLORE.</p>
            <div className="hero-actions"><button className="primary-btn" onClick={enter}>ENTER THE INITIATIVE <ArrowUpRight size={16}/></button><span className="scroll-hint"><ArrowDown size={14}/> SELECT YOUR MISSION</span></div>
          </div>
          <div className="hero-footer"><span>THARRUNYA VAISNAVI P</span><span>SOFTWARE ENGINEERING // BACKEND</span><span>ANIME × HERO UNIVERSE</span></div>
        </section>
      ) : active ? (
        <section className="mission-detail" style={{'--mission': active.color} as React.CSSProperties}>
          <button className="back-btn" onClick={() => { setActive(null); setFileOpen(false); }}><ArrowLeft size={15}/> BACK TO MISSION CONTROL</button>
          <div className="detail-layout">
            <div>
              <p className="eyebrow"><span/> {active.code} // CLASSIFIED FILE</p>
              <div className="detail-symbol">{active.symbol}</div><button className="weapon-label interactive-lore" onClick={() => triggerMissionEffect(active.effect)} aria-label={`Activate ${active.weapon} visual effect`}><span className="weapon-pulse"/> SIGNATURE TECH // {active.weapon} <span className="lore-hint">↗ ACTIVATE</span></button>
              <h1>{active.name}</h1><p className="detail-role">{active.role}</p>
              <button className={`detail-stamp interactive-lore ${fileOpen ? 'is-open' : ''}`} onClick={() => { setFileOpen(v => !v); triggerMissionEffect(active.effect); }} aria-expanded={fileOpen} aria-controls="mission-file-content" aria-label={`${fileOpen ? 'Close' : 'Open'} ${active.fileLabel}`}><Shield size={15}/> {active.fileLabel} <span className="lore-hint">↗ {fileOpen ? 'CLOSE FILE' : 'OPEN FILE'}</span></button>
            </div>
            {fileOpen ? <div className="detail-panel file-reveal" id="mission-file-content" key={active.id}>
              <div className="panel-top"><span>{active.briefing}</span><span>{active.status}</span></div>
              <p className="detail-description">{active.description}</p>
              {active.id === 'projects' ? <div className="project-vault">
                <div className="vault-heading"><span>PROJECT DOSSIERS</span><span>03 FILES</span></div>
                {projectFiles.map((project,index)=><article className={`project-dossier ${expandedProject===project.id?'expanded':''}`} key={project.id}>
                  <button className="dossier-trigger" onClick={()=>setExpandedProject(expandedProject===project.id?'':project.id)} aria-expanded={expandedProject===project.id}>
                    <span className="dossier-number">0{index+1}</span><span className="dossier-title"><strong>{project.name}</strong><small>{project.classification}</small></span><span className="dossier-status">{project.status}</span><span className="dossier-toggle">{expandedProject===project.id?'−':'+'}</span>
                  </button>
                  {expandedProject===project.id&&<div className="dossier-content"><p>{project.summary}</p><div className="tech-stack">{project.stack.map(t=><span key={t}>{t}</span>)}</div><ul>{project.capabilities.map(x=><li key={x}>{x}</li>)}</ul>{project.url&&<a className="repo-link" href={project.url} target="_blank" rel="noreferrer">OPEN GITHUB REPOSITORY <ExternalLink size={13}/></a>}</div>}
                </article>)}
                <p className="vault-footnote"><Sparkles size={14}/> Open the linked repositories for source code, setup instructions and current implementation details.</p>
              </div> : active.id === 'arsenal' ? <div className="skill-vault">
                <div className="vault-heading"><span>TECHNICAL ARSENAL</span><span>FILTER BY DOMAIN</span></div>
                <div className="skill-filters">{['ALL',...skillGroups.map(g=>g.name)].map(f=><button key={f} className={skillFilter===f?'selected':''} onClick={()=>setSkillFilter(f)}>{f==='DEVOPS & TOOLS'?'TOOLS':f}</button>)}</div>
                <div className="skill-groups">{skillGroups.filter(g=>skillFilter==='ALL'||g.name===skillFilter).map(g=><div className="skill-group" key={g.name}><h3>{g.name}</h3><div>{g.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>)}</div>
                <div className="skill-note"><Code2 size={15}/> Skills reflect hands-on learning and project experience; proficiency varies by technology.</div>
              </div> : <div className="detail-list">{active.details.map((item,i)=><div className="detail-item" key={item}><span>0{i+1}</span>{item}</div>)}</div>}
              {active.id === 'achievements' && <div className="skill-note"><Award size={15}/> Recognition and counts are presented as supplied; supporting links can be added.</div>}
              {active.id === 'experience' && <div className="skill-note"><BriefcaseBusiness size={15}/> This section currently highlights campus leadership rather than claiming formal employment.</div>}
              {active.id === 'contact' && <div className="contact-actions">
                <a href="/Tharrunya-Vaisnavi-Resume.pdf" target="_blank" rel="noreferrer"><BriefcaseBusiness size={16}/> Resume PDF <ArrowUpRight size={12}/></a>
                <a href="mailto:tharrunyavaisnavi@gmail.com"><Mail size={16}/> Email <ArrowUpRight size={12}/></a>
                <a href="https://www.linkedin.com/in/tharrunya-vaisnavi-p/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={12}/></a>
                <a href="https://github.com/Hopefoundations" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={12}/></a>
                <a href="https://leetcode.com/u/t1pdFG9djV/" target="_blank" rel="noreferrer"><Target size={16}/> LeetCode <ArrowUpRight size={12}/></a>
                <button onClick={copyProfile}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'COPIED' : 'COPY PROFILE DETAILS'}</button>
              </div>}
            </div> : <div className="file-locked-panel" aria-live="polite"><div className="locked-seal"><Shield size={28}/></div><p className="locked-kicker">SECURE ARCHIVE // {active.code}</p><h2>FILE SEALED</h2><p>Personnel data is encrypted. Select <strong>OPEN FILE</strong> to reveal this mission dossier.</p><span className="locked-status"><i/> AWAITING AUTHORIZATION</span></div>}
          </div>
        </section>
      ) : (
        <section className="mission-control">
          <div className="section-heading"><div><p className="eyebrow"><span/> STARK TOWER // COMMAND DECK</p><h1>SELECT YOUR<br/><em>MISSION.</em></h1><p className="section-sub">Choose a file to explore the engineer behind the initiative.</p></div><div className="shield-mark"><Shield size={38}/><span>AV<br/>INIT</span></div></div>
          <label className="mission-search"><Search size={16}/><input value={missionQuery} onChange={e=>setMissionQuery(e.target.value)} placeholder="Search mission files..." aria-label="Search mission files"/>{missionQuery && <button onClick={()=>setMissionQuery('')} aria-label="Clear search">CLEAR</button>}</label>
          <div className="mission-grid">{visibleMissions.map((mission, i) => <button className="mission-card" key={mission.id} onClick={() => selectMission(mission)} style={{'--mission': mission.color} as React.CSSProperties}>
            <div className="card-top"><span>{mission.code}</span><ArrowUpRight size={17}/></div><div className="card-symbol">{mission.symbol}</div><div className="card-weapon">{mission.weapon}</div>
            <div className="card-bottom"><span>{mission.role}</span><strong>{mission.name}</strong></div><div className="card-index">0{i+1}</div>
          </button>)}</div>
          {visibleMissions.length===0 && <p className="no-missions">NO MATCHING FILES. TRY ANOTHER SEARCH.</p>}
          <div className="control-footer"><span><span className="status-dot"/> ALL SYSTEMS OPERATIONAL</span><span>{visibleMissions.length} FILES AVAILABLE</span></div>
        </section>
      )}
      <footer className="site-footer"><span>© {new Date().getFullYear()} THARRU</span><span>BUILT WITH CURIOSITY & CODE</span><span><Cpu size={12}/> ENGINEERED FOR WHAT'S NEXT</span></footer>
    </main>
  );
}

export default App;

