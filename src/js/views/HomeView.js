import { store } from '../store.js';
import { MascotBubble } from '../components/MascotBubble.js';

export function renderHomeView(container, navigate) {
    // Header
    const headerHtml = `
    <header class="flex justify-between items-center p-lg" style="background-color: var(--color-primary); color: white; border-bottom-left-radius: var(--radius-lg); border-bottom-right-radius: var(--radius-lg); margin-bottom: -1rem; padding-bottom: 2.5rem; box-shadow: var(--shadow-md);">
      <div>
        <h2 style="color: white; font-size: 1.25rem;">Hi, ${store.user.name} 👋</h2>
        <div style="font-weight: 800; font-size: 1rem; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: var(--radius-pill); display: inline-block; margin-top: 4px;">Level ${store.user.level}</div>
      </div>
      <div class="flex items-center gap-sm text-reward" style="background: white; padding: 8px 16px; border-radius: var(--radius-pill); box-shadow: var(--shadow-sm);">
        <span class="material-symbols-rounded">star</span>
        <span style="font-weight: 900; font-size: 1.25rem; color: var(--color-reward);">${store.user.stars}</span>
      </div>
    </header>
  `;

    // Main Content
    const contentHtml = `
    <div class="p-lg flex-col gap-lg" style="flex-grow: 1; padding-top: 2rem; z-index: 10;">
      
      ${MascotBubble("Welcome to Mi Ciudad Verde! Are you ready to save the planet today?")}
      
      <!-- Daily Challenge Card -->
      <div class="card items-center animate-slide-in" style="background: linear-gradient(135deg, var(--color-success) 0%, var(--color-success-dark) 100%); color: white; animation-delay: 100ms; text-align: center; border: 4px solid var(--color-success-light);">
        <span class="material-symbols-rounded" style="font-size: 3rem; margin-bottom: 8px;">eco</span>
        <h3 style="color:white; margin-bottom: 4px;">Daily Challenge</h3>
        <p style="color: var(--color-success-light); margin-bottom: 1rem; font-weight: 600;">Complete 1 lesson today to keep your green streak alive!</p>
        <button id="nav-btn-learn-daily" class="btn-large" style="background: white; color: var(--color-success-dark); box-shadow: 0 4px 0 var(--color-success-light);">Start Learning</button>
      </div>

      <!-- Module Grid -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-top: var(--spacing-sm);" class="animate-slide-in" style="animation-delay: 200ms;">
        <div class="card flex-col items-center gap-sm cursor-pointer hover-scale" id="nav-btn-learn" style="text-align:center; padding: 1.5rem 1rem; cursor: pointer;">
          <div style="background: var(--color-primary-soft); width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-primary);">
             <span class="material-symbols-rounded" style="font-size: 32px;">menu_book</span>
          </div>
          <h3 style="margin-top: 8px; color: var(--color-primary);">Learn</h3>
        </div>
        
        <div class="card flex-col items-center gap-sm cursor-pointer hover-scale" id="nav-btn-play" style="text-align:center; padding: 1.5rem 1rem; cursor: pointer; opacity: 0.6;">
          <div style="background: var(--color-action-dim); width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-action);">
             <span class="material-symbols-rounded" style="font-size: 32px;">sports_esports</span>
          </div>
          <h3 style="margin-top: 8px; color: var(--color-action);">Games<br><span style="font-size: 0.75rem; color: var(--color-text-muted);">(Coming Soon)</span></h3>
        </div>
      </div>
      
    </div>
  `;

    container.innerHTML = headerHtml + contentHtml;

    // Event Listeners
    const bindNav = (id, targetRoute, params = {}) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('click', () => navigate(targetRoute, params));
        }
    };

    bindNav('nav-btn-learn-daily', 'lesson', { lessonId: 1 });
    bindNav('nav-btn-learn', 'lesson', { lessonId: 1 });
}
