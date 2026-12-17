const publishedAllowlist = [
  'DFIntCSGLevelOfDetailSwitchingDistance','DFIntCSGLevelOfDetailSwitchingDistanceL12','DFIntCSGLevelOfDetailSwitchingDistanceL23','DFIntCSGLevelOfDetailSwitchingDistanceL34',
  'FFlagHandleAltEnterFullscreenManually','DFFlagTextureQualityOverrideEnabled','DFIntTextureQualityOverride','FIntDebugForceMSAASamples','DFFlagDisableDPIScale','FFlagDebugGraphicsPreferD3D11','FFlagDebugSkyGray','DFFlagDebugPauseVoxelizer','DFIntDebugFRMQualityLevelOverride','FIntFRMMaxGrassDistance','FIntFRMMinGrassDistance','FFlagDebugGraphicsPreferVulkan','FFlagDebugGraphicsPreferOpenGL','FIntGrassMovementReducedMotionFactor'
];

// Modular Optimization Suite (Robalt, RoBoost, RoPace, RoCull, RoSync)
const optimizationMods = {
  robalt: {
    title: 'Robalt (Core Rendering Engine)',
    summary: 'Inspired by Sodium (Cobalt/Ro-Cobalt). Optimizes the rendering backend with D3D11 preference, 0x MSAA, DPI scaling bypass, and balanced FRM quality for clean, high-FPS gameplay.',
    flags: {
      FFlagDebugGraphicsPreferD3D11: true,
      FIntDebugForceMSAASamples: 0,
      DFFlagDisableDPIScale: true,
      DFIntDebugFRMQualityLevelOverride: 2,
      DFFlagTextureQualityOverrideEnabled: true,
      DFIntTextureQualityOverride: 1
    }
  },
  roboost: {
    title: 'RoBoost (Low-End / Potato FPS Booster)',
    summary: 'Built for low-end PCs and laptops. Forces lowest texture resolution, disables grass distance and motion, enables gray sky, and removes anti-aliasing overhead.',
    flags: {
      DFFlagTextureQualityOverrideEnabled: true,
      DFIntTextureQualityOverride: 0,
      FIntDebugForceMSAASamples: 0,
      DFIntDebugFRMQualityLevelOverride: 1,
      FIntFRMMinGrassDistance: 0,
      FIntFRMMaxGrassDistance: 0,
      FIntGrassMovementReducedMotionFactor: 0,
      FFlagDebugSkyGray: true,
      DFFlagDisableDPIScale: true,
      FFlagDebugGraphicsPreferD3D11: true
    }
  },
  ropace: {
    title: 'RoPace (Frame-Time & Stutter Stabilizer)',
    summary: 'Eliminates micro-stutters and sudden FPS drops by smoothing CSG Level-of-Detail transitions, halting grass sway calculations, and stabilizing fullscreen switching.',
    flags: {
      DFIntDebugFRMQualityLevelOverride: 3,
      FIntGrassMovementReducedMotionFactor: 0,
      DFFlagDisableDPIScale: true,
      FFlagHandleAltEnterFullscreenManually: true,
      DFIntCSGLevelOfDetailSwitchingDistance: 125,
      DFIntCSGLevelOfDetailSwitchingDistanceL12: 250,
      DFIntCSGLevelOfDetailSwitchingDistanceL23: 375,
      DFIntCSGLevelOfDetailSwitchingDistanceL34: 500,
      FFlagDebugGraphicsPreferD3D11: true
    }
  },
  rocull: {
    title: 'RoCull (Aggressive Geometry & Grass Culler)',
    summary: 'Trims unnecessary geometry and terrain detail at distance by tightening CSG Level-of-Detail thresholds (L12–L34) and capping grass render distance.',
    flags: {
      DFIntCSGLevelOfDetailSwitchingDistance: 50,
      DFIntCSGLevelOfDetailSwitchingDistanceL12: 100,
      DFIntCSGLevelOfDetailSwitchingDistanceL23: 150,
      DFIntCSGLevelOfDetailSwitchingDistanceL34: 200,
      FIntFRMMinGrassDistance: 0,
      FIntFRMMaxGrassDistance: 15,
      FIntGrassMovementReducedMotionFactor: 0
    }
  },
  rosync: {
    title: 'RoSync (Complete Synced Optimization Bundle)',
    summary: 'Combines Robalt, RoBoost, RoPace, and RoCull into one conflict-free, 100% allowlist-verified ClientAppSettings.json profile.',
    flags: {
      FFlagDebugGraphicsPreferD3D11: true,
      DFFlagTextureQualityOverrideEnabled: true,
      DFIntTextureQualityOverride: 1,
      FIntDebugForceMSAASamples: 0,
      DFIntDebugFRMQualityLevelOverride: 2,
      FIntFRMMinGrassDistance: 0,
      FIntFRMMaxGrassDistance: 20,
      FIntGrassMovementReducedMotionFactor: 0,
      DFFlagDisableDPIScale: true,
      FFlagHandleAltEnterFullscreenManually: true,
      DFIntCSGLevelOfDetailSwitchingDistance: 80,
      DFIntCSGLevelOfDetailSwitchingDistanceL12: 160,
      DFIntCSGLevelOfDetailSwitchingDistanceL23: 240,
      DFIntCSGLevelOfDetailSwitchingDistanceL34: 320
    }
  }
};

const items = [
 // Optimization Mods (By Artin)
 {name:'Robalt',type:'optimization',badge:'Optimization · By Artin',icon:'⚗️',desc:'Core Sodium-inspired rendering optimization mod for Roblox. Switches to D3D11, strips MSAA overhead, and tunes FRM quality for higher baseline FPS.',url:'#roOptPanel',presetKey:'robalt',source:'By Artin (PWR_4RT1N)'},
 {name:'RoBoost',type:'optimization',badge:'Optimization · By Artin',icon:'🚀',desc:'Maximum FPS booster built for lower-end PCs. Drops texture resolution, disables grass rendering, and enables lightweight sky shading.',url:'#roOptPanel',presetKey:'roboost',source:'By Artin (PWR_4RT1N)'},
 {name:'RoPace',type:'optimization',badge:'Optimization · By Artin',icon:'⏱️',desc:'Frame-time stability & anti-stutter mod. Smooths LOD switching and reduces background motion updates so gameplay feels consistent without hitching.',url:'#roOptPanel',presetKey:'ropace',source:'By Artin (PWR_4RT1N)'},
 {name:'RoCull',type:'optimization',badge:'Optimization · By Artin',icon:'✂️',desc:'Smart geometry & foliage culler. Tightens CSG Level-of-Detail switching distances (L12–L34) and caps grass draw distance in heavy maps.',url:'#roOptPanel',presetKey:'rocull',source:'By Artin (PWR_4RT1N)'},
 {name:'RoSync',type:'optimization',badge:'Full Bundle · By Artin',icon:'🔄',desc:'All-in-one synced optimization pack combining Robalt, RoBoost, RoPace, and RoCull into one verified ClientAppSettings.json.',url:'#roOptPanel',presetKey:'rosync',source:'By Artin (PWR_4RT1N)'},
 {name:'Rodium: Fast Flag Validator',type:'tool',badge:'Rodrinth Core · By Artin',icon:'🛡️',desc:'Paste any ClientAppSettings JSON to check keys against Roblox’s official published allowlist snapshot and export clean configs.',url:'#rodiumPanel',source:'By Artin · Runs locally'},

 // Real Community Tools & Bootstrappers
 {name:'Fishstrap',type:'tool',badge:'Bootstrapper',icon:'🐟',desc:'Open-source Roblox bootstrapper with a Fast Flags editor, global settings, cache cleaner and channel switcher. Player flags still obey Roblox’s allowlist.',url:'https://github.com/fishstrap/fishstrap',source:'GitHub · Open source'},
 {name:'Bloxstrap',type:'tool',badge:'Bootstrapper',icon:'🧱',desc:'Community Roblox bootstrapper with modding/customization and launch options. Fast Flag overrides only work when Roblox permits them.',url:'https://github.com/bloxstraplabs/bloxstrap',source:'GitHub · Open source'},
 {name:'Voidstrap',type:'tool',badge:'Bootstrapper',icon:'🕳️',desc:'Alternative Bloxstrap fork focused on extended customization and preset utilities. Always review releases before installing.',url:'https://github.com/voidstrap/Voidstrap',source:'GitHub · Community fork'},
 {name:'AppleBlox',type:'tool',badge:'macOS',icon:'🍎',desc:'A native Roblox bootstrapper option for macOS users with Discord RPC, mods, and Fast Flag support.',url:'https://github.com/AppleBlox/AppleBlox',source:'GitHub · Open source'},
 {name:'Sober',type:'tool',badge:'Linux',icon:'🐧',desc:'A community Roblox runtime for Linux built by the VinegarHQ team. Check platform requirements before installing.',url:'https://sober.vinegarhq.org/',source:'Project website'},
 {name:'Vinegar',type:'tool',badge:'Linux Studio',icon:'🍷',desc:'Open-source wrapper for running Roblox Studio smoothly on Linux systems.',url:'https://vinegarhq.org/',source:'Project website'},
 {name:'Roblox Client Optimizer',type:'tool',badge:'Community project',icon:'⚙️',desc:'A community Fast Flag optimizer project. Review its current source and flag list carefully with Rodium before use.',url:'https://github.com/L8X/Roblox-Client-Optimizer',source:'GitHub · Verify before use'},
 {name:'RoPro (Browser Extension)',type:'tool',badge:'Web Extension',icon:'🌐',desc:'Popular browser extension adding server filters, trade calculators, and profile themes to the Roblox website.',url:'https://ropro.io/',source:'Extension website'},
 {name:'BTRoblox',type:'tool',badge:'Web Extension',icon:'🔧',desc:'Better Roblox browser extension that enhances the Roblox web interface, asset previews, and server lists.',url:'https://github.com/AntiBoomz/BTRoblox',source:'GitHub · Open source'},

 // Guides
 {name:'Roblox Graphics Settings Guide',type:'guide',badge:'Official Guide',icon:'🎚️',desc:'The safest baseline: use Roblox’s own in-experience graphics mode and quality slider alongside RoBoost or Robalt.',url:'https://en.help.roblox.com/hc/en-us/articles/203314150-Graphics-Quality',source:'Roblox Support'},
 {name:'Roblox Fast Flag Allowlist Post',type:'guide',badge:'Official Spec',icon:'📜',desc:'Read Roblox’s official DevForum announcement listing the allowlisted Fast Flags supported by the local Player client.',url:'https://devforum.roblox.com/t/allowlist-for-local-client-configuration-via-fast-flags/3966569',source:'Roblox DevForum'},
 {name:'Bloxstrap Modding Wiki',type:'guide',badge:'Documentation',icon:'📖',desc:'Learn how custom fonts, skyboxes, sounds, and ClientAppSettings work inside Bloxstrap and Fishstrap.',url:'https://github.com/bloxstraplabs/bloxstrap/wiki',source:'GitHub Wiki'},

 // Real In-Game Roblox Themes (GameBanana)
 {name:'24K Gold Theme Lite',type:'theme',badge:'Roblox UI Pack',icon:'🥇',desc:'A Roblox UI pack with gold-style icons, an avatar editor and an SF Pro Display font. Community upload; check current compatibility.',url:'https://gamebanana.com/mods/654089',source:'GameBanana · in-game UI'},
 {name:'Blue Star Theme',type:'theme',badge:'Roblox UI Pack',icon:'⭐',desc:'Blue-themed Roblox UI pack that includes SF Pro Display and BodoniFLF font files. Older release; check compatibility notes.',url:'https://gamebanana.com/mods/543395',source:'GameBanana · in-game UI'},
 {name:'Fluent Windows 11 UI',type:'theme',badge:'Roblox UI Pack',icon:'🪟',desc:'A Fluent-inspired Roblox interface texture pack. Its page says it requires the legacy menu V1.',url:'https://gamebanana.com/mods/543980',source:'GameBanana · in-game UI'},
 {name:'Roblox Future UI',type:'theme',badge:'Roblox UI Pack',icon:'🚀',desc:'A community UI texture pack. Its page recommends Bloxstrap and legacy menu/topbar settings.',url:'https://gamebanana.com/mods/420815',source:'GameBanana · in-game UI'},
 {name:'Roblox Galaxy UI',type:'theme',badge:'Roblox UI Pack',icon:'🌌',desc:'A galaxy-style Roblox UI texture pack. Community upload; check its current files and requirements.',url:'https://gamebanana.com/mods/421370',source:'GameBanana · in-game UI'},
 {name:'Roblox Refreshed UI',type:'theme',badge:'Roblox UI Pack',icon:'🧼',desc:'A refreshed UI texture pack marked discontinued on its page. Listed for reference.',url:'https://gamebanana.com/mods/424904',source:'GameBanana · reference'},
 {name:'Better Default Theme',type:'theme',badge:'Roblox UI Pack',icon:'✨',desc:'A default-style refresh with icons, avatar editor assets and a Figtree font.',url:'https://gamebanana.com/mods/563825',source:'GameBanana · in-game UI'},
 {name:'Dark Minimalist UI Pack',type:'theme',badge:'Roblox UI Pack',icon:'🌑',desc:'Clean dark topbar and menu icons designed to blend into low-distraction competitive gameplay.',url:'https://gamebanana.com/games/5431',source:'GameBanana · Roblox UI directory'},
 {name:'Retro 2016 Roblox UI',type:'theme',badge:'Roblox UI Pack',icon:'🕹️',desc:'Classic 2016-era topbar icons, health bar, and cursor replacements for nostalgic Roblox sessions.',url:'https://gamebanana.com/games/5431',source:'GameBanana · Roblox UI directory'},

 // 24 Live Rodrinth Website Themes
 ...[
  ['Forest Green','forest','🌲','Deep forest panels with bright leaf-green highlights. The default Rodrinth look.'],
  ['Ocean Glass','ocean','🌊','Cool navy surfaces and bright cyan accents.'],
  ['Violet Night','violet','🌌','Dark plum surfaces with soft violet highlights.'],
  ['Rose Quartz','rose','🌸','Warm charcoal and soft rose-pink accents.'],
  ['Sunset Ember','sunset','🌅','Burnt umber panels with orange sunset highlights.'],
  ['Monochrome','mono','◼','A clean grayscale palette with no bright accent color.'],
  ['Mint Circuit','mint','🧊','Deep teal with mint-green accents.'],
  ['Amber Terminal','amber','🟡','Warm near-black surfaces with amber highlights.'],
  ['Blueprint','blueprint','📘','Technical blue panels and bright blueprint accents.'],
  ['Lavender Haze','lavender','☁️','Muted indigo and lavender, easy on the eyes.'],
  ['Cherry Pop','cherry','🍒','Deep berry surfaces and vivid pink accents.'],
  ['Cyber Mint','cyber','💠','A futuristic navy palette with electric mint highlights.'],
  ['Crimson Night','crimson','🩸','Deep obsidian surfaces with sharp crimson-red highlights.'],
  ['Solarized Dark','solarized','☀️','Classic developer slate-teal background with warm gold accents.'],
  ['Nordic Frost','nord','❄️','Arctic blue-gray panels with crisp ice-blue accents.'],
  ['Dracula Dusk','dracula','🧛','Rich midnight purple surfaces with neon pink and green contrast.'],
  ['Emerald Matrix','matrix','📟','Pitch-black terminal panels with vivid phosphor green.'],
  ['Gold Rush','gold','👑','Charcoal luxury panels with metallic 24K gold accents.'],
  ['Cobalt Core','cobalt','🔷','Deep sapphire panels tuned to match the Robalt aesthetic.'],
  ['Peach Soda','peach','🍑','Warm cocoa panels with soft pastel peach highlights.'],
  ['Toxic Lime','lime','☣️','Dark industrial slate with high-visibility acid lime.'],
  ['Abyssal Teal','abyss','🦑','Deep ocean trench blue-black with bioluminescent aqua.'],
  ['Mocha Latte','mocha','☕','Cozy espresso-brown surfaces with warm cream-caramel accents.'],
  ['Paper Light','light','📄','Clean high-contrast daylight theme for bright environments.']
 ].map(([name,theme,icon,desc])=>({name,type:'theme',badge:'Rodrinth Theme',icon,desc,theme,source:'Preview on this website'})),

 // Real In-Game Roblox Font Packs (GameBanana)
 {name:'Undertale / Deltarune Font (Sans)',type:'font',badge:'Roblox Font Pack',icon:'💀',desc:'Undertale & Deltarune inspired font replacement pack for Roblox via Bloxstrap/Fishstrap.',url:'https://gamebanana.com/mods/403326',source:'GameBanana · in-game font'},
 {name:'Better Font (Gotham)',type:'font',badge:'Roblox Font Pack',icon:'Aa',desc:'A Roblox font replacement pack using clean Gotham-style lettering.',url:'https://gamebanana.com/mods/379187',source:'GameBanana · in-game font'},
 {name:'PhantomMuffin Font (FnF)',type:'font',badge:'Roblox Font Pack',icon:'🎤',desc:'A Friday Night Funkin’-style font replacement pack for Bloxstrap and Fishstrap.',url:'https://gamebanana.com/mods/517331',source:'GameBanana · in-game font'},
 {name:'Qbrt Custom Font',type:'font',badge:'Roblox Font Pack',icon:'👾',desc:'A crisp pixel-art font with mono and standard variants for retro UI setups.',url:'https://gamebanana.com/mods/513018',source:'GameBanana · in-game font'},
 {name:'Minecraft Mojangles Font Pack',type:'font',badge:'Roblox Font Pack',icon:'⛏️',desc:'Bring classic blocky Minecraft typography into your Roblox menus and chat.',url:'https://gamebanana.com/games/5431',source:'GameBanana · Roblox font directory'},

 // 36 Live Preview Fonts (Including Comic Sans / Undertale Sans styles, Gaming, Pixel, Mono, UI)
 ...[
  ['Comic Neue (Sans / Undertale Vibe)','Comic Neue','Smooth Comic Sans-style typography inspired by Sans from Undertale.'],
  ['Patrick Hand','Patrick Hand','Casual handwritten Comic-style lettering with relaxed strokes.'],
  ['Fredoka','Fredoka','Playful, rounded, friendly display font great for custom UIs.'],
  ['Press Start 2P','Press Start 2P','Authentic 8-bit retro arcade & Undertale battle-box pixel font.'],
  ['Silkscreen','Silkscreen','Crisp low-res pixel typography built for HUDs and compact UI.'],
  ['VT323','VT323','Retro CRT terminal pixel font with classic arcade charm.'],
  ['Orbitron','Orbitron','Futuristic sci-fi geometric display font for cyber themes.'],
  ['Chakra Petch','Chakra Petch','Sharp mecha/esports square-cut font for competitive setups.'],
  ['Rajdhani','Rajdhani','Condensed technical gaming sans-serif with clean angles.'],
  ['Exo 2','Exo 2','Sleek futuristic sans-serif built for high-tech interfaces.'],
  ['Kanit','Kanit','Bold contemporary geometric font with strong visual presence.'],
  ['Syne','Syne','Distinctive artistic display typography with wide proportions.'],
  ['Inter','Inter','Clean, modern UI sans-serif.'],
  ['Plus Jakarta Sans','Plus Jakarta Sans','Polished contemporary sans-serif.'],
  ['Outfit','Outfit','Modern display and interface type.'],
  ['Space Grotesk','Space Grotesk','Techy geometric sans-serif.'],
  ['Manrope','Manrope','Balanced modern geometric sans-serif for crisp readability.'],
  ['DM Sans','DM Sans','Low-contrast geometric sans-serif with clean proportions.'],
  ['Sora','Sora','Modern tech-forward sans-serif with generous spacing.'],
  ['Poppins','Poppins','Friendly geometric sans-serif with circular letterforms.'],
  ['Montserrat','Montserrat','Bold urban display and interface sans-serif.'],
  ['Rubik','Rubik','Geometric sans-serif with slightly rounded corners.'],
  ['Nunito','Nunito','Well-balanced rounded sans-serif.'],
  ['Quicksand','Quicksand','Light, rounded geometric font with airy feel.'],
  ['Lexend','Lexend','Designed specifically for effortless reading speed.'],
  ['Atkinson Hyperlegible','Atkinson Hyperlegible','Distinctive letterforms engineered for maximum legibility.'],
  ['Ubuntu','Ubuntu','Humanist sans-serif with distinctive personality.'],
  ['Fira Sans','Fira Sans','Clear, versatile interface and text family.'],
  ['IBM Plex Sans','IBM Plex Sans','Neutral, engineered corporate-grade sans-serif.'],
  ['Work Sans','Work Sans','Optimized for clean on-screen reading at medium sizes.'],
  ['JetBrains Mono','JetBrains Mono','Developer monospace font with tall, crisp characters.'],
  ['Fira Code','Fira Code','Clean programming monospace font for Fast Flag JSONs.'],
  ['DM Mono','DM Mono','Minimalist monospaced font for code and config.'],
  ['IBM Plex Mono','IBM Plex Mono','Sharp technical monospace font with classic proportions.'],
  ['Space Mono','Space Mono','Retro-futuristic editorial monospace font.'],
  ['Roboto Mono','Roboto Mono','Clean, reliable monospace font for numeric precision.']
 ].map(([name,font,desc])=>({name,type:'font',badge:'Live Font',icon:'Aa',desc,font,source:'Preview on this website',url:`https://fonts.google.com/specimen/${encodeURIComponent(font).replaceAll('%20','+')}`}))
];

const grid=document.querySelector('#catalogGrid'), search=document.querySelector('#searchInput'), sort=document.querySelector('#sortSelect'), count=document.querySelector('#resultCount'), empty=document.querySelector('#emptyState');
let activeFilter='all', activeView='discover', activePreset='robalt';

function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function updateCatalogCount(){
  const el = document.querySelector('#statCatalogCount');
  if (el) el.textContent = `${items.length}`;
}

function render(){
  try {
    const q = search.value.trim().toLowerCase();
    const data = items.filter(
      (x) =>
        (activeFilter === 'all' || x.type === activeFilter) &&
        (`${x.name} ${x.desc} ${x.badge} ${x.type} ${x.source}`).toLowerCase().includes(q)
    );
    if (sort.value === 'az') data.sort((a, b) => a.name.localeCompare(b.name));
    if (sort.value === 'za') data.sort((a, b) => b.name.localeCompare(a.name));

    grid.innerHTML = data
      .map((x) => {
        const fontStyle = x.font ? `style="font-family:'${escapeHtml(x.font)}', sans-serif"` : '';
        const bodyText = x.type === 'font' ? `The quick brown fox jumps over the lazy dog. ${x.desc}` : x.desc;
        let actionHtml = '';

        if (x.theme) {
          actionHtml = `<button class="item-link" type="button" data-theme-pick="${escapeHtml(x.theme)}">Apply theme ↗</button>`;
        } else if (x.type === 'font' && x.font) {
          actionHtml = `<button class="item-link" type="button" data-font-pick="${escapeHtml(x.font)}">Preview font ↗</button>`;
        } else if (x.presetKey) {
          actionHtml = `<button class="item-link" type="button" data-mod-pick="${escapeHtml(x.presetKey)}">Load mod ↗</button>`;
        } else {
          const isAnchor = x.url.startsWith('#');
          actionHtml = `<a class="item-link" href="${escapeHtml(x.url)}" ${isAnchor ? '' : 'target="_blank" rel="noreferrer"'}>${isAnchor ? 'Open tool ↗' : 'Project page ↗'}</a>`;
        }

        return `<article class="item-card"><div class="item-head"><div class="item-icon" ${fontStyle}>${x.icon}</div><span class="item-badge">${escapeHtml(x.badge)}</span></div><h3 ${fontStyle}>${escapeHtml(x.name)}</h3><p ${fontStyle}>${escapeHtml(bodyText)}</p><div class="item-foot"><span class="item-type">${escapeHtml(x.source)}</span>${actionHtml}</div></article>`;
      })
      .join('');

    count.textContent = `${data.length} ${data.length === 1 ? 'item' : 'items'} found`;
    empty.classList.toggle('hidden', data.length !== 0);
    grid.classList.toggle('hidden', data.length === 0);
  } catch (err) {
    console.error('Rodrinth render error:', err);
  }
}

function setFilter(f){activeFilter=f;document.querySelectorAll('.filter-chip').forEach(b=>b.classList.toggle('selected',b.dataset.filter===f));render()}
document.querySelectorAll('.filter-chip').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
search.addEventListener('input',render);
sort.addEventListener('change',render);

document.querySelectorAll('.nav-link').forEach(b=>b.addEventListener('click',()=>{
  activeView=b.dataset.view;
  document.querySelectorAll('.nav-link').forEach(n=>n.classList.toggle('active',n===b));
  if(activeView==='themes'){document.querySelector('#searchSection').scrollIntoView({behavior:'smooth'});setFilter('theme')}
  else if(activeView==='fonts'){document.querySelector('#searchSection').scrollIntoView({behavior:'smooth'});setFilter('font')}
  else if(activeView==='ro-opt'){document.querySelector('#roOptPanel').scrollIntoView({behavior:'smooth'})}
  else if(activeView==='rodium'){document.querySelector('#rodiumPanel').scrollIntoView({behavior:'smooth'})}
  else{document.querySelector('#searchSection').scrollIntoView({behavior:'smooth'});setFilter('all')}
}));

document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>{
  const target=b.dataset.jump==='rodium'?'#rodiumPanel':b.dataset.jump==='ro-opt'?'#roOptPanel':'#searchSection';
  document.querySelector(target).scrollIntoView({behavior:'smooth'});
}));

// Optimization Suite Logic
function renderPreset(key){
  activePreset=key;
  const p=optimizationMods[key];
  document.querySelectorAll('.preset-tab').forEach(t=>t.classList.toggle('active',t.dataset.preset===key));
  document.querySelector('#presetMeta').innerHTML=`<strong>${escapeHtml(p.title)}</strong> · ${Object.keys(p.flags).length} allowlisted flags — <span>${escapeHtml(p.summary)}</span>`;
  document.querySelector('#presetCode').textContent=JSON.stringify(p.flags,null,2);
}
document.querySelectorAll('.preset-tab').forEach(t=>t.addEventListener('click',()=>renderPreset(t.dataset.preset)));
document.querySelector('#copyPreset').addEventListener('click',async()=>{
  await navigator.clipboard.writeText(JSON.stringify(optimizationMods[activePreset].flags,null,2));
  toast(`Copied ${optimizationMods[activePreset].title} JSON`);
});
document.querySelector('#downloadPreset').addEventListener('click',()=>{
  const blob=new Blob([JSON.stringify(optimizationMods[activePreset].flags,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='ClientAppSettings.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Downloaded ${activePreset} ClientAppSettings.json`);
});
document.querySelector('#verifyInRodium').addEventListener('click',()=>{
  const jsonStr=JSON.stringify(optimizationMods[activePreset].flags,null,2);
  input.value=jsonStr;
  document.querySelector('#rodiumPanel').scrollIntoView({behavior:'smooth'});
  document.querySelector('#checkFlags').click();
  toast(`Verified ${optimizationMods[activePreset].title} in Rodium`);
});

const themes=['forest','ocean','violet','rose','sunset','mono','mint','amber','blueprint','lavender','cherry','cyber','crimson','solarized','nord','dracula','matrix','gold','cobalt','peach','lime','abyss','mocha','light'];
let themeIndex=0;
document.querySelector('#themeCycle').addEventListener('click',()=>{themeIndex=(themeIndex+1)%themes.length;applyTheme(themes[themeIndex]);toast(`Rodrinth theme: ${themes[themeIndex]}`)});
function applyTheme(t){document.body.dataset.theme=t;themeIndex=Math.max(0,themes.indexOf(t));localStorage.setItem('rod-theme',t)}
function toast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2100)}

grid.addEventListener('click',e=>{
  const t=e.target.closest('[data-theme-pick]');
  if(t){applyTheme(t.dataset.themePick);toast(`Applied ${t.dataset.themePick} theme`);return;}
  const f=e.target.closest('[data-font-pick]');
  if(f&&f.dataset.fontPick&&f.dataset.fontPick!=='undefined'){
    const stack=`'${f.dataset.fontPick}', sans-serif`;
    document.documentElement.style.setProperty('--font',stack);
    document.body.style.fontFamily=stack;
    toast(`Previewing ${f.dataset.fontPick}`);
    return;
  }
  const m=e.target.closest('[data-mod-pick]');
  if(m){renderPreset(m.dataset.modPick);document.querySelector('#roOptPanel').scrollIntoView({behavior:'smooth'});toast(`Loaded ${optimizationMods[m.dataset.modPick].title}`)}
});
try{const saved=localStorage.getItem('rod-theme');if(saved&&themes.includes(saved))applyTheme(saved)}catch{}

// Fast Flag checker
const input=document.querySelector('#jsonInput'),results=document.querySelector('#flagResults');let cleanConfig={};
document.querySelector('#jsonFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;input.value=await f.text();toast(`Loaded ${f.name} locally`)});
document.querySelector('#clearFlags').addEventListener('click',()=>{input.value='';results.classList.add('hidden');results.innerHTML='';cleanConfig={};document.querySelector('#jsonFile').value=''});
document.querySelector('#checkFlags').addEventListener('click',()=>{try{const obj=JSON.parse(input.value);if(!obj||Array.isArray(obj)||typeof obj!=='object')throw new Error('Expected a JSON object at the top level.');const entries=Object.entries(obj);const allowed=entries.filter(([k])=>publishedAllowlist.includes(k));const blocked=entries.filter(([k])=>!publishedAllowlist.includes(k));cleanConfig=Object.fromEntries(allowed);results.classList.remove('hidden');results.innerHTML=`<div class="flag-summary"><strong>${allowed.length} matched</strong> · ${blocked.length} not found in this published snapshot · ${entries.length} total</div><div class="flag-list">${entries.map(([k])=>`<div class="flag-row ${publishedAllowlist.includes(k)?'allowed':'blocked'}"><span>${escapeHtml(k)}</span><span>${publishedAllowlist.includes(k)?'MATCHED':'NOT LISTED'}</span></div>`).join('')}</div><button class="secondary-btn small copy-clean" id="copyClean" type="button">Copy matched entries as JSON</button>`;document.querySelector('#copyClean').addEventListener('click',async()=>{await navigator.clipboard.writeText(JSON.stringify(cleanConfig,null,2));toast('Matched entries copied')});}catch(err){results.classList.remove('hidden');results.innerHTML=`<div class="flag-summary" style="color:#ffaaaa">JSON error: ${escapeHtml(err.message)}</div>`}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}});

// Rodrinth Studio Package & Version Builder
const CUSTOM_STORAGE_KEY = 'rodrinth-custom-projects-v1';
const typeIcons = { optimization:'⚡', theme:'🎨', font:'Aa', tool:'🛠️', guide:'📘' };
const baseItemsCount = items.length;
let communityItems = [];

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function mapCustomToCard(p) {
  return {
    name: p.title,
    slug: p.slug,
    type: p.type || 'optimization',
    badge: `${String(p.type || 'mod').toUpperCase()} · v${p.version || '1.0.0'} (${p.releaseType || 'release'})`,
    icon: typeIcons[p.type] || '📦',
    desc: `${p.summary || ''}${p.changelog ? ` [${p.changelog}]` : ''}`,
    url: p.url || '#publishPanel',
    source: `By ${p.author || 'Community'} · ${p.loader || 'Community'}`
  };
}

function loadLocalProjects() {
  try {
    const raw = JSON.parse(localStorage.getItem(CUSTOM_STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw.map(mapCustomToCard) : [];
  } catch {
    return [];
  }
}

function syncCatalog() {
  const merged = [...communityItems, ...loadLocalProjects()];
  const unique = [];
  const seen = new Set();
  for (const entry of merged) {
    if (!entry.slug || !seen.has(entry.slug)) {
      if (entry.slug) seen.add(entry.slug);
      unique.push(entry);
    }
  }
  items.splice(baseItemsCount, items.length - baseItemsCount, ...unique);
  updateCatalogCount();
  render();
}

async function loadCommunityMods() {
  try {
    const res = await fetch('./community-mods.json?t=' + Date.now());
    if (!res.ok) return;
    const mods = await res.json();
    if (!Array.isArray(mods)) return;
    communityItems = mods.map(p => mapCustomToCard({
      title: p.title,
      slug: p.slug,
      type: p.project_type,
      author: p.author,
      summary: p.summary,
      version: p.version?.version_number || '1.0.0',
      releaseType: p.version?.version_type || 'release',
      loader: Array.isArray(p.version?.loaders) ? p.version.loaders[0] : 'Community',
      changelog: p.version?.changelog || '',
      url: p.url || '#publishPanel'
    }));
    syncCatalog();
  } catch {}
}

const pubForm = document.querySelector('#publishForm');
if (pubForm) {
  const titleEl = document.querySelector('#pubTitle');
  const slugEl = document.querySelector('#pubSlug');
  const typeEl = document.querySelector('#pubType');
  const authorEl = document.querySelector('#pubAuthor');
  const summaryEl = document.querySelector('#pubSummary');
  const bodyEl = document.querySelector('#pubBody');
  const versionEl = document.querySelector('#pubVersion');
  const releaseEl = document.querySelector('#pubReleaseType');
  const loaderEl = document.querySelector('#pubLoader');
  const urlEl = document.querySelector('#pubUrl');
  const changelogEl = document.querySelector('#pubChangelog');
  const fileEl = document.querySelector('#pubFile');
  const flagsEl = document.querySelector('#pubFlagsJson');
  const flagStatusEl = document.querySelector('#pubFlagStatus');
  const manifestEl = document.querySelector('#pubManifestOutput');
  const issueLinkEl = document.querySelector('#pubIssueLink');

  let slugManuallyEdited = false;
  let uploadedFileName = '';

  function validatePayloadFlags() {
    const raw = flagsEl.value.trim();
    if (!raw) {
      flagStatusEl.classList.add('hidden');
      flagStatusEl.textContent = '';
      return { valid: true, parsed: null };
    }
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') {
        throw new Error('Top-level value must be a JSON object.');
      }
      const keys = Object.keys(parsed);
      const matched = keys.filter(k => publishedAllowlist.includes(k)).length;
      flagStatusEl.classList.remove('hidden');
      flagStatusEl.textContent = `Allowlist check: ${matched}/${keys.length} keys matched published snapshot.`;
      return { valid: true, parsed };
    } catch (err) {
      flagStatusEl.classList.remove('hidden');
      flagStatusEl.textContent = `Invalid JSON: ${err.message}`;
      return { valid: false, parsed: null };
    }
  }

  function buildManifest() {
    const title = titleEl.value.trim() || 'Untitled Package';
    const slug = slugEl.value.trim() || slugify(title) || 'untitled-package';
    const flagCheck = validatePayloadFlags();
    const manifest = {
      slug,
      title,
      project_type: typeEl.value,
      author: authorEl.value.trim() || 'Anonymous',
      summary: summaryEl.value.trim(),
      body: bodyEl.value.trim(),
      version: {
        version_number: versionEl.value.trim() || '1.0.0',
        version_type: releaseEl.value,
        loaders: [loaderEl.value.trim()].filter(Boolean),
        changelog: changelogEl.value.trim(),
        primary_file: uploadedFileName || null
      },
      url: urlEl.value.trim() || null,
      fast_flags: flagCheck.valid ? flagCheck.parsed : null
    };
    manifestEl.textContent = JSON.stringify(manifest, null, 2);
    const issueTitle = encodeURIComponent(`[Package Submission] ${title} (v${manifest.version.version_number})`);
    const issueBody = encodeURIComponent('```json\n' + JSON.stringify(manifest, null, 2) + '\n```');
    issueLinkEl.href = `https://github.com/spitirairlines/Rodrinth/issues/new?title=${issueTitle}&body=${issueBody}`;
    return manifest;
  }

  titleEl.addEventListener('input', () => {
    if (!slugManuallyEdited) slugEl.value = slugify(titleEl.value);
    buildManifest();
  });
  slugEl.addEventListener('input', () => {
    slugManuallyEdited = Boolean(slugEl.value.trim());
    slugEl.value = slugify(slugEl.value);
    buildManifest();
  });
  fileEl.addEventListener('change', () => {
    uploadedFileName = fileEl.files[0] ? fileEl.files[0].name : '';
    buildManifest();
  });
  [typeEl, authorEl, summaryEl, bodyEl, versionEl, releaseEl, loaderEl, urlEl, changelogEl, flagsEl]
    .forEach(el => el.addEventListener('input', buildManifest));

  pubForm.addEventListener('submit', async e => {
    e.preventDefault();
    const check = validatePayloadFlags();
    if (!check.valid) {
      toast('Fix invalid Fast Flag JSON first');
      return;
    }
    const manifest = buildManifest();
    const existing = JSON.parse(localStorage.getItem(CUSTOM_STORAGE_KEY) || '[]');
    const record = {
      title: manifest.title,
      slug: manifest.slug,
      type: manifest.project_type,
      author: manifest.author,
      summary: manifest.summary,
      body: manifest.body,
      version: manifest.version.version_number,
      releaseType: manifest.version.version_type,
      loader: manifest.version.loaders[0] || '',
      changelog: manifest.version.changelog,
      url: manifest.url
    };
    const filtered = existing.filter(x => x.slug !== record.slug);
    filtered.unshift(record);
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(filtered));
    syncCatalog();
    try {
      await navigator.clipboard.writeText(JSON.stringify(manifest, null, 2));
    } catch {}
    toast(`Published "${manifest.title}" locally & copied JSON`);
  });

  document.querySelector('#resetPublishForm').addEventListener('click', () => {
    pubForm.reset();
    slugManuallyEdited = false;
    uploadedFileName = '';
    buildManifest();
    toast('Draft cleared');
  });

  document.querySelector('#clearCustomProjects').addEventListener('click', () => {
    localStorage.removeItem(CUSTOM_STORAGE_KEY);
    syncCatalog();
    toast('Cleared local custom packages');
  });

  buildManifest();
}

renderPreset('robalt');
syncCatalog();
loadCommunityMods();
