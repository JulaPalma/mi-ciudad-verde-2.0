// quizData.js
// Banco de preguntas para el Quiz Ecológico de Mi Ciudad Verde

window.quizQuestions = [
  {
    id: 1,
    categoria: "Reciclaje",
    dificultad: "Fácil",
    pregunta: "¿En qué recipiente debemos depositar las botellas plásticas vacías?",
    opciones: [
      "En el contenedor de basura común 🗑️",
      "En el contenedor de reciclaje (Amarillo) 🟡",
      "En el río o en la calle 🌊",
      "Quemarlas en el jardín 🔥"
    ],
    respuestaCorrecta: 1,
    pista1: "Piensa en el lugar donde se separan los materiales para reutilizarlos.",
    pista2: "Generalmente es una caneca amarilla con el símbolo internacional de reciclaje.",
    explicacion: "Las botellas plásticas van en la caneca de reciclaje amarilla para que puedan transformarse en nuevos productos.",
    datoCurioso: "Una botella plástica puede tardar más de 400 años en degradarse si la dejamos tirada en la naturaleza."
  },
  {
    id: 2,
    categoria: "Energía",
    dificultad: "Medio",
    pregunta: "¿Cuánta energía ahorramos al reciclar una lata de aluminio comparado con hacer una nueva?",
    opciones: [
      "Ahorramos un 20% de energía",
      "Ahorramos un 50% de energía",
      "Ahorramos un 95% de energía ⚡",
      "No se ahorra nada de energía"
    ],
    respuestaCorrecta: 2,
    pista1: "Es una cantidad muy grande, casi la totalidad de la energía utilizada originalmente.",
    pista2: "Ahorra casi el 100% de la energía. Es más del noventa por ciento.",
    explicacion: "Reciclar aluminio usa un 95% menos de energía porque no es necesario extraer mineral nuevo de la tierra.",
    datoCurioso: "Reciclar una sola lata de aluminio ahorra suficiente energía para encender una televisión por tres horas."
  },
  {
    id: 3,
    categoria: "Contaminación",
    dificultad: "Medio",
    pregunta: "¿Cuál de estos materiales se puede reciclar infinitas veces sin perder su calidad?",
    opciones: [
      "El papel y el cartón 📄",
      "El plástico de botellas 🥤",
      "El vidrio de botellas y frascos 🍾",
      "La madera vieja 🪵"
    ],
    respuestaCorrecta: 2,
    pista1: "Es un material transparente, duro y que se derrite a altas temperaturas.",
    pista2: "Piensa en frascos de mermelada o botellas de gaseosa de color verde o transparente.",
    explicacion: "El vidrio se puede fundir y moldear infinitas veces para crear envases nuevos, sin perder nunca su fuerza.",
    datoCurioso: "El vidrio reciclado ahorra hasta un 30% del consumo de energía necesario para fabricar vidrio virgen."
  },
  {
    id: 4,
    categoria: "Residuos Orgánicos",
    dificultad: "Fácil",
    pregunta: "¿Qué debemos hacer con las cáscaras de frutas y restos de comida en casa?",
    opciones: [
      "Tirarlas al contenedor de inorgánicos",
      "Separarlas en el contenedor naranja para hacer compost o abono 🌱",
      "Dejarlas tiradas en el patio de la casa",
      "Tirarlas por el drenaje de la cocina"
    ],
    respuestaCorrecta: 1,
    pista1: "La comida viene de la tierra y puede usarse como alimento natural para las plantas.",
    pista2: "Se pueden transformar en abono orgánico casero mediante el compostaje.",
    explicacion: "Los restos de comida son orgánicos y van en el contenedor naranja (o gris) para fabricar tierra fértil.",
    datoCurioso: "Alrededor del 40% de la basura de nuestros hogares son restos de comida que podrían convertirse en compost."
  },
  {
    id: 5,
    categoria: "Residuos Peligrosos",
    dificultad: "Difícil",
    pregunta: "¿Por qué es peligroso tirar las pilas usadas a la basura normal?",
    opciones: [
      "Porque hacen que la basura huela muy mal",
      "Porque contienen químicos y metales tóxicos que contaminan el suelo y el agua ⚠️",
      "Porque atraen ratones e insectos molestos",
      "No es peligroso en absoluto"
    ],
    respuestaCorrecta: 1,
    pista1: "Las pilas tienen sustancias químicas en su interior que se liberan cuando se rompen.",
    pista2: "Esos químicos se filtran bajo tierra y dañan las fuentes de agua y los cultivos.",
    explicacion: "Las pilas contienen metales pesados altamente contaminantes y deben depositarse en contenedores especiales de recolección.",
    datoCurioso: "Una sola pila de botón de reloj puede contaminar hasta 600.000 litros de agua si se tira a la basura común."
  }
];
