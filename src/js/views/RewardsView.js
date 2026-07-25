// RewardsView.js
// Vista de Recompensas interactiva para Mi Ciudad Verde

window.renderRecompensas = function(container) {
  // Inicializar el audio por si acaso
  if (typeof initAudio === 'function') initAudio();

  // Asegurar consistencia de logros basada en lecciones completadas
  const completedLessons = Object.keys(store.user.lessonsProgress || {}).filter(id => store.user.lessonsProgress[id].completed);
  
  if (completedLessons.includes('1') && !store.user.badges.includes('badge_science')) {
    store.user.badges.push('badge_science');
  }
  if (completedLessons.includes('3') && !store.user.badges.includes('badge_water')) {
    store.user.badges.push('badge_water');
  }
  if (completedLessons.includes('5') && !store.user.badges.includes('badge_forest')) {
    store.user.badges.push('badge_forest');
  }
  store.saveProgress();

  // Economía Ecológica
  const starsCount = store.user.stars || 0;
  const leavesXP = starsCount * 12; // 12 XP por estrella
  const dropsCount = completedLessons.includes('3') ? 45 : 15; // Gotas de agua
  const recyclingPoints = store.user.badges.includes('badge_science') ? 80 : 20; // Símbolos de reciclaje
  const seedsCount = Math.floor(starsCount / 8) + 2; // Semillas para decorar la ciudad

  // Nivel y Progreso (Cada nivel son 200 estrellas)
  const currentStars = store.user.stars || 0;
  const level = Math.floor(currentStars / 100) + 1;
  const starsInLevel = currentStars % 100;
  const starsNeededForNext = 100;

  // Lista de insignias
  const insignias = [
    { id: 'badge_gardener', title: 'Pequeño Jardinero', desc: 'Completa la lección de retos verdes.', icon: '🌱', color: '#8BC34A' },
    { id: 'badge_science', title: 'Maestro del Reciclaje', desc: 'Completa la primera lección de reciclaje.', icon: '♻️', color: '#4CAF50' },
    { id: 'badge_water', title: 'Guardián del Agua', desc: 'Completa la lección de cuidado del agua.', icon: '💧', color: '#4FC3F7' },
    { id: 'badge_energy', title: 'Héroe de la Energía', desc: 'Responde correctamente preguntas de energía.', icon: '⚡', color: '#FFD54F' },
    { id: 'badge_forest', title: 'Protector del Bosque', desc: 'Completa la lección sobre árboles y naturaleza.', icon: '🌳', color: '#2e7d32' },
    { id: 'badge_nature', title: 'Amigo de la Naturaleza', desc: 'Interactúa con los animales del juego.', icon: '🐝', color: '#ff9800' },
    { id: 'badge_hero', title: 'Embajador Verde', desc: 'Consigue 5/5 respuestas correctas en el Quiz Ecológico.', icon: '🌎', color: '#0284c7' },
    { id: 'badge_seed', title: 'Semilla del Cambio', desc: 'Consigue tu primera estrella en el juego.', icon: '🌼', color: '#e91e63' }
  ];

  // Auto-desbloqueo de insignias básicas por estrellas/interacciones
  if (starsCount > 0 && !store.user.badges.includes('badge_seed')) {
    store.user.badges.push('badge_seed');
  }
  if (starsCount >= 15 && !store.user.badges.includes('badge_gardener')) {
    store.user.badges.push('badge_gardener');
  }
  if (starsCount >= 25 && !store.user.badges.includes('badge_nature')) {
    store.user.badges.push('badge_nature');
  }
  if (starsCount >= 30 && !store.user.badges.includes('badge_energy')) {
    store.user.badges.push('badge_energy');
  }
  store.saveProgress();

  const showBadgeDetails = (badge) => {
    const isUnlocked = store.user.badges.includes(badge.id);
    const modal = document.createElement('div');
    modal.className = 'overlay animate-pop-in';
    Object.assign(modal.style, {
      position: 'fixed', inset: '0', backgroundColor: 'rgba(15,23,42,0.7)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1100',
      backdropFilter: 'blur(6px)', padding: '20px'
    });

    modal.innerHTML = `
      <div style="background:white; border-radius:32px; padding:24px; max-width:340px; width:100%; text-align:center; box-shadow:0 20px 40px rgba(0,0,0,0.15); border:3px solid ${isUnlocked ? badge.color : '#cbd5e1'}; position:relative;">
        <span class="material-symbols-rounded" id="close-badge-modal" style="position:absolute; right:16px; top:16px; font-size:24px; color:#94a3b8; cursor:pointer; font-weight:bold;">close</span>
        <div style="width:96px; height:96px; background:${isUnlocked ? '#f8fafc' : '#f1f5f9'}; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:3.5rem; margin:16px auto; border: 4px solid ${isUnlocked ? badge.color : '#e2e8f0'}; filter: ${isUnlocked ? 'none' : 'grayscale(1)'};">
          ${badge.icon}
        </div>
        <h3 style="font-size:1.4rem; font-weight:900; color:#1e293b; margin-bottom:8px;">${badge.title}</h3>
        <p style="color:#64748b; font-size:0.9rem; font-weight:700; line-height:1.4; margin-bottom:20px;">${badge.desc}</p>
        <div style="background:${isUnlocked ? '#f0fdf4' : '#f8fafc'}; color:${isUnlocked ? '#166534' : '#64748b'}; padding:12px; border-radius:16px; font-weight:900; font-size:0.85rem;">
          ${isUnlocked ? '✅ ¡Insignia Desbloqueada!' : '🔒 Completa los requisitos para desbloquear'}
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('#close-badge-modal');
    closeBtn.onclick = () => {
      if (typeof playSound === 'function') playSound('pop');
      modal.remove();
    };
  };

  const openEcoChest = () => {
    // Si tienen menos de 10 estrellas, no pueden abrirlo
    if (starsCount < 10) {
      if (typeof playSound === 'function') playSound('error');
      alert('¡Sigue jugando! Necesitas al menos 10 estrellas ⭐ para abrir el Cofre Ecológico.');
      return;
    }

    if (typeof playSound === 'function') playSound('success');
    
    // Celebrar
    const modal = document.createElement('div');
    modal.className = 'overlay animate-pop-in';
    Object.assign(modal.style, {
      position: 'fixed', inset: '0', backgroundColor: 'rgba(15,23,42,0.8)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1100',
      backdropFilter: 'blur(8px)', padding: '20px'
    });

    modal.innerHTML = `
      <div style="background:white; border-radius:32px; padding:32px 24px; max-width:360px; width:100%; text-align:center; box-shadow:0 25px 50px rgba(0,0,0,0.2); border:4px solid #4CAF50; position:relative;">
        <h2 style="font-size:1.8rem; color:#1b5e20; font-weight:900; margin-bottom:8px;">🎁 ¡Cofre Abierto! 🎁</h2>
        <p style="color:#2e7d32; font-weight:800; font-size:0.95rem; margin-bottom:24px;">¡Tu esfuerzo por el planeta te ha recompensado!</p>
        
        <div style="font-size:5rem; animation: wobble 1s infinite; margin-bottom:16px;">✨🧥✨</div>
        
        <div style="background:#e8f5e9; border:2px solid #8bc34a; border-radius:24px; padding:16px; margin-bottom:24px;">
          <h4 style="font-size:1.1rem; color:#1b5e20; font-weight:900; margin:0 0 4px 0;">¡Traje Desbloqueado!</h4>
          <p style="font-size:0.85rem; color:#558b2f; font-weight:700; margin:0 0 12px 0;">Traje de Guardabosques 🌳</p>
          <span style="font-size:0.8rem; background:#4CAF50; color:white; padding:4px 12px; border-radius:99px; font-weight:800;">¡Úsalo en el creador de Avatar!</span>
        </div>

        <button class="btn-yellow" id="btn-chest-close" style="width:100%; border-radius:99px; font-size:1.1rem; font-weight:900; padding:14px 0;">¡Genial, gracias!</button>
      </div>
    `;
    document.body.appendChild(modal);

    // Añadir el badge de guardabosques si no lo tiene
    if (!store.user.badges.includes('badge_forest')) {
      store.user.badges.push('badge_forest');
      store.saveProgress();
    }

    modal.querySelector('#btn-chest-close').onclick = () => {
      if (typeof playSound === 'function') playSound('pop');
      modal.remove();
    };
  };

  const showShareModal = () => {
    if (typeof playSound === 'function') playSound('success');
    const modal = document.createElement('div');
    modal.className = 'overlay animate-pop-in';
    Object.assign(modal.style, {
      position: 'fixed', inset: '0', backgroundColor: 'rgba(15,23,42,0.7)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1100',
      backdropFilter: 'blur(6px)', padding: '20px'
    });

    modal.innerHTML = `
      <div style="background:white; border-radius:32px; padding:24px; max-width:380px; width:100%; text-align:center; box-shadow:0 20px 40px rgba(0,0,0,0.15); border:3px solid #4CAF50; position:relative;">
        <span class="material-symbols-rounded" id="close-share-modal" style="position:absolute; right:16px; top:16px; font-size:24px; color:#94a3b8; cursor:pointer; font-weight:bold;">close</span>
        
        <div style="border: 2px solid #8bc34a; border-radius:24px; padding:20px; background:linear-gradient(135deg,#f1f8e9,#ffffff); margin-top:16px; box-shadow:inset 0 0 10px rgba(0,0,0,0.02);">
          <div style="font-size:2.5rem; margin-bottom:8px;">📜</div>
          <h4 style="font-size:1.1rem; font-weight:900; color:#1b5e20; text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">Certificado de Ecoguardián</h4>
          <p style="font-size:0.85rem; color:#374151; font-weight:700; margin-bottom:16px;">Certificamos que <strong>${store.user.name}</strong> es oficialmente un Guardián Activo de la Naturaleza en Mi Ciudad Verde.</p>
          <div style="display:flex; justify-content:space-around; font-size:0.8rem; font-weight:900; color:#558b2f; background:white; padding:8px; border-radius:12px; border:1px dashed #8bc34a;">
            <span>Nivel: ${level}</span>
            <span>Estrellas: ⭐ ${starsCount}</span>
            <span>Logros: 🏅 ${store.user.badges.length}</span>
          </div>
        </div>

        <button class="btn-yellow" id="btn-share-trigger" style="width:100%; border-radius:99px; font-size:1rem; font-weight:900; padding:12px 0; margin-top:20px;">Compartir con mis padres 📱</button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#close-share-modal').onclick = () => {
      if (typeof playSound === 'function') playSound('pop');
      modal.remove();
    };

    modal.querySelector('#btn-share-trigger').onclick = () => {
      if (typeof playSound === 'function') playSound('pop');
      alert('¡Listo! Se ha guardado una copia en la galería para compartir.');
      modal.remove();
    };
  };

  const html = `
    <div class="view" style="background:#e8f5e9; overflow-y:auto; padding-bottom:100px; height:100vh; display:flex; flex-direction:column; position:relative;">
      
      <!-- Partículas decorativas -->
      <div style="position:absolute; top:20px; left:10px; font-size:1.5rem; opacity:0.3; animation: wobble 4s infinite;">🦋</div>
      <div style="position:absolute; top:120px; right:20px; font-size:1.2rem; opacity:0.3; animation: wobble 3s infinite;">✨</div>
      <div style="position:absolute; top:250px; left:20px; font-size:1.5rem; opacity:0.2;">🍃</div>

      <!-- Barra superior -->
      <div class="top-bar" style="background:white; border-bottom:1px solid #c8e6c9; padding-bottom:12px; padding-top:12px; flex-shrink:0; position:sticky; top:0; z-index:100;">
        <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('inicio'); playSound('pop');">arrow_back</span>
        <div class="title" style="flex-grow:1; text-align:center; font-size:1.2rem; font-weight:900; color:#1b5e20;">Mis Recompensas</div>
        <div style="font-weight:900; color:#ff9800; font-size:1.1rem;">⭐ ${starsCount}</div>
      </div>

      <div style="padding:16px; flex-grow:1; display:flex; flex-direction:column; gap:16px; max-width:480px; margin:0 auto; width:100%;">
        
        <!-- Header motivador -->
        <div style="text-align:center; margin-top:4px;">
          <h2 style="color:#1b5e20; font-size:1.6rem; font-weight:900; margin-bottom:6px;">¡Bien hecho, Guardián! 🌍</h2>
          <p style="color:#4caf50; font-weight:800; font-size:0.9rem; line-height:1.4; padding:0 12px; margin:0;">
            Cada buena acción ayuda a construir una ciudad más verde. ¡Sigue adelante!
          </p>
        </div>

        <!-- Panel de Economía Ecológica -->
        <div style="background:white; border-radius:24px; padding:16px; box-shadow:0 8px 16px rgba(0,0,0,0.03); border:2px solid #a5d6a7;">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            
            <div style="background:#e8f5e9; padding:12px; border-radius:18px; display:flex; align-items:center; gap:12px; border:1px solid #c8e6c9;">
              <span style="font-size:2rem; line-height:1;">🌿</span>
              <div>
                <div style="font-size:0.75rem; color:#558b2f; font-weight:900; text-transform:uppercase;">Experiencia</div>
                <div style="font-size:1.1rem; color:#1b5e20; font-weight:900;">${leavesXP} Hojas</div>
              </div>
            </div>

            <div style="background:#e0f7fa; padding:12px; border-radius:18px; display:flex; align-items:center; gap:12px; border:1px solid #b2ebf2;">
              <span style="font-size:2rem; line-height:1;">💧</span>
              <div>
                <div style="font-size:0.75rem; color:#00838f; font-weight:900; text-transform:uppercase;">Agua Ahorrada</div>
                <div style="font-size:1.1rem; color:#006064; font-weight:900;">${dropsCount} Gotas</div>
              </div>
            </div>

            <div style="background:#fffde7; padding:12px; border-radius:18px; display:flex; align-items:center; gap:12px; border:1px solid #fff9c4;">
              <span style="font-size:2rem; line-height:1;">♻️</span>
              <div>
                <div style="font-size:0.75rem; color:#f57f17; font-weight:900; text-transform:uppercase;">Reciclaje</div>
                <div style="font-size:1.1rem; color:#3e2723; font-weight:900;">${recyclingPoints} Pts</div>
              </div>
            </div>

            <div style="background:#fff3e0; padding:12px; border-radius:18px; display:flex; align-items:center; gap:12px; border:1px solid #ffe0b2;">
              <span style="font-size:2rem; line-height:1;">🌻</span>
              <div>
                <div style="font-size:0.75rem; color:#e65100; font-weight:900; text-transform:uppercase;">Semillas</div>
                <div style="font-size:1.1rem; color:#e65100; font-weight:900;">${seedsCount} Semillas</div>
              </div>
            </div>

          </div>
        </div>

        <!-- Barra de Progreso de Nivel -->
        <div style="background:white; border-radius:24px; padding:16px 20px; box-shadow:0 8px 16px rgba(0,0,0,0.03); border:2px solid #a5d6a7;">
          <div style="display:flex; justify-content:space-between; font-weight:900; color:#1b5e20; font-size:1rem; margin-bottom:8px;">
            <span>Nivel ${level}</span>
            <span style="color:#558b2f;">${starsInLevel} / ${starsNeededForNext} Estrellas</span>
          </div>
          <div style="height:12px; background:#e8f5e9; border-radius:99px; overflow:hidden; border:1px solid #c8e6c9;">
            <div style="height:100%; width:${(starsInLevel / starsNeededForNext) * 100}%; background:linear-gradient(90deg,#8bc34a,#4caf50); border-radius:99px; transition:width 0.4s;"></div>
          </div>
          <p style="font-size:0.75rem; color:#66bb6a; font-weight:800; text-align:center; margin:8px 0 0 0;">
            ¡Consigue ${(starsNeededForNext - starsInLevel)} estrellas más para subir al nivel ${level + 1}!
          </p>
        </div>

        <!-- Insignias Grid -->
        <div>
          <h3 style="font-size:1.2rem; font-weight:900; color:#1b5e20; margin-bottom:12px;">🏅 Mis Insignias</h3>
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:10px;">
            ${insignias.map(badge => {
              const isUnlocked = store.user.badges.includes(badge.id);
              return `
                <div class="badge-item" data-id="${badge.id}" style="background:white; border-radius:20px; padding:12px 6px; text-align:center; border:2px solid ${isUnlocked ? badge.color : '#e2e8f0'}; cursor:pointer; box-shadow:0 4px 8px rgba(0,0,0,0.02); transition:transform 0.2s;" onclick="this.style.transform='scale(0.95)';">
                  <div style="width:48px; height:48px; background:${isUnlocked ? '#f1f8e9' : '#f1f5f9'}; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:0 auto 8px; border:2.5px solid ${isUnlocked ? badge.color : '#cbd5e1'}; filter: ${isUnlocked ? 'none' : 'grayscale(1)'}; position:relative;">
                    ${badge.icon}
                    ${isUnlocked ? '' : '<span class="material-symbols-rounded" style="position:absolute; bottom:-4px; right:-4px; font-size:14px; background:#94a3b8; color:white; border-radius:50%; padding:2px; font-weight:900;">lock</span>'}
                  </div>
                  <div style="font-size:0.65rem; font-weight:900; color:${isUnlocked ? '#374151' : '#94a3b8'}; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; line-height:1.2;">
                    ${badge.title}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Cofre Ecológico -->
        <div style="background:white; border-radius:24px; padding:20px; box-shadow:0 8px 16px rgba(0,0,0,0.03); border:2px solid #a5d6a7; text-align:center; position:relative; overflow:hidden;">
          <div style="position:absolute; top:-10px; right:-10px; font-size:3rem; opacity:0.1; transform:rotate(15deg);">🎁</div>
          <h3 style="font-size:1.2rem; font-weight:900; color:#1b5e20; margin:0 0 6px 0;">🎁 Cofre Ecológico</h3>
          <p style="color:#558b2f; font-size:0.85rem; font-weight:700; margin:0 0 16px 0;">Abre el cofre usando tus estrellas para desbloquear trajes del avatar y más.</p>
          
          <div id="rewards-chest-element" style="font-size:4rem; cursor:pointer; width:90px; height:90px; background:#e8f5e9; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #8bc34a; transition:transform 0.2s;" onclick="this.style.transform='scale(0.9)';">
            📦
          </div>
          
          <button class="btn-yellow" id="btn-open-chest" style="width:auto; padding:10px 24px; border-radius:99px; font-size:0.95rem; font-weight:900; background:linear-gradient(135deg,#ffb74d,#ff9800); box-shadow:0 3px 0 #e65100; color:white;">
            Abrir Cofre (Min 10 ⭐)
          </button>
        </div>

        <!-- Botones de Acción -->
        <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
          <button class="btn-yellow" id="btn-rewards-play" style="background:#8bc34a; box-shadow:0 4px 0 #558b2f; border:none; color:white; border-radius:99px; font-weight:900; font-size:1rem; padding:14px 0; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px;">
            <span class="material-symbols-rounded">sports_esports</span> Continuar Jugando
          </button>
          
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
            <button class="btn-yellow" id="btn-rewards-badges" style="background:white; color:#558b2f; border:2px solid #8bc34a; box-shadow:none; border-radius:99px; font-weight:900; font-size:0.85rem; padding:12px 0;">
              Ver mis logros
            </button>
            <button class="btn-yellow" id="btn-rewards-share" style="background:#4fc3f7; border:none; box-shadow:0 4px 0 #0284c7; color:white; border-radius:99px; font-weight:900; font-size:0.85rem; padding:12px 0;">
              Compartir progreso
            </button>
          </div>
        </div>

      </div>
    </div>
  `;

  container.innerHTML = html;

  // Escuchar clicks de insignias
  container.querySelectorAll('.badge-item').forEach(item => {
    item.onclick = () => {
      if (typeof playSound === 'function') playSound('pop');
      const badgeId = item.getAttribute('data-id');
      const badge = insignias.find(b => b.id === badgeId);
      if (badge) showBadgeDetails(badge);
    };
  });

  // Escuchar click de cofre
  container.querySelector('#rewards-chest-element').onclick = () => {
    openEcoChest();
  };
  container.querySelector('#btn-open-chest').onclick = () => {
    openEcoChest();
  };

  // Botones inferiores
  container.querySelector('#btn-rewards-play').onclick = () => {
    if (typeof playSound === 'function') playSound('pop');
    window.app.navigate('juegos');
  };

  container.querySelector('#btn-rewards-badges').onclick = () => {
    if (typeof playSound === 'function') playSound('pop');
    // Hacer scroll suave hacia las insignias
    container.querySelector('h3').scrollIntoView({ behavior: 'smooth' });
  };

  container.querySelector('#btn-rewards-share').onclick = () => {
    showShareModal();
  };
};
