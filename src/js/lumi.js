// lumi.js
// Funciones de personalidad y diálogo de Lumi, el tutor ambiental

window.lumi = {
  greetings: [
    "¡Vamos por otra misión ecológica! 🌿",
    "¡Estoy seguro de que podrás resolver esta! 🍃",
    "¡Nuestro planeta cuenta contigo! 🌎",
    "¡Hola ecoguardián! Vamos a poner a prueba nuestro conocimiento. 🌱",
    "¡Aprender sobre el medio ambiente es divertido! ¿Listo para esta pregunta? ✨"
  ],

  congrats: [
    "¡Excelente trabajo! 🌟",
    "¡Increíble! Lo hiciste de maravilla. 🎉",
    "¡Muy bien contestado! Eres súper inteligente. 🧠",
    "¡Eso es correcto! Estás ayudando mucho al planeta. 💚",
    "¡Perfecto! Un paso más cerca de salvar la Tierra. 🏆"
  ],

  getGreeting() {
    const idx = Math.floor(Math.random() * this.greetings.length);
    return this.greetings[idx];
  },

  getCorrectMessage(question, correctOptionText) {
    const praise = this.congrats[Math.floor(Math.random() * this.congrats.length)];
    return `${praise}\n\nLa respuesta correcta es:\n**${correctOptionText}**\n\n${question.explicacion}\n\n💡 **Dato curioso:** ${question.datoCurioso}`;
  },

  getHint(level, question) {
    if (level === 1) {
      return `🤔 Casi lo logras...\n\nAquí va una pista:\n\n💡 _${question.pista1}_`;
    } else {
      return `🍃 Vas muy bien.\n\nObserva esta otra pista:\n\n💡 _${question.pista2}_`;
    }
  },

  getExplanation(question) {
    const correctOpt = question.opciones[question.respuestaCorrecta];
    return `🌎 La respuesta correcta era:\n**${correctOpt}**\n\n${question.explicacion}\n\nLo importante es aprender.\n\n¡Sigamos cuidando nuestro planeta!`;
  },

  getFinalMessage(score, total) {
    if (score === 5) {
      return `🌟 ¡Increíble!\n\nEres un verdadero **Guardián del Planeta**. ¡Has respondido todo a la perfección! Sigamos cuidando nuestra Ciudad Verde.`;
    } else if (score === 4) {
      return `🌿 ¡Muy buen trabajo!\n\nYa eres un **Explorador Verde**. Estás haciendo una labor fantástica aprendiendo a proteger la naturaleza.`;
    } else if (score === 3) {
      return `🍃 Cada día aprendemos algo nuevo.\n\nRespondiste 3 preguntas de forma excelente. ¡Sigue así y pronto serás un experto!`;
    } else if (score === 2) {
      return `🌎 Vamos a practicar un poco más.\n\nCada pequeño esfuerzo cuenta. ¡Volvamos a repasar las lecciones ecológicas para aprender más!`;
    } else {
      return `💚 Lo importante es que nunca dejamos de aprender.\n\nCada error es una oportunidad para mejorar. ¡No te rindas, la naturaleza necesita ecoguardianes como tú!`;
    }
  },

  // Helper para renderizar los globos de diálogo de Lumi
  lumiSay(text) {
    const icon = "./assets/mascot_eco_hero_1775237442269.png";
    return `
      <div class="lumi-bubble-container" style="display:flex; gap:12px; align-items:flex-start; margin-bottom:16px; animation: fadeIn 0.4s ease;">
        <div style="width:48px; height:48px; border-radius:50%; background:#d1fae5; display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 4px 8px rgba(0,0,0,0.1); border: 2px solid white; overflow:hidden;">
          <img src="${icon}" style="width:100%; height:100%; object-fit:cover;" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'><text y=\'0.9em\' font-size=\'90\'>💧</text></svg>';">
        </div>
        <div style="background:white; border-radius:20px; border-top-left-radius:2px; padding:14px 18px; box-shadow:0 6px 12px rgba(0,0,0,0.06); border:2px solid #a7f3d0; font-weight:700; color:#065f46; font-size:0.9rem; line-height:1.5; flex-grow:1; position:relative; white-space:pre-line;">
          ${text}
        </div>
      </div>
    `;
  }
};
