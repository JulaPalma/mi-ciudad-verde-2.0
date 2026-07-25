export const store = {
  user: {
    id: "u123",
    name: "EcoHero",
    level: 1,
    stars: 0,
    progress: {
      completedLessons: [],
      unlockedBadges: []
    },
    // New fields for lessons and overall progress
    totalStars: 0,
    lessonsProgress: {},
    dailyChallenges: []
  },
  lessons: [
    // Updated lessons array with all lessons
    {
      id: 1,
      topic: "¿Qué es reciclar?",
      difficulty: 1,
      rewardStars: 10,
      interactionType: "transformBottle",
      content: {
        intro: "¡Hola! Soy Lumi. Vamos a aprender sobre reciclaje.",
        imageType: "plastic_bottle",
        question: "¿En qué caneca deben ir las botellas de plástico?",
        correctBin: "yellow",
        options: [
          { text: "Azul (Papel)", value: "blue" },
          { text: "Amarilla (Plástico)", value: "yellow" },
          { text: "Verde (Vidrio)", value: "green" }
        ]
      }
    },
    {
      id: 2,
      topic: "¿Por qué es importante?",
      difficulty: 1,
      rewardStars: 12,
      interactionType: "flipCards",
      content: {
        intro: "Descubramos por qué reciclar ayuda al planeta.",
        imageType: "benefits",
        question: "Selecciona la tarjeta que muestra un beneficio.",
        correctBin: "green",
        options: [
          { text: "Reduce CO2", value: "green" },
          { text: "Aumenta basura", value: "red" },
          { text: "Consume energía", value: "blue" }
        ]
      }
    },
    {
      id: 3,
      topic: "¿Cómo reciclar en casa?",
      difficulty: 1,
      rewardStars: 12,
      interactionType: "accordionSteps",
      content: {
        intro: "Aprende los pasos para reciclar en tu hogar.",
        imageType: "home_recycle",
        question: "Despliega todos los pasos para completar la lección.",
        correctBin: "none",
        options: []
      }
    },
    {
      id: 4,
      topic: "¿Qué pasa si no reciclamos?",
      difficulty: 2,
      rewardStars: 15,
      interactionType: "storySequence",
      content: {
        intro: "Explora una historia sobre las consecuencias.",
        imageType: "story",
        question: "Al final, responde la pregunta de la historia.",
        correctBin: "red",
        options: [
          { text: "Aumento de contaminación", value: "red" },
          { text: "Mejora del clima", value: "green" }
        ]
      }
    },
    {
      id: 5,
      topic: "¿Sabías esto?",
      difficulty: 2,
      rewardStars: 15,
      interactionType: "funFactQuiz",
      content: {
        intro: "Datos curiosos sobre reciclaje.",
        imageType: "fun_fact",
        question: "¿Verdadero o falso? La botella PET tarda 450 años en degradarse.",
        correctBin: "true",
        options: [
          { text: "Verdadero", value: "true" },
          { text: "Falso", value: "false" }
        ]
      }
    },
    {
      id: 6,
      topic: "¡Tu reto verde!",
      difficulty: 2,
      rewardStars: 20,
      interactionType: "dailyChallenge",
      content: {
        intro: "Completa los retos diarios para ganar estrellas.",
        imageType: "challenge",
        question: "Marca todas las tareas completadas.",
        correctBin: "none",
        options: []
      }
    }
  ],
  callbacks: [],

  // Helper to persist user data
  saveProgress() {
    try {
      localStorage.setItem('miCiudadVerdeUser', JSON.stringify(this.user));
    } catch (e) {
      console.error('Failed to save progress', e);
    }
  },
  // --- Lesson Rendering Functions ---
  loadProgress() {
    try {
      const data = localStorage.getItem('miCiudadVerdeUser');
      if (data) {
        this.user = JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load progress', e);
    }
  },
  // Existing subscription methods remain unchanged
  // Subscribe to changes
  subscribe(callback) {
    this.callbacks.push(callback);
  },

  // Notify all listeners
  notify() {
    this.callbacks.forEach(cb => cb(this));
  },

  // Action: Add Stars
  addStars(amount) {
    this.user.stars += amount;
    this.user.totalStars = (this.user.totalStars || 0) + amount;
    // Check level up logic (every 20 stars)
    if (this.user.stars >= this.user.level * 20) {
      this.user.level += 1;
    }
    this.notify();
  },

  // Action: Complete Lesson
  completeLesson(lessonId) {
    if (!this.user.progress.completedLessons.includes(lessonId)) {
      this.user.progress.completedLessons.push(lessonId);
      const lesson = this.lessons.find(l => l.id === lessonId);
      if (lesson) {
        this.addStars(lesson.rewardStars);
        // Record lesson progress
        this.user.lessonsProgress[lessonId] = { completed: true, starsEarned: lesson.rewardStars };
      }
      this.saveProgress();
    }
  }
};
// Load persisted data on startup
store.loadProgress();
