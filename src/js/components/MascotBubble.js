export function MascotBubble(message) {
    const imagePath = './assets/mascot_eco_hero_1775237442269.png';

    return `
    <div class="flex gap-md w-full animate-slide-in" style="margin-bottom: 1.5rem; align-items: flex-end;">
      <div class="mascot-img" style="width: 80px; height: 80px; flex-shrink: 0; background: url('${imagePath}') center/cover; border-radius: 50%; box-shadow: var(--shadow-md); border: 4px solid white;"></div>
      <div class="card" style="padding: 1rem; border-bottom-left-radius: 4px; position: relative; border: 2px solid var(--color-primary-soft);">
        <p style="font-size: 1.125rem; font-weight: 700; color: var(--color-text-dark); margin: 0;">
          ${message}
        </p>
        <div style="position: absolute; left: -10px; bottom: 12px; width: 0; height: 0; border-top: 10px solid transparent; border-bottom: 10px solid transparent; border-right: 10px solid var(--color-bg-card);"></div>
      </div>
    </div>
  `;
}
