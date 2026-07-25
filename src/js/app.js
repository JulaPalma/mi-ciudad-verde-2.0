import { store } from './store.js';
import { renderHomeView } from './views/HomeView.js';
import { renderLessonView } from './views/LessonView.js';

class AppRouter {
    constructor() {
        this.container = document.getElementById('view-container');
        this.overlayContainer = document.getElementById('overlay-container');
        this.init();
    }

    init() {
        // Start at home
        this.navigate('home');
    }

    navigate(route, params = {}) {
        this.container.innerHTML = '';
        switch (route) {
            case 'home':
                renderHomeView(this.container, this.navigate.bind(this));
                break;
            case 'lesson':
                renderLessonView(this.container, params.lessonId, this.navigate.bind(this), this.showRewardPopup.bind(this));
                break;
            default:
                this.container.innerHTML = '<h2 style="padding:2rem;">404 - Not Found</h2>';
        }
    }

    showRewardPopup(stars, callback) {
        this.overlayContainer.innerHTML = '';
        const overlay = document.createElement('div');
        overlay.className = 'overlay animate-pop-in';

        // Base styles for overlay (simulating a React Portal/Modal)
        overlay.style.position = 'absolute';
        overlay.style.inset = '0';
        overlay.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '1000';
        overlay.style.backdropFilter = 'blur(8px)';

        overlay.innerHTML = `
      <div class="card items-center gap-md" style="text-align:center; padding: 2rem; width: 80%; background: white; border-radius: 24px;">
        <h2 style="font-size: 2rem; color: #10b981;">🎉 Great Job! 🎉</h2>
        <div class="text-reward" style="display:flex; align-items:center; justify-content:center; gap:8px; margin: 1rem 0;">
          <span class="material-symbols-rounded" style="font-size: 64px;">star</span>
          <span style="font-size: 3rem; font-weight: 900;">+${stars}</span>
        </div>
        <p style="font-weight: 700; font-size: 1.25rem;">You earned stars!</p>
        <button class="btn-large w-full" id="close-reward-btn" style="margin-top:1.5rem;">Continue</button>
      </div>
    `;

        this.overlayContainer.appendChild(overlay);

        document.getElementById('close-reward-btn').addEventListener('click', () => {
            this.overlayContainer.innerHTML = '';
            if (callback) callback();
        });
    }
}

// Ensure DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppRouter();
});
