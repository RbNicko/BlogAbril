const reflectionSlides = [
  {
    title: "Escuchar antes de escribir",
    image: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Reflexiones/reflexion-escuchar.jpg",
    imageAlt: "Una emprendedora conversa con una estudiante en un negocio artesanal.",
    paragraphs: [
      "Al escribir sobre una empresa desde la universidad, elegimos qué parte de su historia llega a quienes leen el edublog. Esa elección tiene consecuencias. Una decisión que desde el aula parece sencilla puede depender del tiempo disponible, del trato con los clientes o de la experiencia de quienes hacen el trabajo cada día. Si pasamos por alto esas condiciones, corremos el riesgo de presentar una versión que suena convincente en clase, pero en la que las personas de la empresa apenas se reconocen.",
      "Como grupo, eso nos lleva a preguntarnos qué lugar damos a la voz de quienes colaboran con la campaña. Escuchar exige que estemos dispuestos a cambiar una interpretación que ya habíamos acordado entre nosotros. A veces, una observación de quien conoce el oficio pone en duda la frase que más nos gustaba del borrador. Aceptar esa incomodidad forma parte de la responsabilidad que asumimos al contar una experiencia ajena. La confianza entre la empresa y la universidad también se juega en esas pequeñas decisiones de escritura."
    ]
  },
  {
    title: "Dar espacio a quienes participan menos",
    image: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Reflexiones/reflexion-participacion.jpg",
    imageAlt: "Tres estudiantes conversan y comparten ideas en el campus.",
    paragraphs: [
      "En un proyecto grupal es fácil confundir el silencio con el acuerdo. Cuando se acerca la fecha de entrega, solemos dar más peso a las ideas que se dicen primero o que ya vienen mejor redactadas. Mientras tanto, una duda que alguien todavía está intentando formular puede revelar algo que todo el equipo pasó por alto. El desafío de la campaña universitaria es reconocer cuánto influyen nuestros tiempos y nuestra forma de conversar en lo que termina publicado.",
      "También nos parece importante pensar en quién tiene la última palabra. Podemos repartir la búsqueda de información, la redacción y el diseño entre varias personas y aun así dejar que unas pocas decidan el enfoque de la campaña. Para que el edublog exprese una reflexión colectiva, cada integrante necesita la posibilidad de cuestionar una conclusión, incluso cuando el texto parece terminado. Lo que da sentido al trabajo grupal es que una aportación pueda cambiar el resultado y que todos podamos explicar por qué llegamos a esa versión."
    ]
  },
  {
    title: "Volver a lo publicado",
    image: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Reflexiones/reflexion-publicacion.jpg",
    imageAlt: "Dos estudiantes revisan juntos una publicación en una mesa de trabajo.",
    paragraphs: [
      "El día de la entrega marca un cierre para el grupo, aunque para quien encuentra el edublog después puede ser el comienzo de la conversación. Esa diferencia nos hace pensar en qué entendemos por una campaña que cumple su propósito. Una publicación puede recibir muchas visitas y dejar sin respuesta la misma duda en varios lectores. Si solo miramos cuántas personas entraron, perdemos de vista qué pudieron comprender y en qué punto nuestra explicación dejó de ser clara.",
      "Dar continuidad a la campaña también plantea una tensión entre los tiempos de la universidad y los de la empresa. El semestre termina, las responsabilidades cambian y la información publicada puede seguir circulando. Como grupo, consideramos que reconocer hasta dónde podemos dar seguimiento es parte del compromiso con quienes nos leen. Una entrada que indica cuándo se revisó y qué pregunta sigue abierta permite entender el alcance de lo que afirmamos. La credibilidad que buscamos construir depende, en parte, de esa honestidad compartida."
    ]
  }
];

const reflectionSection = document.querySelector(".content-row--reflections");
const reflectionArticle = reflectionSection.querySelector(".reflection-slide");
const reflectionTitle = reflectionSection.querySelector(".reflection-title");
const reflectionImage = reflectionSection.querySelector(".reflection-image");
const reflectionCopy = reflectionSection.querySelector(".reflection-copy");
const previousReflectionButton = reflectionSection.querySelector(".reflection-arrow--previous");
const nextReflectionButton = reflectionSection.querySelector(".reflection-arrow--next");
let activeReflectionIndex = 0;

function renderReflection() {
  const reflection = reflectionSlides[activeReflectionIndex];

  reflectionTitle.textContent = reflection.title;
  reflectionImage.src = reflection.image;
  reflectionImage.alt = reflection.imageAlt;
  reflectionCopy.replaceChildren(
    ...reflection.paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    })
  );
  reflectionArticle.setAttribute(
    "aria-label",
    `Diapositiva ${activeReflectionIndex + 1} de ${reflectionSlides.length}`
  );
  previousReflectionButton.hidden = activeReflectionIndex === 0;
  nextReflectionButton.hidden = activeReflectionIndex === reflectionSlides.length - 1;
}

function showReflection(index) {
  activeReflectionIndex = index;
  renderReflection();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reflectionArticle.animate(
      [
        { opacity: 0.65, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      { duration: 260, easing: "ease-out" }
    );
  }
}

previousReflectionButton.addEventListener("click", () => {
  showReflection(activeReflectionIndex - 1);
});

nextReflectionButton.addEventListener("click", () => {
  showReflection(activeReflectionIndex + 1);
});

renderReflection();
