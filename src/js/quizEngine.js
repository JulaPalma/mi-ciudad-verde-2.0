// quizEngine.js
// Lógica del juego "Quiz Ecológico" de Mi Ciudad Verde

window.renderGameQuiz = function(container) {
  if (window.lumiSetGame) window.lumiSetGame('quiz');
  
  const questions = window.quizQuestions;
  if (!questions || questions.length === 0) {
    container.innerHTML = `<h2 style="padding:2rem; text-align:center; color:#ef4444;">Error: No se cargaron las preguntas del Quiz.</h2>`;
    return;
  }

  let currentIdx = 0;
  let correctCount = 0;
  let attempts = 0;

  function triggerLumiHelpQuiz(questionText) {
    const fab = document.getElementById('fab-chat');
    if (!fab) return;
    fab.classList.add('wobble');
    fab.style.boxShadow = '0 0 25px #4ade80';

    let old = document.getElementById('fab-help-tooltip');
    if (old) old.remove();

    const tooltip = document.createElement('div');
    tooltip.id = 'fab-help-tooltip';
    tooltip.innerHTML = '¡Lumi te ayuda! 🌿';
    Object.assign(tooltip.style, {
      position: 'absolute', bottom: '80px', right: '-12px', background: 'white', color: '#047857',
      padding: '10px 20px', borderRadius: '16px', borderBottomRightRadius: '4px',
      fontWeight: '900', border: '3px solid #4ade80', animation: 'popIn 0.3s ease-out',
      whiteSpace: 'nowrap', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    });
    fab.appendChild(tooltip);

    fab.onclick = () => {
      playSound('pop');
      store.chatHistory.push({ sender: 'user', text: `Tengo dudas con la pregunta: ${questionText}` });
      store.chatHistory.push({ sender: 'bot', text: `¡No te preocupes! 🌱 Todos aprendemos practicando.\n\n¿Quieres que te explique la respuesta?` });
      
      window.lumiCtx.awaitingGameExplanation = {
        itemName: questionText,
        binColor: 'correcta',
        binKey: 'quiz'
      };

      window.lumiCtx.pendingExplanationItem = {
        itemName: questionText,
        binColor: 'correcta'
      };

      window.app.navigate('chat');
    };
  }

  function resetLumiHelpQuiz() {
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
    // 1. Fin del Quiz
    if (currentIdx >= questions.length) {
      playSound('success'); playSound('success');
      resetLumiHelpQuiz();

      const starsEarned = correctCount * 5;
      store.user.stars += starsEarned;

      let isHeroUnlocked = false;
      if (correctCount === 5 && !store.user.badges.includes('badge_hero')) {
        store.user.badges.push('badge_hero');
        isHeroUnlocked = true;
      }
      store.saveProgress();

      const finalSpeech = window.lumi.getFinalMessage(correctCount, questions.length);
      const finalLumiBubble = window.lumi.lumiSay(finalSpeech);

      container.innerHTML = `
        <div class="view" style="background:#f0fdf4; justify-content:center; align-items:center; min-height:100vh; padding: 24px; text-align:center; overflow-y:auto;">
           <div style="font-size:6rem; animation: popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards; margin-bottom:16px;">🏆</div>
           
           <div style="margin-bottom:20px; width:100%; max-width:400px; margin-left:auto; margin-right:auto;">
             ${finalLumiBubble}
           </div>

           <h2 style="font-size:1.8rem; color:#065f46; font-weight:900; margin-top:16px;">¡Quiz Completado!</h2>
           <p style="color:#047857; font-weight:800; font-size:1.1rem; margin-top:4px; margin-bottom:24px;">Puntuación: ${correctCount} de ${questions.length} correctas.</p>
           
           <div style="background:white; border-radius:24px; padding:20px; box-shadow:0 10px 25px rgba(0,0,0,0.05); margin-bottom:32px; border:2px solid #a7f3d0; max-width:320px; margin-left:auto; margin-right:auto;">
             <div style="font-size:0.95rem; font-weight:800; color:#374151;">Estrellas Ganadas:</div>
             <div style="font-size:2.2rem; font-weight:900; color:#fbbf24; margin:8px 0;">⭐ +${starsEarned} estrellas</div>
             ${isHeroUnlocked ? `
               <div style="margin-top:16px; border-top:1.5px dashed #a7f3d0; padding-top:16px;">
                 <div style="font-size:2.5rem; animation: wobble 1.5s infinite;">🦸‍♂️</div>
                 <div style="font-weight:900; color:#065f46; font-size:1rem; margin-top:6px;">¡Logro Desbloqueado!</div>
                 <div style="font-weight:800; color:#6b7280; font-size:0.85rem; margin-top:4px;">Superhéroe Ecológico (Capa de Superhéroe desbloqueada)</div>
               </div>` : ''}
           </div>

           <button class="btn-yellow" id="btn-quiz-finish" style="width:auto; padding:16px 48px; border-radius:99px; background:linear-gradient(135deg,#fbbf24,#d97706); box-shadow:0 4px 0 #ca8a04; color:white; font-size:1.1rem; font-weight:900; cursor:pointer;">Volver a Juegos</button>
        </div>
      `;

      // Efecto Confeti
      for (let i = 0; i < 40; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        Object.assign(c.style, {
          left: Math.random() * 100 + 'vw',
          background: ['#f43f5e','#3b82f6','#10b981','#fbbf24','#8b5cf6'][Math.floor(Math.random() * 5)],
          animationDelay: Math.random() * 2 + 's'
        });
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 4000);
      }

      document.getElementById('btn-quiz-finish').addEventListener('click', () => {
        playSound('pop');
        window.app.navigate('juegos');
      });
      return;
    }

    const currentQ = questions[currentIdx];
    const greetingText = window.lumi.getGreeting();
    const lumiBubbleHtml = window.lumi.lumiSay(greetingText);
    const scoreStars = correctCount * 5;
    const currentQNumber = currentIdx + 1;
    const totalQuestions = questions.length;
    const progressPercent = (currentIdx / totalQuestions) * 100;

    // Generate options HTML prior to setting innerHTML to avoid nested template literal parsing issues
    const optionsHtml = currentQ.opciones.map((opt, i) => {
      return `
        <button class="quiz-opt-btn" data-index="${i}" style="background:white; border:2px solid #d1fae5; border-radius:18px; padding:14px 20px; font-size:0.95rem; font-weight:800; color:#374151; cursor:pointer; text-align:left; transition:all 0.2s; box-shadow:0 3px 6px rgba(0,0,0,0.03); outline:none;">
          ${opt}
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="view" style="background:#f0fdf4; height:100vh; overflow-y:auto; display:flex; flex-direction:column; padding-bottom: 24px;">
        
        <!-- Barra Superior -->
        <div class="top-bar" style="background:white; border-bottom:1px solid #e5e7eb; padding-bottom:12px; padding-top:12px; flex-shrink:0;">
          <span class="material-symbols-rounded cursor-pointer" onclick="window.app.navigate('juegos'); playSound('pop');">arrow_back</span>
          <div class="title" style="flex-grow:1; text-align:center; font-size:1.1rem; font-weight:900; color:#065f46;">Quiz Ecológico ❓</div>
          <div style="font-weight:900; color:#ca8a04; font-size:1.1rem;">⭐ ${scoreStars}</div>
        </div>

        <div style="padding:16px; flex-grow:1; display:flex; flex-direction:column; justify-content:flex-start; gap:16px;">
          
          <!-- Progreso -->
          <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.85rem; color:#047857;">
            <span>Pregunta ${currentQNumber} de ${totalQuestions}</span>
            <span>Aciertos: ${correctCount}/${currentIdx}</span>
          </div>
          <div style="height:8px; background:#d1fae5; border-radius:99px; overflow:hidden;">
            <div style="height:100%; width:${progressPercent}%; background:linear-gradient(90deg,#34d399,#059669); border-radius:99px; transition:width 0.4s;"></div>
          </div>

          <!-- Lumi speech bubble -->
          <div id="lumi-bubble-wrapper" style="margin-top:8px;">
            ${lumiBubbleHtml}
          </div>

          <!-- Pregunta Card -->
          <div style="background:white; border-radius:24px; padding:20px; box-shadow:0 6px 16px rgba(0,0,0,0.04); border:2px solid #a7f3d0; margin-top:4px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:900; font-size:0.75rem; color:#b45309; text-transform:uppercase;">
              <span>Categoría: ${currentQ.categoria}</span>
              <span>Dificultad: ${currentQ.dificultad}</span>
            </div>
            <h3 style="color:#1f2937; font-size:1.1rem; font-weight:900; line-height:1.45; text-align:center; margin:0;">${currentQ.pregunta}</h3>
          </div>

          <!-- Opciones Grid -->
          <div id="quiz-options-container" style="display:flex; flex-direction:column; gap:10px; margin-top:8px;">
            ${optionsHtml}
          </div>

          <div id="quiz-feedback-banner" style="display:none; border-radius:18px; padding:14px; text-align:center; font-weight:900; color:white; font-size:0.95rem; animation:popIn 0.3s ease; line-height:1.4;"></div>
        </div>
      </div>
    `;

    // Hook listeners
    const buttons = container.querySelectorAll('.quiz-opt-btn');
    const banner = container.querySelector('#quiz-feedback-banner');
    const bubbleWrapper = container.querySelector('#lumi-bubble-wrapper');

    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const chosenIdx = parseInt(e.currentTarget.getAttribute('data-index'));
        const isCorrect = chosenIdx === currentQ.respuestaCorrecta;

        if (isCorrect) {
          // Acierto
          correctCount++;
          playSound('success');
          if (window.lumiNotifyCorrect) window.lumiNotifyCorrect('game-quiz');
          resetLumiHelpQuiz();

          e.currentTarget.style.background = '#d1fae5';
          e.currentTarget.style.borderColor = '#34d399';
          e.currentTarget.style.color = '#065f46';
          buttons.forEach(b => b.disabled = true);

          // Actualizar Lumi Bubble
          const successSpeech = window.lumi.getCorrectMessage(currentQ, currentQ.opciones[currentQ.respuestaCorrecta]);
          bubbleWrapper.innerHTML = window.lumi.lumiSay(successSpeech);

          banner.style.display = 'block';
          banner.style.background = '#10b981';
          banner.innerHTML = `🌟 ¡Excelente! ¡Lo lograste! +5 ⭐`;

          // Partículas de confeti
          for (let k = 0; k < 12; k++) {
            const p = document.createElement('div');
            p.className = 'confetti';
            Object.assign(p.style, {
              left: (Math.random() * 80 + 10) + 'vw',
              top: '80vh',
              background: '#fbbf24',
              width: '8px', height: '8px',
              animationDuration: '1.2s'
            });
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 1200);
          }

          setTimeout(() => {
            currentIdx++;
            attempts = 0;
            renderState();
          }, 4500);

        } else {
          // Error
          attempts++;
          playSound('error');
          if (window.lumiNotifyWrong) window.lumiNotifyWrong('game-quiz', currentQ.pregunta, currentQ.opciones[currentQ.respuestaCorrecta]);

          e.currentTarget.style.background = '#fee2e2';
          e.currentTarget.style.borderColor = '#f87171';
          e.currentTarget.style.color = '#991b1b';
          e.currentTarget.disabled = true; // Deshabilitar solo la opción incorrecta elegida

          if (attempts === 1) {
            // Primer error: pista 1
            const hint1 = window.lumi.getHint(1, currentQ);
            bubbleWrapper.innerHTML = window.lumi.lumiSay(hint1);
            
            // Re-habilitar los botones restantes
            buttons.forEach(b => {
              if (parseInt(b.getAttribute('data-index')) !== chosenIdx) {
                b.disabled = false;
              }
            });
            triggerLumiHelpQuiz(currentQ.pregunta);

          } else if (attempts === 2) {
            // Segundo error: pista 2
            const hint2 = window.lumi.getHint(2, currentQ);
            bubbleWrapper.innerHTML = window.lumi.lumiSay(hint2);
            
            // Re-habilitar los botones restantes
            buttons.forEach(b => {
              const bIdx = parseInt(b.getAttribute('data-index'));
              // Mantener deshabilitados los ya intentados
              if (b.style.background !== 'rgb(254, 226, 226)' && bIdx !== chosenIdx) {
                b.disabled = false;
              }
            });
            triggerLumiHelpQuiz(currentQ.pregunta);

          } else if (attempts >= 3) {
            // Tercer error: explicación final y pasar de pregunta
            buttons.forEach(b => b.disabled = true);
            const explanationSpeech = window.lumi.getExplanation(currentQ);
            bubbleWrapper.innerHTML = window.lumi.lumiSay(explanationSpeech);

            banner.style.display = 'block';
            banner.style.background = '#3b82f6';
            banner.innerHTML = `📘 Aprendamos sobre esto juntos...`;

            resetLumiHelpQuiz();

            setTimeout(() => {
              currentIdx++;
              attempts = 0;
              renderState();
            }, 6000);
          }
        }
      });
    });
  };

  renderState();
};
