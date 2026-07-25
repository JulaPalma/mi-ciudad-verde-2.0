import { store } from '../store.js';
import { MascotBubble } from '../components/MascotBubble.js';

export function renderLessonView(container, lessonId, navigate, showReward) {
    const lesson = store.lessons.find(l => l.id === lessonId);
    if (!lesson) {
        navigate('home');
        return;
    }

    // Top Bar
    const navHtml = `
    <div class="flex items-center justify-between p-md text-primary" style="background: white; border-bottom: 2px solid var(--color-primary-soft);">
      <button id="lesson-back-btn" class="btn-icon" style="box-shadow:none; border: 2px solid var(--color-primary-soft);"><span class="material-symbols-rounded">close</span></button>
      <div class="progress-dots flex gap-sm" style="color: var(--color-success);">
        <span class="material-symbols-rounded" style="font-size:16px;">circle</span>
        <span class="material-symbols-rounded" style="font-size:16px; color: var(--color-primary-soft);">circle</span>
        <span class="material-symbols-rounded" style="font-size:16px; color: var(--color-primary-soft);">circle</span>
      </div>
      <div style="width:48px;"></div> <!-- Spacer -->
    </div>
  `;

    // Content
    const contentHtml = `
    <div class="p-lg flex-col gap-lg" style="flex-grow: 1;">
      
      ${MascotBubble(lesson.content.intro)}
      
      <div class="card items-center text-center animate-pop-in" style="border: 4px solid var(--color-primary-soft); padding: 2rem; background: var(--color-primary-soft);">
         <span class="material-symbols-rounded" style="font-size: 80px; color: #0284c7;">water_bottle</span>
         <h2 style="margin-top: 1rem; color: #0369a1;">${lesson.content.question}</h2>
      </div>

      <div class="options-grid flex-col gap-md" style="margin-top: 1rem;" id="options-container">
        ${lesson.content.options.map(opt => `
           <button class="btn-large lesson-option" data-value="${opt.value}" style="background: white; color: var(--color-text-dark); justify-content: flex-start; padding: 20px; border: 2px solid var(--color-primary-soft); box-shadow: 0 4px 0 var(--color-primary-soft);">
             <span class="material-symbols-rounded text-primary" style="font-size: 32px; margin-right: 12px; color: ${opt.value === 'yellow' ? '#ca8a04' : (opt.value === 'blue' ? '#2563eb' : '#16a34a')}">delete</span>
             ${opt.text}
           </button>
        `).join('')}
      </div>
      
    </div>
  `;

    container.innerHTML = navHtml + contentHtml;

    // Evts
    document.getElementById('lesson-back-btn').addEventListener('click', () => navigate('home'));

    document.querySelectorAll('.lesson-option').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.getAttribute('data-value');

            if (val === lesson.content.correctBin) {
                // Correct Answer Routine
                e.currentTarget.style.backgroundColor = 'var(--color-success)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = 'var(--color-success-dark)';
                e.currentTarget.style.boxShadow = '0 4px 0 var(--color-success-dark)';

                setTimeout(() => {
                    store.completeLesson(lessonId);
                    showReward(lesson.rewardStars, () => {
                        navigate('home');
                    });
                }, 600);
            } else {
                // Incorrect Answer Routine
                e.currentTarget.style.borderColor = 'var(--color-error)';
                e.currentTarget.style.boxShadow = '0 4px 0 var(--color-error)';

                e.currentTarget.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(0)' }
                ], { duration: 300, iterations: 1 });
            }
        });
    });
}
