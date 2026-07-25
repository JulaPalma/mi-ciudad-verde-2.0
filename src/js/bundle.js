// bundle.js
// AUDIO SYSTEM
let audioCtx = null;
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playSound(type) {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  if (type === 'success') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
    osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.2);
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  } else if (type === 'error') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.3);
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  } else if (type === 'pop') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  }
}

function getDynamicAvatarUrl(type, config) {
  if (type === 'humano') {
    const clothingMap = { 'camiseta': 'shirtCrewNeck', 'pantalones': 'overall', 'zapatos': 'overall', 'cientifico': 'blazerAndShirt', 'superheroe': 'hoodie', 'guardabosques': 'collarAndSweater' };
    const hairMap = { 'corto': 'shortHairShortFlat', 'largo': 'longHairStraight', 'trenzas': 'longHairDreads' };
    const accessoryMap = { 'gafas': 'prescription02', 'sombrero': 'hat', 'mochila': 'blank', 'patineta': 'blank', 'juguete': 'blank', 'estampado': 'blank' };
    const expressionMap = { 'sonriente': 'smile', 'serio': 'serious', 'sorprendido': 'surprised' };
    return `https://api.dicebear.com/7.x/avataaars/svg?top=${hairMap[config.hair] || 'shortHairShortFlat'}&clothing=${clothingMap[config.clothing] || 'shirtCrewNeck'}&accessories=${accessoryMap[config.accessory] || 'blank'}&mouth=${expressionMap[config.expression] || 'smile'}&skinColor=tanned&backgroundColor=b6e3f4`;
  }
  else if (type === 'muñeco') {
    const topMap = { 'corto': 'antenna', 'largo': 'bulbs', 'trenzas': 'pyramid' };
    const expressionMap = { 'sonriente': 'smile01', 'serio': 'grill02', 'sorprendido': 'bite01' };
    return `https://api.dicebear.com/7.x/bottts/svg?top=${topMap[config.hair] || 'antenna'}&mouth=${expressionMap[config.expression] || 'smile01'}&backgroundColor=c0aede`;
  }
  else {
    const exMap = { 'sonriente': 'cute', 'serio': 'face', 'sorprendido': 'kissing' };
    return `https://api.dicebear.com/7.x/fun-emoji/svg?mouth=${exMap[config.expression] || 'cute'}&backgroundColor=ffdfbf`;
  }
}

// --- Lesson helper functions (defined here, used inside AppRouter) ---

function showLessonComplete(container, stars, message, onDone) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9999;animation:fadeIn 0.3s ease;';
  overlay.innerHTML = `
    <div style="background:white;border-radius:28px;padding:36px 28px;text-align:center;max-width:320px;width:90%;animation:popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);">
      <div style="font-size:5rem;margin-bottom:8px;">🏆</div>
      <h2 style="color:#059669;font-size:1.6rem;margin-bottom:8px;">¡Lección Completada!</h2>
      <div style="background:#fef9c3;border-radius:16px;padding:12px 16px;margin:12px 0;font-size:1rem;color:#92400e;font-weight:800;">⭐ +${stars} Estrellas ganadas</div>
      <p style="color:#4b5563;font-size:0.95rem;margin-bottom:20px;line-height:1.5;">${message}</p>
      <button id="lesson-done-btn" style="background:linear-gradient(135deg,#34d399,#059669);color:white;border:none;border-radius:14px;padding:14px 32px;font-size:1.1rem;font-weight:800;cursor:pointer;width:100%;box-shadow:0 4px 0 #047857;">¡Seguir aprendiendo! 🌱</button>
    </div>`;
  document.body.appendChild(overlay);
  playSound('success');
  for (let i = 0; i < 30; i++) {
    const c = document.createElement('div');
    const colors = ['#34d399','#fbbf24','#60a5fa','#f472b6','#a78bfa'];
    c.style.cssText = `position:fixed;width:10px;height:10px;border-radius:2px;background:${colors[i%5]};left:${Math.random()*100}vw;top:-10px;z-index:10000;animation:confettiFall ${1.5+Math.random()*2}s linear ${Math.random()*0.5}s forwards;`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
  overlay.querySelector('#lesson-done-btn').onclick = () => { overlay.remove(); onDone(); };
}

function lumiSay(text) {
  return `<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:16px;animation:fadeIn 0.4s ease;">
    <div style="font-size:2.2rem;flex-shrink:0;">🌿</div>
    <div style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-radius:18px;border-top-left-radius:4px;padding:12px 16px;color:#065f46;font-weight:700;font-size:0.95rem;line-height:1.5;box-shadow:0 2px 8px rgba(5,150,105,0.15);">${text}</div>
  </div>`;
}

function renderProgressBar(container) {
  const totalLessons = store.lessons.length;
  const completed = Object.keys(store.user.lessonsProgress || {}).filter(id => store.user.lessonsProgress[id].completed).length;
  const percent = totalLessons ? Math.round((completed / totalLessons) * 100) : 0;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:12px 16px 4px;';
  wrap.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <span style="font-size:0.8rem;font-weight:800;color:#059669;">🌿 Mi Camino Verde</span>
      <span style="font-size:0.8rem;font-weight:800;color:#059669;">${completed}/${totalLessons} lecciones</span>
    </div>
    <div style="height:10px;background:#d1fae5;border-radius:99px;overflow:hidden;">
      <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,#34d399,#059669);border-radius:99px;transition:width 0.8s ease;"></div>
    </div>`;
  container.appendChild(wrap);
}

function renderLessonList(container) {
  container.innerHTML = '';
  const icons = ['♻️','🌍','🏠','⚠️','💡','✅'];
  const colors = ['#dcfce7','#fef9c3','#e0f2fe','#fee2e2','#f3e8ff','#ffedd5'];
  const view = document.createElement('div');
  view.style.cssText = 'background:var(--color-bg);min-height:100vh;padding-bottom:80px;';
  view.innerHTML = `<div class="top-bar" style="background:white;border-bottom:1px solid #e5e7eb;">
    <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('aprender');playSound('pop')">arrow_back</span>
    <div class="title" style="margin-left:-24px">Aprender con Lumi</div>
    <div></div>
  </div>`;
  container.appendChild(view);
  renderProgressBar(view);
  const grid = document.createElement('div');
  grid.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:16px;';
  store.lessons.forEach((lesson, i) => {
    const prog = store.user.lessonsProgress || {};
    const done = prog[lesson.id] && prog[lesson.id].completed;
    const prevDone = i === 0 || (prog[lesson.id - 1] && prog[lesson.id - 1].completed);
    const unlocked = done || prevDone;
    const card = document.createElement('div');
    card.style.cssText = `background:white;border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 8px rgba(0,0,0,0.07);border:2px solid ${done?'#34d399':unlocked?'#e5e7eb':'#f3f4f6'};opacity:${unlocked?'1':'0.5'};cursor:${unlocked?'pointer':'default'};transition:transform 0.15s;`;
    card.innerHTML = `
      <div style="width:52px;height:52px;border-radius:16px;background:${colors[i]};display:flex;align-items:center;justify-content:center;font-size:1.8rem;flex-shrink:0;">${done?'✅':icons[i]}</div>
      <div style="flex-grow:1;">
        <div style="font-weight:800;color:#1f2937;font-size:0.95rem;line-height:1.2;">${lesson.topic}</div>
        <div style="font-size:0.75rem;color:#6b7280;margin-top:2px;font-weight:600;">${lesson.rewardStars} ⭐ · ${unlocked?(done?'Completada':'Disponible'):'Bloqueada'}</div>
      </div>
      <span class="material-symbols-rounded" style="color:${done?'#34d399':unlocked?'#9ca3af':'#d1d5db'};">${done?'check_circle':unlocked?'play_circle':'lock'}</span>`;
    if (unlocked) {
      card.addEventListener('mouseenter', () => card.style.transform = 'scale(1.02)');
      card.addEventListener('mouseleave', () => card.style.transform = 'scale(1)');
      card.onclick = () => { playSound('pop'); window.app.navigate('lesson/' + lesson.id); };
    }
    grid.appendChild(card);
  });
  view.appendChild(grid);
}

function renderLesson(container, lessonId) {
  if (window.lumiSetLesson) window.lumiSetLesson(lessonId);
  const lesson = store.lessons.find(l => l.id == lessonId);
  if (!lesson) { container.innerHTML = '<h2 style="padding:2rem">Leccion no encontrada</h2>'; return; }
  container.innerHTML = '';
  const view = document.createElement('div');
  view.style.cssText = 'background:var(--color-bg);min-height:100vh;padding-bottom:80px;overflow-y:auto;';
  view.innerHTML = `<div class="top-bar" style="background:white;border-bottom:1px solid #e5e7eb;">
    <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('lessons');playSound('pop')">arrow_back</span>
    <div class="title" style="margin-left:-24px;font-size:1rem;">${lesson.topic}</div>
    <div style="font-weight:800;color:#ca8a04;font-size:0.9rem;">⭐${store.user.stars}</div>
  </div>`;
  container.appendChild(view);
  const body = document.createElement('div');
  body.style.cssText = 'padding:16px;';
  body.innerHTML = lumiSay(lesson.content.intro);
  view.appendChild(body);
  const interactionEl = document.createElement('div');
  interactionEl.style.marginTop = '8px';
  body.appendChild(interactionEl);

  const onComplete = () => {
    store.completeLesson(lesson.id);
    showLessonComplete(container, lesson.rewardStars,
      'Lumi esta muy orgullosa de ti, ' + store.user.name + '! Sigue explorando las demas lecciones.',
      () => window.app.navigate('lessons'));
  };

  // Leccion 1: Transformar botella
  if (lesson.interactionType === 'transformBottle') {
    interactionEl.innerHTML = `
      <div style="text-align:center;padding:16px 0;">
        ${lumiSay('Toca la botella para verla transformarse en algo nuevo. Asi funciona el reciclaje!')}
        <div id="bottle-anim" style="font-size:6rem;cursor:pointer;transition:all 0.6s cubic-bezier(0.34,1.56,0.64,1);display:inline-block;">🍶</div>
        <div id="bottle-label" style="margin-top:8px;font-weight:800;color:#4b5563;font-size:1rem;">Botella de plastico</div>
        <div style="margin:16px auto;max-width:260px;">
          <div style="display:flex;justify-content:space-around;margin-bottom:8px;">
            <span style="font-size:1.5rem;">🍶</span><span style="color:#9ca3af;align-self:center;">→</span>
            <span style="font-size:1.5rem;">🧴</span><span style="color:#9ca3af;align-self:center;">→</span>
            <span style="font-size:1.5rem;">👕</span>
          </div>
          <div style="height:6px;background:#d1fae5;border-radius:99px;"><div id="transform-bar" style="height:100%;width:0%;background:#34d399;border-radius:99px;transition:width 0.6s;"></div></div>
        </div>
        <p style="color:#6b7280;font-size:0.9rem;margin-bottom:16px;">Paso <span id="step-num">0</span> de 3</p>
        <button id="transform-btn" style="background:linear-gradient(135deg,#34d399,#059669);color:white;border:none;border-radius:14px;padding:14px 28px;font-size:1rem;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #047857;">Reciclar!</button>
      </div>`;
    const stages = [{emoji:'🍶',label:'Botella de plastico'},{emoji:'🧴',label:'Plastico triturado'},{emoji:'👕',label:'Nueva camiseta!'}];
    let step = 0;
    interactionEl.querySelector('#transform-btn').onclick = function() {
      step++;
      const bottle = interactionEl.querySelector('#bottle-anim');
      const bar = interactionEl.querySelector('#transform-bar');
      interactionEl.querySelector('#step-num').textContent = step;
      interactionEl.querySelector('#bottle-label').textContent = stages[Math.min(step, stages.length-1)].label;
      bottle.style.transform = 'scale(0) rotate(180deg)';
      playSound('pop');
      setTimeout(() => {
        bottle.textContent = stages[Math.min(step, stages.length-1)].emoji;
        bottle.style.transform = 'scale(1) rotate(0deg)';
        bar.style.width = (step / 3 * 100) + '%';
        if (step >= 3) { this.disabled = true; setTimeout(onComplete, 600); }
      }, 300);
    };

  // Leccion 2: Tarjetas flip 3D
  } else if (lesson.interactionType === 'flipCards') {
    const benefits = [
      { front: '🌊', back: 'Menos basura en los oceanos', color: '#dbeafe' },
      { front: '🌳', back: 'Salvamos bosques y biodiversidad', color: '#dcfce7' },
      { front: '💨', back: 'Reducimos gases de efecto invernadero', color: '#e0f2fe' },
      { front: '⚡', back: 'Ahorramos energia y recursos naturales', color: '#fef9c3' },
    ];
    let flipped = 0;
    const style = document.createElement('style');
    style.textContent = '.flip-card{perspective:600px;cursor:pointer;}.flip-card-inner{position:relative;height:120px;transform-style:preserve-3d;transition:transform 0.5s;}.flip-card.flipped .flip-card-inner{transform:rotateY(180deg);}.flip-card-front,.flip-card-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:18px;display:flex;align-items:center;justify-content:center;padding:12px;font-weight:800;}.flip-card-back{transform:rotateY(180deg);text-align:center;font-size:0.9rem;}';
    document.head.appendChild(style);
    interactionEl.innerHTML = lumiSay('Toca cada tarjeta para descubrir un beneficio del reciclaje! Voltea las 4 tarjetas para completar la leccion.');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:12px;';
    benefits.forEach(b => {
      const card = document.createElement('div');
      card.className = 'flip-card';
      card.innerHTML = `<div class="flip-card-inner"><div class="flip-card-front" style="background:${b.color};font-size:3rem;">${b.front}</div><div class="flip-card-back" style="background:${b.color};color:#1f2937;">${b.back}</div></div>`;
      card.onclick = () => {
        if (card.classList.contains('flipped')) return;
        card.classList.add('flipped'); playSound('pop'); flipped++;
        if (flipped === benefits.length) setTimeout(onComplete, 600);
      };
      grid.appendChild(card);
    });
    interactionEl.appendChild(grid);

  // Leccion 3: Acordeon de pasos
  } else if (lesson.interactionType === 'accordionSteps') {
    const steps = [
      { icon: '🗑️', title: 'Paso 1: Separa los residuos', desc: 'Usa contenedores diferentes para plastico, papel, vidrio, organicos y peligrosos. Asi es mas facil reciclarlos.' },
      { icon: '🚿', title: 'Paso 2: Limpia los envases', desc: 'Enjuaga botellas, latas y frascos antes de llevarlos al contenedor. Los residuos sucios son mas dificiles de reciclar.' },
      { icon: '📦', title: 'Paso 3: Aplasta y dobla', desc: 'Aplasta las botellas de plastico y dobla las cajas. Asi ahorras espacio y puedes reciclar mas cosas.' },
      { icon: '🏪', title: 'Paso 4: Lleva al punto limpio', desc: 'Lleva los materiales clasificados al punto de reciclaje mas cercano o dejalos en los contenedores de tu calle.' },
    ];
    const colors = ['#dcfce7','#dbeafe','#fef9c3','#ffedd5'];
    let opened = 0;
    interactionEl.innerHTML = lumiSay('Toca cada paso para aprender como reciclar en casa! Abrelos todos para completar la leccion.');
    steps.forEach((step, i) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'margin-bottom:8px;border-radius:16px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,0.07);';
      const header = document.createElement('div');
      header.style.cssText = `background:${colors[i]};padding:14px 16px;display:flex;align-items:center;gap:12px;cursor:pointer;`;
      header.innerHTML = `<span style="font-size:1.8rem;">${step.icon}</span><span style="font-weight:800;color:#1f2937;font-size:0.95rem;flex-grow:1;">${step.title}</span><span class="acc-arrow" style="transition:transform 0.3s;font-size:1rem;">▼</span>`;
      const content = document.createElement('div');
      content.style.cssText = 'background:white;max-height:0;overflow:hidden;transition:max-height 0.4s ease;';
      content.innerHTML = `<p style="padding:14px 16px;color:#4b5563;font-size:0.9rem;line-height:1.6;font-weight:600;">${step.desc}</p>`;
      let wasOpened = false;
      header.onclick = () => {
        const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
        content.style.maxHeight = isOpen ? '0' : '200px';
        header.querySelector('.acc-arrow').style.transform = isOpen ? 'rotate(0)' : 'rotate(180deg)';
        if (!isOpen && !wasOpened) { wasOpened = true; opened++; playSound('pop'); if (opened === steps.length) setTimeout(onComplete, 600); }
      };
      wrap.appendChild(header); wrap.appendChild(content); interactionEl.appendChild(wrap);
    });

  // Leccion 4: Historia ilustrada
  } else if (lesson.interactionType === 'storySequence') {
    const scenes = [
      { emoji: '🏙️', title: 'Una ciudad sin reciclaje', text: 'En esta ciudad nadie recicla. Hay basura en cada esquina y los contenedores estan siempre llenos.', bg: '#fee2e2' },
      { emoji: '🌊', title: 'Los oceanos se llenan', text: 'Los plasticos llegan a los rios y luego al mar. Las tortugas y peces quedan atrapados entre la basura.', bg: '#dbeafe' },
      { emoji: '😷', title: 'El aire se ensucia', text: 'Quemar basura contamina el aire. Los ninos y adultos enferman mas por respirar ese humo toxico.', bg: '#fef9c3' },
      { emoji: '🌱', title: 'Pero hay esperanza!', text: 'Cuando reciclamos, todo mejora. El planeta respira mejor y los animales pueden vivir en paz.', bg: '#dcfce7' },
    ];
    let sceneIdx = 0;
    const renderScene = () => {
      const s = scenes[sceneIdx];
      const isLast = sceneIdx === scenes.length - 1;
      interactionEl.innerHTML = `
        ${lumiSay(sceneIdx === 0 ? 'Mira lo que pasa cuando no reciclamos... toca Siguiente para avanzar la historia.' : (isLast ? 'Yes que reciclar cambia todo? Tu puedes hacer la diferencia!' : 'Continua la historia...'))}
        <div style="background:${s.bg};border-radius:24px;padding:24px;text-align:center;animation:fadeIn 0.4s ease;margin-bottom:16px;">
          <div style="font-size:5rem;margin-bottom:12px;">${s.emoji}</div>
          <h3 style="color:#1f2937;font-size:1.1rem;margin-bottom:8px;">${s.title}</h3>
          <p style="color:#4b5563;font-size:0.9rem;line-height:1.6;font-weight:600;">${s.text}</p>
        </div>
        <div style="display:flex;justify-content:center;gap:6px;margin-bottom:16px;">
          ${scenes.map((_,i) => '<div style="width:8px;height:8px;border-radius:50%;background:' + (i===sceneIdx?'#059669':'#d1d5db') + ';"></div>').join('')}
        </div>
        <button id="story-next" style="width:100%;background:${isLast?'linear-gradient(135deg,#fbbf24,#d97706)':'linear-gradient(135deg,#60a5fa,#3b82f6)'};color:white;border:none;border-radius:14px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;">
          ${isLast ? 'Completar leccion!' : 'Siguiente'}
        </button>`;
      interactionEl.querySelector('#story-next').onclick = () => {
        playSound('pop');
        if (isLast) onComplete(); else { sceneIdx++; renderScene(); }
      };
    };
    renderScene();

  // Leccion 5: Quiz verdadero/falso
  } else if (lesson.interactionType === 'funFactQuiz') {
    const facts = [
      { emoji: '🥤', fact: 'Una botella de plastico tarda hasta 450 anos en descomponerse.', answer: true },
      { emoji: '📰', fact: 'Reciclar 1 tonelada de papel salva 17 arboles y 26.000 litros de agua.', answer: true },
      { emoji: '🔋', fact: 'Las pilas pueden tirarse en cualquier contenedor sin problema.', answer: false },
      { emoji: '♻️', fact: 'El aluminio puede reciclarse infinitas veces sin perder calidad.', answer: true },
    ];
    let factIdx = 0, correct = 0;
    const renderFact = () => {
      if (factIdx >= facts.length) {
        interactionEl.innerHTML = `${lumiSay('Increible ' + store.user.name + '! Respondiste ' + correct + ' de ' + facts.length + ' bien. Eres un experto en reciclaje!')}
          <div style="text-align:center;padding:20px;">
            <div style="font-size:4rem;">${correct >= 3 ? '🏆' : '⭐'}</div>
            <h3 style="color:#059669;margin:12px 0;">${correct}/${facts.length} correctas</h3>
            <button id="fact-done" style="background:linear-gradient(135deg,#34d399,#059669);color:white;border:none;border-radius:14px;padding:14px 28px;font-size:1rem;font-weight:800;cursor:pointer;">Completar leccion!</button>
          </div>`;
        interactionEl.querySelector('#fact-done').onclick = onComplete;
        return;
      }
      const f = facts[factIdx];
      interactionEl.innerHTML = `
        ${lumiSay('Dato ' + (factIdx+1) + ' de ' + facts.length + ': Verdadero o falso?')}
        <div style="background:linear-gradient(135deg,#f3e8ff,#e9d5ff);border-radius:24px;padding:24px;text-align:center;margin-bottom:16px;animation:popIn 0.3s ease;">
          <div style="font-size:4rem;margin-bottom:12px;">${f.emoji}</div>
          <p style="color:#1f2937;font-size:1rem;font-weight:700;line-height:1.5;">"${f.fact}"</p>
        </div>
        <div style="display:flex;gap:12px;">
          <button class="fact-btn" data-answer="true" style="flex:1;background:linear-gradient(135deg,#34d399,#059669);color:white;border:none;border-radius:14px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;">Verdadero</button>
          <button class="fact-btn" data-answer="false" style="flex:1;background:linear-gradient(135deg,#f87171,#ef4444);color:white;border:none;border-radius:14px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;">Falso</button>
        </div>
        <div id="fact-fb" style="margin-top:12px;min-height:36px;text-align:center;font-weight:800;font-size:0.95rem;"></div>`;
      interactionEl.querySelectorAll('.fact-btn').forEach(btn => {
        btn.onclick = () => {
          const chosen = btn.dataset.answer === 'true';
          const fb = interactionEl.querySelector('#fact-fb');
          interactionEl.querySelectorAll('.fact-btn').forEach(b => b.disabled = true);
          if (chosen === f.answer) { correct++; playSound('success'); fb.innerHTML = '<span style="color:#059669;">Correcto! Eres muy inteligente.</span>'; }
          else { playSound('error'); fb.innerHTML = '<span style="color:#ef4444;">Era ' + (f.answer ? 'Verdadero' : 'Falso') + '. No pasa nada, asi aprendemos!</span>'; }
          setTimeout(() => { factIdx++; renderFact(); }, 1400);
        };
      });
    };
    renderFact();

  // Leccion 6: Checklist diario
  } else if (lesson.interactionType === 'dailyChallenge') {
    const challenges = [
      { icon: '🛍️', text: 'Use una bolsa reutilizable hoy', points: 5 },
      { icon: '🗑️', text: 'Separe los residuos en casa', points: 5 },
      { icon: '💡', text: 'Apague las luces al salir de un cuarto', points: 5 },
      { icon: '🚿', text: 'Cerre el grifo mientras me jabonaba', points: 5 },
      { icon: '♻️', text: 'Lleve algo al contenedor de reciclaje', points: 10 },
    ];
    const checked = new Array(challenges.length).fill(false);
    const renderChecklist = () => {
      const done = checked.filter(Boolean).length;
      interactionEl.innerHTML = `
        ${lumiSay('Completa los retos que ya hiciste hoy! Cada habito pequeno hace una gran diferencia.')}
        <div style="background:white;border-radius:20px;padding:16px;box-shadow:0 2px 8px rgba(0,0,0,0.07);margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
            <span style="font-weight:800;color:#1f2937;">Mis retos de hoy</span>
            <span style="font-size:0.85rem;font-weight:800;color:#059669;">${done}/${challenges.length}</span>
          </div>
          <div style="height:6px;background:#d1fae5;border-radius:99px;margin-bottom:12px;"><div style="height:100%;width:${done/challenges.length*100}%;background:linear-gradient(90deg,#34d399,#059669);border-radius:99px;transition:width 0.4s;"></div></div>
          ${challenges.map((ch, i) => `
            <div class="ch-item" data-idx="${i}" style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;margin-bottom:6px;background:${checked[i]?'#f0fdf4':'#f9fafb'};cursor:pointer;border:2px solid ${checked[i]?'#34d399':'transparent'};">
              <div style="width:28px;height:28px;border-radius:8px;border:2px solid ${checked[i]?'#059669':'#d1d5db'};background:${checked[i]?'#059669':'white'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${checked[i]?'<span style="color:white;font-weight:900;">✓</span>':''}</div>
              <span style="font-size:1.4rem;">${ch.icon}</span>
              <span style="flex-grow:1;font-weight:700;color:${checked[i]?'#059669':'#4b5563'};font-size:0.9rem;text-decoration:${checked[i]?'line-through':'none'};">${ch.text}</span>
              <span style="font-size:0.75rem;font-weight:800;color:#ca8a04;">+${ch.points}⭐</span>
            </div>`).join('')}
        </div>
        ${done >= 3 ? '<button id="ch-done" style="width:100%;background:linear-gradient(135deg,#fbbf24,#d97706);color:white;border:none;border-radius:14px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;">Completar retos!</button>' : '<p style="text-align:center;color:#9ca3af;font-size:0.85rem;font-weight:700;">Completa al menos 3 retos para terminar</p>'}`;
      interactionEl.querySelectorAll('.ch-item').forEach(item => {
        item.onclick = () => {
          const idx = parseInt(item.dataset.idx);
          checked[idx] = !checked[idx];
          playSound(checked[idx] ? 'pop' : 'error');
          renderChecklist();
        };
      });
      const doneBtn = interactionEl.querySelector('#ch-done');
      if (doneBtn) doneBtn.onclick = onComplete;
    };
    renderChecklist();
  }
}


const initialAvatarConfig = { type: 'humano', clothing: 'cientifico', hair: 'corto', accessory: 'gafas', expression: 'sonriente' };

const store = {
  user: {
    id: "u123",
    name: "Alex",
    level: 3,
    stars: 15,
    avatar: getDynamicAvatarUrl(initialAvatarConfig.type, initialAvatarConfig),
    badges: ['badge_science'],
    avatarConfig: initialAvatarConfig,
    progress: {
      completedLessons: [],
      unlockedBadges: []
    },
    totalStars: 0,
    lessonsProgress: {},
    dailyChallenges: []
  },
  avatarItems: {
    clothing: [
      { id: 'camiseta', name: 'Camiseta', requiresBadge: null },
      { id: 'pantalones', name: 'Pantalones', requiresBadge: null },
      { id: 'zapatos', name: 'Zapatos', requiresBadge: null },
      { id: 'cientifico', name: 'Bata Científico', requiresBadge: 'badge_science' },
      { id: 'superheroe', name: 'Capa Superhéroe', requiresBadge: 'badge_hero' },
      { id: 'guardabosques', name: 'Traje Guardabosques', requiresBadge: 'badge_forest' }
    ],
    hair: [
      { id: 'corto', name: 'Corto', requiresBadge: null },
      { id: 'largo', name: 'Largo', requiresBadge: null },
      { id: 'trenzas', name: 'Trenzas', requiresBadge: null }
    ],
    accessory: [
      { id: 'gafas', name: 'Gafas', requiresBadge: null },
      { id: 'sombrero', name: 'Sombrero', requiresBadge: null },
      { id: 'mochila', name: 'Mochila', requiresBadge: null },
      { id: 'patineta', name: 'Patineta', requiresBadge: null },
      { id: 'juguete', name: 'Juguete', requiresBadge: null },
      { id: 'estampado', name: 'Estampado Eco', requiresBadge: null }
    ],
    expression: [
      { id: 'sonriente', name: 'Sonriente', requiresBadge: null },
      { id: 'serio', name: 'Serio', requiresBadge: null },
      { id: 'sorprendido', name: 'Sorprendido', requiresBadge: null }
    ]
  },
  topics: [
    { id: 'recycling', icon: './assets/icon_recycling_1775238510497.png' },
    { id: 'solar', icon: './assets/icon_solar_1775238543281.png' },
    { id: 'water', icon: './assets/icon_water_1775238699010.png' },
    { id: 'trees', icon: './assets/icon_tree_1775238878550.png' },
    { id: 'animals', icon: './assets/mascot_eco_hero_1775237442269.png' }
  ],
  heroImage: './assets/hero_landscape_1775238498099.png',

  learnModules: [
    { id: '1', title: '¿Qué es reciclar?', action: 'Transformar botella', icon: '♻️', bgColor: '#dcfce7' },
    { id: '2', title: '¿Por qué es importante?', action: 'Tarjetas flip 3D', icon: '🤔', bgColor: '#fef9c3' },
    { id: '3', title: '¿Cómo reciclar en casa?', action: 'Acordeón de pasos', icon: '🏠', bgColor: '#e0f2fe' },
    { id: '4', title: '¿Qué pasa si NO reciclamos?', action: 'Revelar consecuencias', icon: '⚠️', bgColor: '#fee2e2' },
    { id: '5', title: '¿Sabías esto?', action: 'Datos sorprendentes', icon: '💡', bgColor: '#f3e8ff' },
    { id: '6', title: '¡Tu reto verde!', action: 'Checkboxes de compromiso', icon: '✅', bgColor: '#ffedd5' }
  ],

  // Lesson definitions
  lessons: [
    {
      id: 1, topic: '¿Qué es reciclar?', difficulty: 1, rewardStars: 10, interactionType: 'transformBottle',
      content: { intro: '¡Hola! Soy Lumi. Vamos a aprender sobre reciclaje.', question: '¿En qué caneca deben ir las botellas de plástico?', correctBin: 'yellow', options: [{ text: 'Azul (Papel)', value: 'blue' }, { text: 'Amarilla (Plástico)', value: 'yellow' }, { text: 'Verde (Vidrio)', value: 'green' }] }
    },
    {
      id: 2, topic: '¿Por qué es importante?', difficulty: 1, rewardStars: 12, interactionType: 'flipCards',
      content: { intro: 'Descubramos por qué reciclar ayuda al planeta.', question: 'Selecciona la opción que muestra un beneficio del reciclaje.', correctBin: 'green', options: [{ text: 'Reduce CO2', value: 'green' }, { text: 'Aumenta basura', value: 'red' }, { text: 'Consume energía', value: 'blue' }] }
    },
    {
      id: 3, topic: '¿Cómo reciclar en casa?', difficulty: 1, rewardStars: 12, interactionType: 'accordionSteps',
      content: { intro: 'Aprende los pasos para reciclar en tu hogar.', question: 'Toca cada paso para aprender.', correctBin: 'none', options: [] }
    },
    {
      id: 4, topic: '¿Qué pasa si no reciclamos?', difficulty: 2, rewardStars: 15, interactionType: 'storySequence',
      content: { intro: 'Explora una historia sobre las consecuencias.', question: '¿Cuál es una consecuencia de no reciclar?', correctBin: 'red', options: [{ text: 'Aumento de contaminación', value: 'red' }, { text: 'Mejora del clima', value: 'green' }] }
    },
    {
      id: 5, topic: '¿Sabías esto?', difficulty: 2, rewardStars: 15, interactionType: 'funFactQuiz',
      content: { intro: 'Datos curiosos sobre reciclaje.', question: '¿Verdadero o falso? La botella PET tarda 450 años en degradarse.', correctBin: 'true', options: [{ text: 'Verdadero', value: 'true' }, { text: 'Falso', value: 'false' }] }
    },
    {
      id: 6, topic: '¡Tu reto verde!', difficulty: 2, rewardStars: 20, interactionType: 'dailyChallenge',
      content: { intro: 'Completa los retos diarios para ganar estrellas.', question: 'Marca todas las tareas completadas.', correctBin: 'none', options: [] }
    }
  ],

  games: [
    { id: 'drag', title: 'Reciclaje Divertido', desc: 'Aprende las 6 canecas reales de reciclaje interactuando con efectos y sonido.', icon: '🗑️' },
    { id: 'quiz', title: 'Quiz Ecológico', desc: 'Responde 5 preguntas sobre medio ambiente y gana trofeos. (+20pts)', icon: '❓' },
    { id: 'park', title: 'Simulación Parque Verde', desc: 'Planta árboles, recoge basura y riega plantas interactivas.', icon: '🏞️' }
  ],

  chatHistory: [
    { sender: 'bot', text: '¡Hola! 🌿 Soy Lumi. ¿Sobre qué quieres saber o jugar en Mi Ciudad Verde?' }
  ],
  callbacks: [],

  subscribe(callback) { this.callbacks.push(callback); },
  notify() { this.callbacks.forEach(cb => cb(this)); },

  saveProgress() {
    try { localStorage.setItem('miCiudadVerdeUser', JSON.stringify(this.user)); } catch (e) {}
  },
  loadProgress() {
    try {
      const data = localStorage.getItem('miCiudadVerdeUser');
      if (data) {
        const saved = JSON.parse(data);
        // Merge saved data into user, preserving avatar
        this.user = Object.assign({}, this.user, saved);
        if (!this.user.progress) this.user.progress = { completedLessons: [], unlockedBadges: [] };
        if (!this.user.lessonsProgress) this.user.lessonsProgress = {};
      }
    } catch (e) {}
  },

  addStars(amount) {
    this.user.stars += amount;
    this.user.totalStars = (this.user.totalStars || 0) + amount;
    if (this.user.stars >= this.user.level * 20) this.user.level += 1;
    this.notify();
  },

  completeLesson(lessonId) {
    if (!this.user.progress.completedLessons.includes(lessonId)) {
      this.user.progress.completedLessons.push(lessonId);
      const lesson = this.lessons.find(l => l.id == lessonId);
      if (lesson) {
        this.addStars(lesson.rewardStars);
        this.user.lessonsProgress[lessonId] = { completed: true, starsEarned: lesson.rewardStars };
      }
      this.saveProgress();
    }
  }
};
// Restore persisted progress
store.loadProgress();

// ── Lumi Global Context ─────────────────────────────────────────────────────
// Any part of the app can write to this to give Lumi awareness of what's happening
window.lumiCtx = {
  currentLesson: null,      // id of lesson being viewed
  currentGame: null,        // 'drag' | 'quiz' | 'park'
  lastQuestion: null,       // last question asked in game/lesson
  correctAnswer: null,      // expected correct answer
  consecutiveFails: 0,      // resets on correct answer
  hintGiven: false,         // true after first hint
  lastTopics: [],           // last 5 topics discussed (for memory)
  conversationPairs: 0,     // number of exchanges
};

// Global helpers any module can call
window.lumiNotifyCorrect = (context) => {
  lumiCtx.consecutiveFails = 0;
  lumiCtx.hintGiven = false;
  if (context) lumiCtx.lastTopics.unshift(context);
};
window.lumiNotifyWrong = (context, question, correct) => {
  lumiCtx.consecutiveFails++;
  lumiCtx.lastQuestion = question || null;
  lumiCtx.correctAnswer = correct || null;
  if (context) lumiCtx.lastTopics.unshift(context);
};
window.lumiSetLesson = (id) => { lumiCtx.currentLesson = id; lumiCtx.currentGame = null; };
window.lumiSetGame   = (g)  => { lumiCtx.currentGame = g;   lumiCtx.currentLesson = null; };

// Vistas
function renderInicio(container) {
  const html = `
    <div class="view" style="padding-bottom: 0;">
      <div class="top-bar">
        <img src="${store.user.avatar}" alt="Avatar" style="width: 44px; height: 44px; border-radius: 50%; border: 2px solid #e5e7eb; object-fit: cover; background: #ffedd5;">
        <div class="title">Mi Ciudad Verde</div>
        <span class="material-symbols-rounded cursor-pointer">settings</span>
      </div>
      <div class="hero-image" style="background-image: url('${store.heroImage}');"></div>
      <div class="px-lg mt-lg flex-col gap-md">
        <button class="btn-yellow" id="btn-explorar">Aventuras y Juegos</button>
        <button class="btn-light" id="btn-aprender-home">Aprender con Lumi</button>
      </div>
      <div style="flex-grow: 1; display:flex; align-items:flex-end; justify-content:flex-end; padding: 24px;">
        <button class="btn-yellow" style="width: auto; padding: 12px 24px; box-shadow: 0 4px 0 #ca8a04; margin-bottom: 0;">
          <span class="material-symbols-rounded" style="font-size:20px;">rocket_launch</span> Misión Diaria
        </button>
      </div>
    </div>
  `;
  container.innerHTML = html;
  document.getElementById('btn-aprender-home').addEventListener('click', () => { playSound('pop'); window.app.navigate('aprender'); });
  document.getElementById('btn-explorar').addEventListener('click', () => { playSound('pop'); window.app.navigate('games'); });
}

function renderAprender(container) {
  const prog = store.user.lessonsProgress || {};
  const completed = Object.keys(prog).filter(id => prog[id] && prog[id].completed).length;
  const total = store.lessons.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  const icons = ['♻️','🌍','🏠','⚠️','💡','✅'];
  const colors = ['#dcfce7','#fef9c3','#e0f2fe','#fee2e2','#f3e8ff','#ffedd5'];

  const html = `
    <div class="view" style="background:var(--color-bg);padding-bottom:80px;">
      <div class="top-bar">
        <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('inicio');playSound('pop')">arrow_back</span>
        <div class="title" style="margin-left:-24px">Aprender con Lumi</div>
        <div style="font-weight:800;color:#ca8a04;font-size:0.9rem;">⭐${store.user.stars}</div>
      </div>

      <!-- Lumi bienvenida -->
      <div style="display:flex;align-items:flex-start;gap:10px;padding:16px 16px 0;">
        <div style="font-size:2rem;flex-shrink:0;">🌿</div>
        <div style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-radius:18px;border-top-left-radius:4px;padding:12px 14px;color:#065f46;font-weight:700;font-size:0.9rem;line-height:1.5;">
          ¡Hola, ${store.user.name}! Tengo 6 lecciones para ti. Toca cualquier tarjeta para empezar a aprender. ¡Cada lección tiene una sorpresa! 🎉
        </div>
      </div>

      <!-- Barra de progreso -->
      <div style="padding:16px 16px 8px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:0.8rem;font-weight:800;color:#059669;">🌿 Mi Camino Verde</span>
          <span style="font-size:0.8rem;font-weight:800;color:#059669;">${completed}/${total} lecciones</span>
        </div>
        <div style="height:10px;background:#d1fae5;border-radius:99px;overflow:hidden;">
          <div style="height:100%;width:${percent}%;background:linear-gradient(90deg,#34d399,#059669);border-radius:99px;transition:width 0.8s;"></div>
        </div>
      </div>

      <!-- Tarjetas de lecciones -->
      <div style="display:flex;flex-direction:column;gap:12px;padding:8px 16px 16px;">
        ${store.lessons.map((lesson, i) => {
          const done = prog[lesson.id] && prog[lesson.id].completed;
          const prevDone = i === 0 || (prog[lesson.id - 1] && prog[lesson.id - 1].completed);
          const unlocked = done || prevDone;
          return `
            <div onclick="${unlocked ? `playSound('pop');window.app.navigate('lesson/${lesson.id}')` : ''}"
              style="background:white;border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;
                box-shadow:0 2px 8px rgba(0,0,0,0.07);
                border:2px solid ${done ? '#34d399' : unlocked ? '#e5e7eb' : '#f3f4f6'};
                opacity:${unlocked ? '1' : '0.5'};
                cursor:${unlocked ? 'pointer' : 'default'};">
              <div style="width:56px;height:56px;border-radius:16px;background:${colors[i]};display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0;">
                ${done ? '✅' : icons[i]}
              </div>
              <div style="flex-grow:1;">
                <div style="font-weight:800;color:#1f2937;font-size:0.95rem;line-height:1.2;">${lesson.topic}</div>
                <div style="font-size:0.75rem;color:#6b7280;margin-top:3px;font-weight:700;">
                  ${lesson.rewardStars} ⭐ &nbsp;·&nbsp; ${done ? '✅ Completada' : unlocked ? '▶ Disponible' : '🔒 Bloqueada'}
                </div>
              </div>
              <span class="material-symbols-rounded" style="color:${done ? '#34d399' : unlocked ? '#9ca3af' : '#d1d5db'};">
                ${done ? 'check_circle' : unlocked ? 'play_circle' : 'lock'}
              </span>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
  container.innerHTML = html;
}


function renderPerfil(container) {
  const html = `
    <div class="view" style="background: var(--color-bg);">
      <div class="top-bar">
        <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('inicio'); playSound('pop');">arrow_back</span>
        <div class="title" style="margin-left: -24px;">Mi Ciudad Verde</div>
        <div></div>
      </div>
      <div class="flex-col items-center mt-lg gap-md px-lg">
        <div style="width: 120px; height: 120px; border-radius: 50%; background: #ffedd5; display:flex; align-items:center; justify-content:center;">
          <img src="${store.user.avatar}" alt="Avatar" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
        </div>
        <div class="text-center">
            <h1 style="margin-bottom:4px; font-size: 1.8rem;">${store.user.name}</h1>
            <p style="color: #b45309; font-weight: 800;">Nivel ${store.user.level}</p>
        </div>
        <button class="btn-yellow" id="btn-design-avatar" style="width: max-content; padding: 12px 32px; border-radius: 99px; margin-top: 8px;">Diseña tu Avatar</button>
      </div>
      <div class="px-lg mt-lg">
        <div style="background: #fdf5e6; border-radius: 20px; padding: 24px; position: relative;">
          <p style="font-size:1rem; color: #1f2937; font-weight:800;">Estrellas Ganadas</p>
          <h1 style="font-size: 2.5rem; margin-top: 8px;">${store.user.stars}</h1>
        </div>
      </div>
      <div class="px-lg mt-lg">
        <h2 style="text-align: left; margin-bottom: 16px;">Logros</h2>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
          ${[
            { id: 'badge_science', icon: 'recycling', color: '#059669', bg: '#d1fae5', name: 'Maestro del Reciclaje' },
            { id: 'badge_hero', icon: 'workspace_premium', color: '#ca8a04', bg: '#fef3c7', name: 'Embajador Verde' },
            { id: 'badge_water', icon: 'water_drop', color: '#0284c7', bg: '#e0f2fe', name: 'Guardián del Agua' },
            { id: 'badge_forest', icon: 'forest', color: '#15803d', bg: '#dcfce7', name: 'Protector del Bosque' }
          ].map(b => {
            const hasIt = store.user.badges.includes(b.id);
            return `
              <div style="background: ${hasIt ? b.bg : '#f1f5f9'}; height: 140px; border-radius: 16px; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow: 0 4px 6px rgba(0,0,0,0.03); border: 2.5px solid ${hasIt ? b.color : '#e2e8f0'};">
                <span class="material-symbols-rounded" style="font-size: 52px; color: ${hasIt ? b.color : '#9ca3af'};">${hasIt ? b.icon : 'lock'}</span>
                <span style="font-size: 0.75rem; font-weight:900; color: ${hasIt ? '#374151' : '#94a3b8'}; margin-top:8px; text-align:center; padding:0 8px; line-height:1.2;">${b.name}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
  container.innerHTML = html;
  document.getElementById('btn-design-avatar').addEventListener('click', () => { window.app.navigate('avatar'); playSound('pop'); });
}

function renderJuegos(container) {
  const html = `
    <div class="view" style="background: var(--color-bg);">
      <div class="top-bar">
        <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('inicio'); playSound('pop');">arrow_back</span>
        <div class="title" style="margin-left: -24px;">Mi Ciudad Verde</div>
        <div></div>
      </div>
      <h2 style="margin-top: 1rem; margin-bottom: 0.5rem; text-align: center;">Elige una aventura</h2>
      <p class="text-center px-lg" style="margin-bottom: 2rem;">Juegos diseñados según los estándares de reciclaje</p>
      
      <div class="px-lg flex-col gap-md">
        ${store.games.map(game => `
          <div style="background:white; border-radius:20px; padding:20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); display:flex; align-items:center; gap:16px; border:2px solid ${game.id === 'drag' || game.id === 'quiz' ? '#38bdf8' : '#e5e7eb'}; cursor:pointer;" onclick="${game.id === 'drag' ? "playSound('pop'); window.app.navigate('game-drag')" : game.id === 'quiz' ? "playSound('pop'); window.app.navigate('game-quiz')" : "alert('Juego: " + game.title + " (Desarrollo en proceso)')"}">
            <div style="width:64px; height:64px; background:#f0fdf4; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:2rem; flex-shrink:0;">${game.icon}</div>
            <div style="flex-grow:1;">
               <h3 style="margin-bottom:4px; color:#1f2937; font-size:1.1rem;">${game.title}</h3>
               <p style="font-size:0.85rem; color:#6b7280; line-height:1.3; font-weight:700;">${game.desc}</p>
            </div>
            <span class="material-symbols-rounded" style="color:${game.id === 'drag' || game.id === 'quiz' ? '#0284c7' : '#9ca3af'};">play_circle</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  container.innerHTML = html;
}

function renderGameDrag(container) {
  if (window.lumiSetGame) window.lumiSetGame('drag');
  let score = 0;
  let mistakes = 0;
  let timeElapsed = 10;
  window.gameInterval = null;
  window.gameTimeouts = [];
  let currentDragId = null;

  if (!store.user.dragLevel) store.user.dragLevel = 1;

  const currentLvl = store.user.dragLevel;

  const wasteDatabase = [
    { id: '1', emoji: '🍎', name: 'Centro de Manzana', bin: 'organico', level: 1 },
    { id: '2', emoji: '🍌', name: 'Cáscara de Plátano', bin: 'organico', level: 1 },
    { id: '3', emoji: '🍾', name: 'Botella de Vidrio', bin: 'vidrio', level: 1 },
    { id: '4', emoji: '🥫', name: 'Lata de Atún', bin: 'plastico', level: 1 },
    { id: '5', emoji: '📰', name: 'Periódico Viejo', bin: 'papel', level: 1 },
    { id: '6', emoji: '📦', name: 'Caja de Cartón', bin: 'papel', level: 1 },
    { id: '7', emoji: '🧹', name: 'Polvo de Barrer', bin: 'general', level: 1 },
    { id: '8', emoji: '💧', name: 'Botella de Agua', bin: 'plastico', level: 1 },
    { id: '9', emoji: '🍗', name: 'Huesos de Pollo', bin: 'organico', level: 2 },
    { id: '10', emoji: '🥤', name: 'Vaso Plástico', bin: 'plastico', level: 2 },
    { id: '11', emoji: '🍯', name: 'Frasco Mermelada', bin: 'vidrio', level: 2 },
    { id: '12', emoji: '🧻', name: 'Tubo de Papel', bin: 'papel', level: 2 },
    { id: '13', emoji: '🩹', name: 'Curita Usada', bin: 'peligroso', level: 2 },
    { id: '14', emoji: '📱', name: 'Batería Rota', bin: 'peligroso', level: 2 },
    { id: '15', emoji: '📖', name: 'Revista Vieja', bin: 'papel', level: 2 },
    { id: '16', emoji: '🧴', name: 'Envase de Cloro', bin: 'peligroso', level: 3 },
    { id: '17', emoji: '💊', name: 'Medicina Vencida', bin: 'peligroso', level: 3 },
    { id: '18', emoji: '💡', name: 'Bombillo Fundido', bin: 'peligroso', level: 3 },
    { id: '19', emoji: '🍕', name: 'Caja Pizza (Grasa)', bin: 'general', level: 3 },
    { id: '20', emoji: '👕', name: 'Trapo Sucio', bin: 'general', level: 3 },
    { id: '21', emoji: '💿', name: 'CD Rayado', bin: 'plastico', level: 3 },
    { id: '22', emoji: '🪫', name: 'Pilas Alcalinas', bin: 'peligroso', level: 3 }
  ];

  let possibleItems = wasteDatabase.filter(w => w.level <= currentLvl);
  let shuffled = possibleItems.sort(() => 0.5 - Math.random());
  let itemsLeft = shuffled.slice(0, 5);

  
  function stopTimer() {
    if (window.gameInterval) {
      clearInterval(window.gameInterval);
      window.gameInterval = null;
    }
    window.gameTimeouts.forEach(id => clearTimeout(id));
    window.gameTimeouts.length = 0;
  }

  function getBinColorAndName(binId) {
    const map = { 'general': 'GRIS', 'organico': 'NARANJA', 'vidrio': 'VERDE', 'plastico': 'AMARILLO', 'papel': 'AZUL', 'peligroso': 'ROJO' };
    return map[binId] || 'desconocida';
  }

  function triggerLumiHelp(item, msg) {
    const fab = document.getElementById('fab-chat');
    if (!fab) return;
    fab.classList.add('wobble');
    fab.style.boxShadow = '0 0 25px #4ade80';

    let old = document.getElementById('fab-help-tooltip');
    if (old) old.remove();

    const tooltip = document.createElement('div');
    tooltip.id = 'fab-help-tooltip';
    tooltip.innerHTML = msg || '¡Lumi te ayuda! 🌿';
    Object.assign(tooltip.style, {
      position: 'absolute', bottom: '80px', right: '-12px', background: 'white', color: '#047857',
      padding: '10px 20px', borderRadius: '16px', borderBottomRightRadius: '4px',
      fontWeight: '900', border: '3px solid #4ade80', animation: 'popIn 0.3s ease-out',
      whiteSpace: 'nowrap', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    });
    fab.appendChild(tooltip);

    fab.onclick = () => {
      playSound('pop');
      stopTimer();
      
      // Clear history so the prompt starts with this specific help context
      store.chatHistory.push({ sender: 'user', text: `Me equivoqué clasificando ${item.name}` });
      store.chatHistory.push({ sender: 'bot', text: `¡No pasa nada! Todos aprendemos practicando 😊\n\n¿Quieres que te explique por qué ${item.name} va en el contenedor ${getBinColorAndName(item.bin)}?` });
      
      window.lumiCtx.awaitingGameExplanation = {
        itemName: item.name,
        binColor: getBinColorAndName(item.bin),
        binKey: item.bin
      };

      window.app.navigate('chat');
    };
  }

  function resetLumiHelp() {
    const fab = document.getElementById('fab-chat');
    if (fab) {
      fab.classList.remove('wobble');
      fab.style.boxShadow = '0 4px 12px rgba(34, 197, 94, 0.4)';
      let old = document.getElementById('fab-help-tooltip');
      if (old) old.remove();
      fab.onclick = () => { playSound('pop'); window.app.navigate('chat'); };
    }
  }

  const renderState = () => {
    stopTimer();

    if (itemsLeft.length === 0) {
      playSound('success'); playSound('success');
      resetLumiHelp();

      if (score >= 30 && store.user.dragLevel < 3) {
        store.user.dragLevel++;
        store.chatHistory.push({ sender: 'bot', text: `¡Nivel superado en el reciclaje! Has subido al nivel ${store.user.dragLevel}. Ahora aparecerán residuos más difíciles.` });
      }

      container.innerHTML = `
        <div class="view" style="background: var(--color-bg); justify-content:center; align-items:center; height:100vh;">
           <div style="font-size:6rem; animation: popIn 0.5s ease-out forwards;">🏆</div>
           <h2 style="margin-top:16px; font-size:1.8rem; color:#059669;">¡Nivel ${currentLvl} Completado!</h2>
           <p style="margin-bottom:32px; color:#4b5563; font-weight:800; font-size:1.1rem; text-align:center; padding: 0 16px;">Ganaste ${score} estrellas limpiando la ciudad.</p>
           <button class="btn-yellow" id="btn-drag-finish" style="width:auto; padding: 16px 40px;">Volver a Juegos</button>
        </div>
      `;
      document.getElementById('btn-drag-finish').addEventListener('click', () => {
        store.user.stars += score;
        playSound('pop');
        window.app.navigate('juegos');
      });
      return;
    }

    const currentItem = itemsLeft[0];
    timeElapsed = 10;

    window.gameInterval = setInterval(() => {
      timeElapsed--;
      let disp = document.getElementById('chronometer');
      if (disp) {
        disp.textContent = `00:${String(timeElapsed).padStart(2, '0')}`;
        if (timeElapsed <= 3) disp.style.color = '#ef4444';
        else disp.style.color = 'inherit';
      }

      if (timeElapsed <= 0) {
        stopTimer();
        playSound('error');
        triggerLumiHelp(currentItem, "¡Se acabó el tiempo! 👇");
        itemsLeft.push(itemsLeft.shift()); // queue to back

        const dragItem = document.getElementById('drag-item');
        if (dragItem) dragItem.classList.add('shake');
        const ft = document.getElementById('feedback-toast');
        if (ft) {
          ft.style.background = '#ef4444';
          ft.textContent = '¡Oh no! Agotaste el tiempo.';
          ft.style.opacity = '1';
          ft.style.transform = 'translateY(0)';
        }
        const timeoutId = setTimeout(() => {
          if (ft) ft.style.opacity = '0';
          renderState();
        }, 1500);
        window.gameTimeouts.push(timeoutId);
      }
    }, 1000);

    const html = `
      <div class="view" style="background: var(--color-bg); height: 100vh; overflow:hidden; display:flex; flex-direction:column;">
        <div class="top-bar" style="background:white; border-bottom:1px solid #e5e7eb; padding-bottom:12px; padding-top:12px;">
          <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('juegos'); playSound('pop');">arrow_back</span>
          <div class="title" style="flex-grow:1; text-align:center; display:flex; justify-content:center; align-items:center; gap:8px; font-size:1.2rem;">
              ⏱️ <span id="chronometer" style="transition:0.2s;">00:10</span>
          </div>
          <div style="font-weight:900; color:#ca8a04; font-size:1.2rem;">⭐ ${score}</div>
        </div>

        <div style="flex-grow:1; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; padding-top:20px; padding-bottom:8px;">
           <h2 style="text-align:center; margin-bottom: 4px; font-size:1.3rem;">¡Clasifica rápido!</h2>
           
           <div style="flex-grow:1; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:160px;">
              <div id="drag-item" draggable="true" data-id="${currentItem.id}" data-bin="${currentItem.bin}" style="width:110px; height:110px; background:white; border-radius:30px; box-shadow:0 10px 25px rgba(0,0,0,0.15); display:flex; align-items:center; justify-content:center; font-size:4.5rem; cursor:pointer; touch-action: none; z-index:50;">
                 ${currentItem.emoji}
              </div>
              <p style="margin-top:12px; font-weight:900; color:#1f2937; font-size:1.1rem; background:white; padding:4px 16px; border-radius:99px; box-shadow:0 4px 6px rgba(0,0,0,0.05);">${currentItem.name}</p>
           </div>

           <div id="feedback-toast" style="opacity:0; transition:0.2s; margin-bottom:12px; color:white; padding:10px 20px; border-radius:99px; font-weight:900; font-size:1.1rem; transform:translateY(10px); z-index:100;"></div>

           <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; width:100%; padding:0 16px; padding-bottom: env(safe-area-inset-bottom, 16px);">
              <div class="bin-drop" data-bin="general" style="aspect-ratio:0.9; background:#6b7280; border-radius:16px; color:white; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(0,0,0,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">delete</span>
                 <span style="font-size:0.75rem; font-weight:800;">General</span>
                 <span style="font-size:0.65rem; font-weight:800; opacity:0.8;">Gris</span>
              </div>
              <div class="bin-drop" data-bin="organico" style="aspect-ratio:0.9; background:#f97316; border-radius:16px; color:white; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(249,115,22,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">compost</span>
                 <span style="font-size:0.75rem; font-weight:800;">Orgánico</span>
                 <span style="font-size:0.65rem; font-weight:800; opacity:0.8;">Naranja</span>
              </div>
              <div class="bin-drop" data-bin="vidrio" style="aspect-ratio:0.9; background:#22c55e; border-radius:16px; color:white; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(34,197,94,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">liquor</span>
                 <span style="font-size:0.75rem; font-weight:800;">Vidrio</span>
                 <span style="font-size:0.65rem; font-weight:800; opacity:0.8;">Verde</span>
              </div>
              <div class="bin-drop" data-bin="plastico" style="aspect-ratio:0.9; background:#eab308; border-radius:16px; color:black; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(234,179,8,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">recycling</span>
                 <span style="font-size:0.75rem; font-weight:900;">Plástico/Metal</span>
                 <span style="font-size:0.65rem; font-weight:900; opacity:0.8;">Amarillo</span>
              </div>
              <div class="bin-drop" data-bin="papel" style="aspect-ratio:0.9; background:#3b82f6; border-radius:16px; color:white; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(59,130,246,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">description</span>
                 <span style="font-size:0.75rem; font-weight:800;">Papel</span>
                 <span style="font-size:0.65rem; font-weight:800; opacity:0.8;">Azul</span>
              </div>
              <div class="bin-drop" data-bin="peligroso" style="aspect-ratio:0.9; background:#ef4444; border-radius:16px; color:white; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 6px rgba(239,68,68,0.3); border:3px solid transparent; transition:0.2s;">
                 <span class="material-symbols-rounded" style="font-size:2rem; margin-bottom:4px;">medical_services</span>
                 <span style="font-size:0.75rem; font-weight:800;">Peligrosos</span>
                 <span style="font-size:0.65rem; font-weight:800; opacity:0.8;">Rojo</span>
              </div>
           </div>
        </div>
      </div>
    `;
    container.innerHTML = html;

    const dragItem = document.getElementById('drag-item');
    const feedbackToast = document.getElementById('feedback-toast');

    function handleDrop(binElem) {
      if (!currentDragId) return;
      stopTimer();
      const binType = binElem.getAttribute('data-bin');
      const correctBin = currentItem.bin;

      resetLumiHelp();

      if (correctBin === binType) {
        mistakes = 0;
        if (window.lumiNotifyCorrect) window.lumiNotifyCorrect('game-drag');
        playSound('success');
        score += 10;
        binElem.classList.add('pulse-success');
        feedbackToast.style.background = '#4ade80';
        feedbackToast.textContent = '¡Excelente! +10 ⭐';
        itemsLeft.shift();
      } else {
        mistakes++;
        if (window.lumiNotifyWrong) window.lumiNotifyWrong('game-drag', `¿Dónde va ${currentItem.name}?`, correctBin);
        triggerLumiHelp(currentItem, "¡Lumi te ayuda! 🌿");
        playSound('error');
        binElem.classList.add('shake');
        feedbackToast.style.background = '#ef4444';
        feedbackToast.textContent = '¡Oh no! Caneca equivocada.';
        itemsLeft.push(itemsLeft.shift());
      }

      feedbackToast.style.opacity = '1';
      feedbackToast.style.transform = 'translateY(0)';

      const timeoutId = setTimeout(() => {
        if (feedbackToast) feedbackToast.style.opacity = '0';
        renderState();
      }, 1100);
      window.gameTimeouts.push(timeoutId);
      currentDragId = null;
    }

    if (dragItem) {
      dragItem.addEventListener('touchstart', () => initAudio(), { once: true });
      dragItem.addEventListener('mousedown', () => initAudio(), { once: true });

      dragItem.addEventListener('dragstart', (e) => {
        currentDragId = e.target.getAttribute('data-id');
        e.dataTransfer.setData('text/plain', currentDragId);
        playSound('pop');
        dragItem.classList.add('wobble');
        setTimeout(() => dragItem.style.opacity = '0.5', 0);
      });
      dragItem.addEventListener('dragend', (e) => {
        dragItem.style.opacity = '1';
        dragItem.classList.remove('wobble');
      });

      let initialX, initialY;
      dragItem.addEventListener('touchstart', (e) => {
        currentDragId = e.target.getAttribute('data-id');
        playSound('pop');
        initialX = e.touches[0].clientX - dragItem.getBoundingClientRect().left;
        initialY = e.touches[0].clientY - dragItem.getBoundingClientRect().top;
        dragItem.classList.add('wobble');
        dragItem.style.transform = 'scale(1.1)';
        dragItem.style.transition = 'none';
      }, { passive: false });

      dragItem.addEventListener('touchmove', (e) => {
        e.preventDefault();
        dragItem.style.position = 'fixed';
        dragItem.style.left = (e.touches[0].clientX - initialX) + 'px';
        dragItem.style.top = (e.touches[0].clientY - initialY) + 'px';
      }, { passive: false });

      dragItem.addEventListener('touchend', (e) => {
        dragItem.classList.remove('wobble');
        dragItem.style.transform = 'scale(1)';
        dragItem.style.transition = '0.2s';

        const touch = e.changedTouches[0];
        dragItem.style.display = 'none';
        const elem = document.elementFromPoint(touch.clientX, touch.clientY);
        dragItem.style.display = 'flex';

        const bin = elem ? elem.closest('.bin-drop') : null;
        if (bin) {
          handleDrop(bin);
        } else {
          dragItem.style.position = 'static';
        }
      });
    }

    const bins = document.querySelectorAll('.bin-drop');
    bins.forEach(bin => {
      bin.addEventListener('dragover', (e) => { e.preventDefault(); bin.style.transform = 'scale(1.05)'; bin.style.border = '3px solid white'; });
      bin.addEventListener('dragleave', (e) => { bin.style.transform = 'scale(1)'; bin.style.border = '3px solid transparent'; });
      bin.addEventListener('drop', (e) => { e.preventDefault(); bin.style.transform = 'scale(1)'; bin.style.border = '3px solid transparent'; handleDrop(bin); });
    });
  };

  renderState();
}

// Avatar Customizer
function renderAvatar(container) {
  let localConfig = { ...store.user.avatarConfig };
  let currentTab = localConfig.type;
  const options = store.avatarItems;

  const renderContent = () => {
    const html = `
      <div class="view" style="background: white; padding-bottom: 120px;">
        <div class="top-bar">
          <span class="material-symbols-rounded cursor-pointer" id="btn-back-avatar">close</span>
          <div style="width:24px;"></div>
        </div>
        <div class="px-lg flex-col items-center">
          <h2 style="font-size: 1.5rem; margin-bottom: 8px;">Diseña tu Avatar</h2>
          <p class="text-center" style="font-weight: 600; font-size:0.9rem; margin-bottom: 24px; color:var(--color-text-light);">Personaliza tu personaje para que se parezca a ti, crea un muñeco único o elige un animal divertido.</p>
          
          <div class="w-full" style="display:flex; gap:16px; margin-bottom:24px;">
            <div class="avatar-type-card" data-type="humano" style="flex:1; aspect-ratio:1; background:#dbeafe; border-radius:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; border: ${currentTab === 'humano' ? '4px solid #0284c7' : '4px solid transparent'}; transition:0.2s;">
               <span style="font-size:3rem; line-height:1; display:inline-block; transform: scale(${currentTab === 'humano' ? '1.2' : '1'}); transition:0.2s;">🧒🏽</span>
            </div>
            <div class="avatar-type-card" data-type="muñeco" style="flex:1; aspect-ratio:1; background:#e0e7ff; border-radius:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; border: ${currentTab === 'muñeco' ? '4px solid #4338ca' : '4px solid transparent'}; transition:0.2s;">
               <span style="font-size:3rem; line-height:1; display:inline-block; transform: scale(${currentTab === 'muñeco' ? '1.2' : '1'}); transition:0.2s;">🤖</span>
            </div>
            <div class="avatar-type-card" data-type="animal" style="flex:1; aspect-ratio:1; background:#fce7f3; border-radius:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; border: ${currentTab === 'animal' ? '4px solid #e11d48' : '4px solid transparent'}; transition:0.2s;">
               <span style="font-size:3rem; line-height:1; display:inline-block; transform: scale(${currentTab === 'animal' ? '1.2' : '1'}); transition:0.2s;">🦊</span>
            </div>
          </div>
          <div class="avatar-preview-box" style="border: none; background: transparent;">
             <img class="avatar-preview-img" src="${getDynamicAvatarUrl(currentTab, localConfig)}" alt="Preview" style="border-radius:24px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
          </div>
        </div>
        <div class="px-lg" style="padding-bottom: 32px;">
          <div class="avatar-feature-title">Ropa & Especialidad</div>
          <div class="avatar-pills-container">
            ${options.clothing.map(c => `
              <div class="avatar-pill ${localConfig.clothing === c.id ? 'selected' : ''} ${c.requiresBadge && !store.user.badges.includes(c.requiresBadge) ? 'locked' : ''}" data-category="clothing" data-id="${c.id}">
                ${c.requiresBadge && !store.user.badges.includes(c.requiresBadge) ? '<span class="material-symbols-rounded" style="font-size:16px;">lock</span>' : ''}
                ${c.name}
              </div>
            `).join('')}
          </div>
          <div class="avatar-feature-title">Peinado</div>
          <div class="avatar-pills-container">
            ${options.hair.map(c => `
              <div class="avatar-pill ${localConfig.hair === c.id ? 'selected' : ''}" data-category="hair" data-id="${c.id}">${c.name}</div>
            `).join('')}
          </div>
          <div class="avatar-feature-title">Accesorios</div>
          <div class="avatar-pills-container">
             ${options.accessory.map(c => `
              <div class="avatar-pill ${localConfig.accessory === c.id ? 'selected' : ''}" data-category="accessory" data-id="${c.id}">${c.name}</div>
            `).join('')}
          </div>
          <div class="avatar-feature-title">Expresión</div>
          <div class="avatar-pills-container">
            ${options.expression.map(c => `
              <div class="avatar-pill ${localConfig.expression === c.id ? 'selected' : ''}" data-category="expression" data-id="${c.id}">${c.name}</div>
            `).join('')}
          </div>
        </div>
        <div style="position: fixed; bottom: 0; left: 0; width: 100%; max-width:414px; background: white; border-top: 1px solid #e5e7eb; padding: 16px; display:flex; gap: 12px; z-index: 200;">
           <button class="btn-yellow" id="btn-save-avatar" style="margin:0; box-shadow:none; flex-grow:2; background:#38bdf8; color:white;">Guardar Avatar</button>
           <button class="btn-light" style="margin:0; flex-grow:1; background:#f1f5f9;">Mis Avatares</button>
        </div>
      </div>
    `;
    container.innerHTML = html;

    document.getElementById('btn-back-avatar').addEventListener('click', () => { playSound('pop'); window.app.navigate('profile'); });
    document.getElementById('btn-save-avatar').addEventListener('click', () => {
      playSound('success');
      store.user.avatarConfig = localConfig;
      store.user.avatar = getDynamicAvatarUrl(currentTab, localConfig);
      window.app.navigate('profile');
    });
    document.querySelectorAll('.avatar-type-card').forEach(el => {
      el.addEventListener('click', (e) => {
        playSound('pop');
        currentTab = e.currentTarget.getAttribute('data-type');
        localConfig.type = currentTab;
        renderContent();
      });
    });
    document.querySelectorAll('.avatar-pill:not(.locked)').forEach(el => {
      el.addEventListener('click', (e) => {
        playSound('pop');
        const cat = e.currentTarget.getAttribute('data-category');
        const val = e.currentTarget.getAttribute('data-id');
        localConfig[cat] = val;
        renderContent();
      });
    });
  };
  renderContent();
}

// Chat View
function renderChat(container) {

  // ── Avatar de Lumi ─────────────────────────────────────────────────────────
  const lumiAvatar = store.topics[4].icon;

  // ── Frases de felicitación (aleatorias, no repetidas) ─────────────────────
  const congrats = [
    '¡Excelente trabajo! 🌟','¡Muy bien hecho! 🎉','¡Eres un gran cuidador del planeta! 🌍',
    '¡Cada acierto ayuda a la Tierra! ♻️','¡Lo lograste! ¡Fantástico! 🏆','¡Llevas una racha increíble! 🔥',
    '¡Qué inteligente eres! 🧠','¡Sigue así, vas genial! 💪','¡El planeta te lo agradece! 🌱',
    '¡Eso estuvo PERFECTO! ⭐',
  ];
  let lastCongratIdx = -1;
  const randomCongrat = () => {
    let idx;
    do { idx = Math.floor(Math.random() * congrats.length); } while (idx === lastCongratIdx);
    lastCongratIdx = idx;
    return congrats[idx];
  };

  // ── Contenido exacto de las 6 lecciones ───────────────────────────────────
  const lessonContent = {
    1: {
      title: '¿Qué es reciclar?',
      explain: 'Reciclar es darle una segunda vida a los materiales. Por ejemplo, una botella de plástico puede convertirse en una nueva camiseta o en otra botella. Así ahorramos energía y evitamos contaminar.',
      fun: 'Una botella PET tarda hasta 450 años en descomponerse. ¡Por eso es tan importante reciclarla!',
      hint: 'Piensa en cómo un objeto puede transformarse en algo completamente diferente.',
    },
    2: {
      title: '¿Por qué es importante?',
      explain: 'Reciclar es importante porque: reduce la basura en océanos y bosques, ahorra energía, reduce gases que calientan el planeta y protege a los animales.',
      fun: 'Reciclar aluminio ahorra el 95% de la energía que se necesitaría para fabricar aluminio nuevo.',
      hint: 'Piensa en los animales del mar y qué les pasa con el plástico.',
    },
    3: {
      title: '¿Cómo reciclar en casa?',
      explain: '4 pasos: 1) Separa los residuos por tipo. 2) Limpia y enjuaga los envases. 3) Aplasta las botellas para ahorrar espacio. 4) Lleva los materiales al contenedor correcto.',
      fun: 'Si aplastas las botellas de plástico, ocupan 5 veces menos espacio. ¡Caben muchas más!',
      hint: 'Recuerda que cada color de contenedor tiene un propósito especial.',
    },
    4: {
      title: '¿Qué pasa si no reciclamos?',
      explain: 'Si no reciclamos: la basura se acumula en calles, ríos y océanos; los animales marinos ingieren plástico; se contamina el aire al quemar basura.',
      fun: 'El 80% de la contaminación del océano viene de la tierra firme.',
      hint: 'Imagina qué le pasaría a un río si todo el mundo tirara basura en él.',
    },
    5: {
      title: '¿Sabías esto?',
      explain: 'Datos importantes: el plástico PET tarda 450 años en degradarse, el aluminio se puede reciclar infinitas veces, 1 tonelada de papel reciclado salva 17 árboles, y las pilas son residuos peligrosos.',
      fun: 'El vidrio puede reciclarse infinitas veces sin perder calidad.',
      hint: '¿Cuántos años crees que tarda en descomponerse una bolsa de plástico?',
    },
    6: {
      title: '¡Tu reto verde!',
      explain: 'Los retos diarios son: usar bolsa reutilizable, separar residuos en casa, apagar las luces al salir, cerrar el grifo al jabonarse, y llevar algo al contenedor de reciclaje.',
      fun: 'Si cada persona apagara una bombilla innecesaria, el ahorro de energía sería enorme.',
      hint: 'Empieza con un solo hábito. El más fácil: apagar la luz cuando salgas de un cuarto.',
    },
  };

  // ── Motor de respuesta inteligente ────────────────────────────────────────
  const ctx = window.lumiCtx || {};
  const userName = store.user.name;
  const userStars = store.user.stars;
  const completedIds = (store.user.progress && store.user.progress.completedLessons) || [];
  const memory = { lastTopic: null, turns: 0 };

  const getLumiResponse = (text) => {
    memory.turns++;
    const q = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const has = (...words) => words.some(w => q.includes(w.normalize('NFD').replace(/[\u0300-\u036f]/g, '')));

    // Check if we are waiting for a Yes/No regarding a game explanation!
    if (window.lumiCtx && window.lumiCtx.pendingExplanationItem) {
      const info = window.lumiCtx.pendingExplanationItem;
      if (has('si', 'sí', 'claro', 'por favor', 'ok', 'vale', 'yes', 'explicame', 'explícame')) {
        window.lumiCtx.pendingExplanationItem = null;
        const explanationText = info.itemName.toLowerCase().includes('botella')
          ? `Las botellas de plástico pueden convertirse en muchas cosas nuevas. Por eso deben ir al contenedor ${info.binColor} para que puedan reciclarse. 🌱`
          : `El residuo "${info.itemName}" puede reciclarse o transformarse para darle una nueva vida. Por eso debe ir al contenedor ${info.binColor}. 🌱`;
        return `${explanationText}\n\n¿Quieres intentarlo otra vez?`;
      } else if (has('no', 'nop', 'nunca', 'dejar', 'salir')) {
        window.lumiCtx.pendingExplanationItem = null;
        return `¡Perfecto! Sigue jugando. Estoy aquí si me necesitas. 😊`;
      }
    }

    if (has('hola','buenos','buenas','hey','hi','ola','holi')) {
      const done = completedIds.length;
      const nextLesson = store.lessons.find(l => !completedIds.includes(l.id));
      if (done === 0) return `¡Hola, ${userName}! 🌿 Soy Lumi, tu maestra ecológica. ¿Empezamos la primera lección? Toca "Aprender" y elige la primera tarjeta. ¡Va a ser muy divertido!`;
      if (done === store.lessons.length) return `¡Hola de nuevo, ${userName}! 🏆 ¡Ya completaste TODAS las lecciones! Tienes ${userStars} estrellas. ¿Quieres repasar algún tema o jugar?`;
      return `¡Hola, ${userName}! 😊 Llevas ${done} lecciones y ${userStars} estrellas. ${nextLesson ? `Tu próxima lección es "${nextLesson.topic}". ¿Vamos?` : '¡Sigue así!'}`;
    }

    if (has('progreso','estrellas','nivel','cuantas','avance','completad')) {
      const done = completedIds.length;
      const pct = Math.round(done / store.lessons.length * 100);
      return `📊 Tu progreso, ${userName}:\n⭐ ${userStars} estrellas\n📚 ${done}/${store.lessons.length} lecciones completadas (${pct}%)\n🏅 Nivel ${store.user.level}\n\n${done < store.lessons.length ? `Sigue con "${store.lessons.find(l => !completedIds.includes(l.id))?.topic}". ¡Tú puedes!` : '¡Eres un campeón del reciclaje!'}`;
    }

    for (const [id, lc] of Object.entries(lessonContent)) {
      const lid = parseInt(id);
      if (has(lc.title.toLowerCase().split('?')[0], 'leccion ' + id)) {
        memory.lastTopic = 'lesson_' + id;
        const isDone = completedIds.includes(lid);
        return `📖 **${lc.title}**\n\n${lc.explain}\n\n💡 Dato: ${lc.fun}\n\n${isDone ? `✅ ¡Ya completaste esta lección!` : '¿Quieres practicarla? Ve a "Aprender". ¡Lumi te acompañará!'}`;
      }
    }

    if (has('reciclar','reciclaje','reciclo','segunda vida')) { memory.lastTopic='lesson_1'; return `♻️ ${lessonContent[1].explain}\n\n¿Sabías que ${lessonContent[1].fun}?`; }
    if (has('importante','por que','beneficio','sirve','para que')) { memory.lastTopic='lesson_2'; return `🌍 ${lessonContent[2].explain}\n\n💡 ${lessonContent[2].fun}`; }
    if (has('como reciclar','pasos','en casa','separar','contenedor','caneca','cubo','amarillo','azul','verde')) { memory.lastTopic='lesson_3'; return `🏠 ${lessonContent[3].explain}\n\n💡 ${lessonContent[3].fun}`; }
    if (has('que pasa','no recicla','consecuencia','contaminacion','oceano','basura','mar','rio')) { memory.lastTopic='lesson_4'; return `⚠️ ${lessonContent[4].explain}\n\n🌊 ${lessonContent[4].fun}`; }
    if (has('dato','curioso','sabias','aluminio','pet','vidrio','pila','bateria')) { memory.lastTopic='lesson_5'; return `🤯 ${lessonContent[5].explain}\n\n✨ ${lessonContent[5].fun}`; }
    if (has('reto','habito','verde','diario','que puedo','ayudar','consejo','tip')) { memory.lastTopic='lesson_6'; return `✅ ${lessonContent[6].explain}\n\n💡 ${lessonContent[6].fun}\n\n¡Empieza hoy con uno solo, ${userName}!`; }

    if (has('juego','jugar','clasificar','arrastrar','drag','volver a jugar')) {
      return `🎮 ¡El "Reciclaje Divertido" está en la sección de Juegos!\n🟡 Amarillo = Plástico\n🔵 Azul = Papel\n🟢 Verde = Vidrio\n⚪ Gris = Orgánicos\n🟠 Naranja = Especiales\n\n¿Quieres ir a jugar ahora?`;
    }
    if (has('animal','tortuga','ballena','pez','especie','extincion')) {
      return `🐢 ¡Los animales marinos sufren mucho por el plástico! Las tortugas confunden las bolsas con medusas.\n\n🐋 Las ballenas también terminan con plástico en su estómago. Al reciclar correctamente, ¡tú las proteges!`;
    }
    if (has('energia','solar','panel','renovable','electricidad')) {
      return `☀️ ¡La energía solar convierte la luz del sol en electricidad sin contaminar!\n\nReciclar también ahorra energía: reciclar aluminio usa 95% menos energía que fabricarlo nuevo. ¡Dos formas de cuidar el planeta!`;
    }
    if (has('agua','grifo','ahorrar agua','hidrico')) {
      return `💧 ¡El agua es un tesoro! Solo el 3% del agua del planeta es dulce.\n\nPuedes ahorrar agua cerrando el grifo mientras te lavas los dientes (¡ahorras 9 litros por minuto!). Reciclar papel también ahorra miles de litros. 🌊`;
    }
    if (has('arbol','bosque','plantar','madera','selva')) {
      return `🌳 Los árboles son los pulmones del planeta. ¡Reciclar 1 tonelada de papel salva 17 árboles!\n\nPlantar un árbol puede absorber hasta 22 kg de CO₂ al año. 🌱`;
    }
    if (has('gracias','chevere','genial','cool','excelente','bacano')) {
      return `¡De nada, ${userName}! 😊 ¡Eso es lo que más me gusta: enseñar! ¿Tienes otra pregunta o quieres seguir con tus lecciones?`;
    }
    if (has('equivoque','falle','error','no pase','mal','incorrecto','perdi','perdí')) {
      if (ctx.lastQuestion && ctx.correctAnswer) {
        const correctColor = getBinColorAndName(ctx.correctAnswer);
        window.lumiCtx.pendingExplanationItem = {
          itemName: ctx.lastQuestion.replace('¿Dónde va ', '').replace('?', ''),
          binColor: correctColor,
          binKey: ctx.correctAnswer
        };
        return `¡Casi lo logras, ${userName}! 😊 Veo que tuviste dudas con: "${ctx.lastQuestion}".\n\n¿Quieres que te explique por qué va en el contenedor ${correctColor}?`;
      }
      const hint = ctx.currentLesson ? lessonContent[ctx.currentLesson]?.hint : 'Recuerda: 🟡 amarillo para plástico, 🔵 azul para papel, 🟢 verde para vidrio.';
      return `¡Casi lo logras, ${userName}! 😊 No te preocupes, así es como aprendemos.\n\n💡 Pista: ${hint}`;
    }

    const fallbacks = [
      `Mmm, esa pregunta es muy interesante, ${userName}. 🤔 Puedo ayudarte con reciclaje, contenedores, animales, energía o tu progreso. ¿Sobre qué quieres saber?`,
      `¡Interesante! Pregúntame sobre las 6 lecciones, los contenedores de colores, por qué reciclar, o cómo puedes ayudar en casa. 🌿`,
      `No tengo esa respuesta todavía, ${userName}. 🌱 ¡Pero sé mucho sobre reciclaje, agua, árboles y animales! ¿Empeas por ahí?`,
    ];
    return fallbacks[memory.turns % fallbacks.length];
  };
  // ── Sugerencias contextuales ───────────────────────────────────────────────
  const nextLesson = store.lessons.find(l => !completedIds.includes(l.id));
  const suggestions = [
    nextLesson ? `¿De qué trata "${nextLesson.topic}"?` : '¿Qué datos curiosos hay?',
    '¿Cómo separo la basura?', 'Dame un consejo verde',
    '¿Cómo van mis estrellas?', '¿Qué le pasa al océano?',
  ];

  // ── HTML ───────────────────────────────────────────────────────────────────
  container.innerHTML = `
    <div style="background:#f0fdf4;height:100%;display:flex;flex-direction:column;padding-bottom:0;">

      <!-- Top bar con avatar real de Lumi -->
      <div style="background:linear-gradient(135deg,#065f46,#059669);padding:14px 16px;display:flex;align-items:center;gap:12px;flex-shrink:0;box-shadow:0 2px 12px rgba(5,150,105,0.3);">
        <span class="material-symbols-rounded" style="color:white;cursor:pointer;" onclick="playSound('pop');window.app.navigate('inicio')">arrow_back</span>
        <div style="position:relative;">
          <img src="${lumiAvatar}" alt="Lumi"
            style="width:50px;height:50px;border-radius:50%;object-fit:cover;border:3px solid #a7f3d0;box-shadow:0 2px 10px rgba(0,0,0,0.25);background:#d1fae5;">
          <div style="position:absolute;bottom:1px;right:1px;width:13px;height:13px;background:#4ade80;border-radius:50%;border:2px solid #065f46;"></div>
        </div>
        <div style="flex-grow:1;">
          <div style="color:white;font-weight:900;font-size:1.05rem;">Lumi 🌿</div>
          <div style="color:#a7f3d0;font-size:0.72rem;font-weight:700;">● En línea · Tu maestra ecológica</div>
        </div>
        <div style="background:rgba(255,255,255,0.18);border-radius:12px;padding:6px 12px;text-align:center;">
          <div style="color:#fde68a;font-size:1rem;font-weight:900;">⭐ ${userStars}</div>
          <div style="color:#a7f3d0;font-size:0.6rem;font-weight:700;">estrellas</div>
        </div>
      </div>

      <!-- Mensajes -->
      <div id="chat-messages" style="flex-grow:1;padding:16px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;">
        ${store.chatHistory.map(msg => `
          <div style="display:flex;justify-content:${msg.sender === 'bot' ? 'flex-start' : 'flex-end'};align-items:flex-end;gap:8px;">
            ${msg.sender === 'bot' ? `<img src="${lumiAvatar}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid #a7f3d0;">` : ''}
            <div style="max-width:78%;padding:11px 15px;
              border-radius:${msg.sender === 'bot' ? '18px 18px 18px 4px' : '18px 18px 4px 18px'};
              background:${msg.sender === 'bot' ? 'white' : 'linear-gradient(135deg,#059669,#34d399)'};
              color:${msg.sender === 'bot' ? '#1f2937' : 'white'};
              font-weight:600;font-size:0.88rem;line-height:1.55;
              box-shadow:0 2px 8px rgba(0,0,0,0.08);white-space:pre-line;">
              ${msg.text}
            </div>
          </div>`).join('')}
        <!-- Typing indicator -->
        <div id="typing-indicator" style="display:none;align-items:flex-end;gap:8px;">
          <img src="${lumiAvatar}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid #a7f3d0;">
          <div style="background:white;border-radius:18px 18px 18px 4px;padding:12px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
            <div style="display:flex;gap:4px;align-items:center;">
              <div style="width:8px;height:8px;border-radius:50%;background:#34d399;animation:dotBounce 1s infinite;"></div>
              <div style="width:8px;height:8px;border-radius:50%;background:#34d399;animation:dotBounce 1s 0.2s infinite;"></div>
              <div style="width:8px;height:8px;border-radius:50%;background:#34d399;animation:dotBounce 1s 0.4s infinite;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sugerencias -->
      <div id="lumi-suggestions" style="padding:8px 12px 4px;display:flex;gap:8px;overflow-x:auto;flex-shrink:0;scrollbar-width:none;">
        ${suggestions.map(s => `
          <button onclick="window.lumiUseSuggestion('${s.replace(/'/g,"&#39;")}')"
            style="white-space:nowrap;background:white;border:1.5px solid #6ee7b7;color:#065f46;
              border-radius:99px;padding:7px 14px;font-size:0.78rem;font-weight:800;
              cursor:pointer;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.07);">
            ${s}
          </button>`).join('')}
      </div>

      <!-- Input -->
      <div style="background:white;padding:12px 16px;padding-bottom:max(12px,env(safe-area-inset-bottom));
        display:flex;gap:10px;align-items:center;border-top:1px solid #d1fae5;flex-shrink:0;">
        <input type="text" id="chat-input" placeholder="Pregúntale a Lumi..." autocomplete="off"
          style="flex-grow:1;background:#f0fdf4;border:1.5px solid #a7f3d0;border-radius:99px;
            padding:12px 18px;font-size:0.9rem;font-family:inherit;font-weight:700;
            color:#065f46;outline:none;">
        <button id="chat-send"
          style="width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#059669,#34d399);
            border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;
            box-shadow:0 4px 12px rgba(5,150,105,0.35);flex-shrink:0;">
          <span class="material-symbols-rounded" style="color:white;font-size:20px;">send</span>
        </button>
      </div>
    </div>
    <style>
      @keyframes dotBounce{0%,80%,100%{transform:scale(0.7);opacity:0.5}40%{transform:scale(1.2);opacity:1}}
      #chat-messages::-webkit-scrollbar{display:none}
      #lumi-suggestions::-webkit-scrollbar{display:none}
    </style>
  `;

  const msgs = document.getElementById('chat-messages');
  msgs.scrollTop = msgs.scrollHeight;

  const addMessage = (text, sender) => {
    store.chatHistory.push({ sender, text });
    const wrapper = document.createElement('div');
    wrapper.style.cssText = `display:flex;justify-content:${sender==='bot'?'flex-start':'flex-end'};align-items:flex-end;gap:8px;animation:fadeIn 0.3s ease;`;
    if (sender === 'bot') {
      const av = document.createElement('img');
      av.src = lumiAvatar;
      av.style.cssText = 'width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid #a7f3d0;';
      wrapper.appendChild(av);
    }
    const bubble = document.createElement('div');
    bubble.style.cssText = `max-width:78%;padding:11px 15px;border-radius:${sender==='bot'?'18px 18px 18px 4px':'18px 18px 4px 18px'};background:${sender==='bot'?'white':'linear-gradient(135deg,#059669,#34d399)'};color:${sender==='bot'?'#1f2937':'white'};font-weight:600;font-size:0.88rem;line-height:1.55;box-shadow:0 2px 8px rgba(0,0,0,0.08);white-space:pre-line;`;
    bubble.textContent = text;
    wrapper.appendChild(bubble);
    const typing = document.getElementById('typing-indicator');
    msgs.insertBefore(wrapper, typing);
    msgs.scrollTop = msgs.scrollHeight;
  };

  const addButtons = (buttons) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;padding-left:40px;margin-top:-4px;flex-wrap:wrap;animation:fadeIn 0.3s ease;';
    buttons.forEach(({label, color, onClick}) => {
      const btn = document.createElement('button');
      btn.textContent = label;
      btn.style.cssText = `background:${color||'linear-gradient(135deg,#059669,#34d399)'};color:white;border:none;border-radius:99px;padding:9px 20px;font-size:0.85rem;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.12);`;
      btn.onclick = () => { row.remove(); onClick(); };
      row.appendChild(btn);
    });
    const typing = document.getElementById('typing-indicator');
    msgs.insertBefore(row, typing);
    msgs.scrollTop = msgs.scrollHeight;
  };

  const typing = () => document.getElementById('typing-indicator');

  const sendMsg = (text) => {
    if (!text.trim()) return;
    playSound('pop');
    addMessage(text, 'user');
    document.getElementById('chat-input').value = '';
    const sugs = document.getElementById('lumi-suggestions');
    if (sugs) sugs.style.display = 'none';

    const ti = typing();
    if (ti) ti.style.display = 'flex';
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      const ti2 = typing();
      if (!ti2) return;
      ti2.style.display = 'none';

      const q = text.toLowerCase();
      const response = getLumiResponse(text);
      const isSuccess = q.includes('acerte') || q.includes('gane') || q.includes('logre');
      playSound('success');
      addMessage(isSuccess ? `${randomCongrat()}\n\n${response}` : response, 'bot');

      // Botones Sí/No para errores
      if (q.includes('equivoque') || q.includes('falle') || q.includes('error') || q.includes('mal')) {
        setTimeout(() => {
          addButtons([
            { label: '✅ Sí, explícame', onClick: () => {
              const lessonId = window.lumiCtx && window.lumiCtx.currentLesson;
              const lc = lessonContent[lessonId] || lessonContent[1];
              const ti3 = typing(); if (ti3) ti3.style.display = 'flex';
              setTimeout(() => {
                const ti4 = typing(); if (ti4) ti4.style.display = 'none';
                addMessage(`¡Claro! 🌱\n\n${lc.explain}\n\n💡 ${lc.fun}\n\n¡Ahora lo tienes! ¿Intentamos de nuevo?`, 'bot');
                setTimeout(() => addButtons([{ label: '🎮 Volver a jugar', onClick: () => { playSound('pop'); window.app.navigate('games'); } }]), 300);
              }, 800);
            }},
            { label: '❌ No, seguir', color: 'linear-gradient(135deg,#9ca3af,#6b7280)', onClick: () => {
              const ti3 = typing(); if (ti3) ti3.style.display = 'flex';
              setTimeout(() => { const ti4 = typing(); if (ti4) ti4.style.display = 'none'; addMessage(`¡Perfecto! 😊 Sigue jugando. ¡Estoy aquí si me necesitas, ${userName}!`, 'bot'); }, 600);
            }},
          ], 400);
        }, 400);
      }

      // Auto-ayuda tras 2 fallos consecutivos
      if (window.lumiCtx && window.lumiCtx.consecutiveFails >= 2 && !window.lumiCtx.hintGiven) {
        window.lumiCtx.hintGiven = true;
        const lessonId = window.lumiCtx.currentLesson;
        const hint = lessonContent[lessonId]?.hint || 'Recuerda: 🟡 amarillo para plástico, 🔵 azul para papel, 🟢 verde para vidrio.';
        setTimeout(() => {
          addMessage(`😊 Parece que esta pregunta es un poco difícil. ¡No te rindas!\n\n💡 Pista: ${hint}`, 'bot');
          setTimeout(() => addButtons([{
            label: '📖 Explicación completa',
            onClick: () => {
              const lc = lessonContent[lessonId] || lessonContent[1];
              const ti3 = typing(); if (ti3) ti3.style.display = 'flex';
              setTimeout(() => { const ti4 = typing(); if (ti4) ti4.style.display = 'none'; addMessage(`¡Aquí va la explicación completa! 🌟\n\n${lc.explain}`, 'bot'); }, 800);
            }
          }]), 400);
        }, 1200);
      }
    }, 700 + Math.random() * 700);
  };

  window.lumiUseSuggestion = (text) => { sendMsg(text); };
  document.getElementById('chat-send').addEventListener('click', () => sendMsg(document.getElementById('chat-input').value));
  document.getElementById('chat-input').addEventListener('keypress', e => { if (e.key === 'Enter') sendMsg(document.getElementById('chat-input').value); });

  if (window.lumiCtx && window.lumiCtx.awaitingGameExplanation) {
    const info = window.lumiCtx.awaitingGameExplanation;
    delete window.lumiCtx.awaitingGameExplanation;
    setTimeout(() => {
      addButtons([
        {
          label: 'Sí ✅',
          onClick: () => {
            const ti = typing(); if (ti) ti.style.display = 'flex';
            setTimeout(() => {
              const ti2 = typing(); if (ti2) ti2.style.display = 'none';
              const explanationText = info.itemName.toLowerCase().includes('botella')
                ? `Las botellas de plástico pueden convertirse en muchas cosas nuevas. Por eso deben ir al contenedor ${info.binColor} para que puedan reciclarse. 🌱`
                : `El residuo "${info.itemName}" puede reciclarse o transformarse para darle una nueva vida. Por eso debe ir al contenedor ${info.binColor}. 🌱`;
              addMessage(explanationText, 'bot');
              setTimeout(() => {
                addMessage('¿Quieres intentarlo otra vez?', 'bot');
                addButtons([{
                  label: 'Volver a jugar',
                  onClick: () => { playSound('pop'); window.app.navigate('game-drag'); }
                }]);
              }, 400);
            }, 600);
          }
        },
        {
          label: 'No ❌',
          color: 'linear-gradient(135deg,#9ca3af,#6b7280)',
          onClick: () => {
            const ti = typing(); if (ti) ti.style.display = 'flex';
            setTimeout(() => {
              const ti2 = typing(); if (ti2) ti2.style.display = 'none';
              addMessage('¡Perfecto! Sigue jugando. Estoy aquí si me necesitas. 😊', 'bot');
            }, 500);
          }
        }
      ]);
    }, 300);
  }
}

class AppRouter {
  constructor() {
    this.container = document.getElementById('view-container');
    this.navEl = document.getElementById('bottom-nav');
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        playSound('pop');
        this.navigate(e.currentTarget.getAttribute('data-tab'));
      });
    });
    this.createFAB();
    this.init();
  }

  createFAB() {
    if (document.getElementById('fab-chat')) return;
    const fab = document.createElement('div');
    fab.id = 'fab-chat';
    fab.innerHTML = `<img src="${store.topics[4].icon}" style="width: 58px; height: 58px; border-radius: 50%; object-fit: cover; border: 3px solid white; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);">`;
    Object.assign(fab.style, {
      position: 'absolute', bottom: '100px', right: '24px', width: '64px', height: '64px',
      background: 'var(--color-success)', borderRadius: '50%', cursor: 'pointer', zIndex: '100',
      display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s',
      boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)'
    });
    fab.addEventListener('click', () => { playSound('pop'); this.navigate('chat'); });
    document.getElementById('app-container').appendChild(fab);
  }

  init() { this.navigate('inicio'); }

  updateNavState(route) {
    const fab = document.getElementById('fab-chat');

    // Always reset tooltip & animations if fab exists
    if (fab) {
      fab.classList.remove('wobble');
      fab.style.boxShadow = '0 4px 12px rgba(34, 197, 94, 0.4)';
      let tip = document.getElementById('fab-help-tooltip');
      if (tip) tip.remove();
      fab.onclick = () => { playSound('pop'); this.navigate('chat'); };
    }

    if (route === 'chat' || route === 'avatar') {
      this.navEl.classList.add('hidden');
      if (fab) fab.style.display = 'none';
      return;
    }

    if (route === 'game-drag' || route === 'game-quiz') {
      this.navEl.classList.add('hidden');
      if (fab) {
        fab.style.display = 'flex';
        fab.style.bottom = '24px';
      }
      return;
    }

    this.navEl.classList.remove('hidden');
    if (fab) {
      fab.style.display = 'flex';
      fab.style.bottom = '100px';
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      const tabMap = { 'inicio': 'home', 'juegos': 'games', 'perfil': 'profile', 'aprender': 'home' };
      if (item.getAttribute('data-tab') === (tabMap[route] || route)) {
        item.classList.add('active');
      }
    });
  }

  navigate(route) {
    if (this.currentRoute === 'game-drag' && route !== 'game-drag') {
      if (window.gameInterval) {
        clearInterval(window.gameInterval);
        window.gameInterval = null;
      }
      if (window.gameTimeouts) {
        window.gameTimeouts.forEach(id => clearTimeout(id));
        window.gameTimeouts.length = 0;
      }
    }

    this.container.innerHTML = '';
    this.updateNavState(route);
    this.currentRoute = route;

    if (route === 'lessons') {
      renderLessonList(this.container);
      return;
    }
    if (route.startsWith('lesson/')) {
      const lessonId = route.split('/')[1];
      renderLesson(this.container, lessonId);
      return;
    }
    switch (route) {
      case 'home': case 'inicio': renderInicio(this.container); break;
      case 'aprender': renderAprender(this.container); break;
      case 'profile': case 'perfil': renderPerfil(this.container); break;
      case 'games': case 'juegos': renderJuegos(this.container); break;
      case 'chat': renderChat(this.container); break;
      case 'avatar': renderAvatar(this.container); break;
      case 'game-drag': renderGameDrag(this.container); break;
      case 'game-quiz': if (window.renderGameQuiz) window.renderGameQuiz(this.container); else console.error("renderGameQuiz not loaded"); break;
      case 'rewards': case 'recompensas': if (window.renderRecompensas) window.renderRecompensas(this.container); else console.error("renderRecompensas not loaded"); break;
      default: this.container.innerHTML = '<h2 style="padding:2rem;">En desarrollo</h2>';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => { window.app = new AppRouter(); });
