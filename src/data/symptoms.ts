import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-falta-aire",
    slug: "falta-de-aire-disnea",
    name: "Falta de Aire (Disnea)",
    colloquialNames: ["ahogo", "dificultad para respirar"],
    description:
      "La falta de aire, o disnea, es la sensación de no poder respirar con la profundidad o la facilidad habitual. Cuando aparece con el esfuerzo que antes no causaba molestia, al recostarse, o incluso en reposo, puede ser una señal de que el corazón no está bombeando con la eficiencia necesaria, por lo que conviene evaluarla con un cardiólogo en lugar de atribuirla únicamente a falta de condición física.",
    causes: [
      "Insuficiencia cardiaca",
      "Enfermedad arterial coronaria o angina de pecho",
      "Valvulopatías cardiacas",
      "Arritmias, en particular la fibrilación auricular",
      "Cardiomiopatías",
    ],
    alarmSigns: [
      "Falta de aire muy intensa de inicio súbito",
      "Falta de aire que impide hablar frases completas",
      "Falta de aire acompañada de dolor en el pecho",
      "Falta de aire que despierta al paciente por la noche sintiendo que se ahoga",
    ],
    whyConsult:
      "La falta de aire de origen cardiaco suele empeorar de forma gradual si no se identifica y trata a tiempo, y puede ser el primer signo visible de una insuficiencia cardiaca, una valvulopatía o una arritmia que aún no se ha diagnosticado.",
    faqs: [
      {
        question: "¿La falta de aire siempre es un problema del corazón?",
        answer:
          "No siempre; también puede originarse en los pulmones o en otras condiciones. Sin embargo, cuando aparece con esfuerzos que antes se toleraban bien o al recostarse, el corazón es una de las primeras causas que un médico debe descartar.",
      },
      {
        question: "¿Qué estudio ayuda a encontrar la causa cardiaca de la falta de aire?",
        answer:
          "El ecocardiograma es generalmente el primer estudio para evaluar la función del corazón ante falta de aire persistente, complementado según el caso con electrocardiograma, Holter o prueba de esfuerzo.",
      },
    ],
    relatedConditions: [
      "d-insuficiencia-cardiaca",
      "d-angina-pecho",
      "d-eac",
      "d-valvulopatias",
      "d-fibrilacion-auricular",
      "d-cardiomiopatias",
      "d-infarto-miocardio",
    ],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/falta-de-aire-disnea.jpg",
    seo: {
      title: "Falta de Aire (Disnea)",
      description: "¿Te falta el aire con frecuencia? Un cardiólogo en Tuxtla Gutiérrez puede ayudarte a encontrar la causa.",
      keywords: ["falta de aire en Tuxtla Gutiérrez", "disnea Chiapas", "cardiólogo para falta de aire"],
    },
  },
  {
    id: "sy-fatiga-debilidad",
    slug: "fatiga-y-debilidad",
    name: "Fatiga y Debilidad",
    colloquialNames: ["cansancio constante", "falta de energía"],
    description:
      "La fatiga y debilidad persistente, que no mejora con el descanso habitual, puede ser consecuencia de que el corazón no está enviando suficiente sangre oxigenada a los músculos y órganos del cuerpo. Es un síntoma inespecífico que se asocia a varias condiciones cardiacas, por lo que su evaluación suele incluir una valoración completa de la función del corazón.",
    causes: [
      "Insuficiencia cardiaca",
      "Valvulopatías cardiacas",
      "Cardiomiopatías",
      "Malformaciones arteriovenosas de tamaño significativo",
    ],
    alarmSigns: [
      "Fatiga intensa de inicio súbito",
      "Fatiga acompañada de falta de aire en reposo",
      "Fatiga con dolor en el pecho",
      "Fatiga con confusión o dificultad para mantenerse despierto",
    ],
    whyConsult:
      "La fatiga de origen cardiaco suele acompañarse de otros síntomas como falta de aire o hinchazón, y su evaluación temprana permite identificar condiciones como la insuficiencia cardiaca antes de que progresen.",
    faqs: [
      {
        question: "¿Cómo diferencio la fatiga normal de una fatiga que amerita ver a un cardiólogo?",
        answer:
          "La fatiga normal mejora con el descanso y no interfiere de forma significativa con las actividades diarias; cuando la fatiga es persistente, limita actividades que antes se realizaban sin problema, o se acompaña de falta de aire o hinchazón, conviene una evaluación cardiológica.",
      },
      {
        question: "¿Qué estudios se usan para investigar la fatiga de posible origen cardiaco?",
        answer:
          "Generalmente se inicia con electrocardiograma y ecocardiograma para evaluar el ritmo y la función del corazón, y según el resultado se complementa con otros estudios como Holter o prueba de esfuerzo.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca", "d-valvulopatias", "d-cardiomiopatias", "d-malformaciones-av"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/fatiga-y-debilidad.jpg",
    seo: {
      title: "Fatiga y Debilidad",
      description: "¿Cansancio constante que no mejora? Un cardiólogo en Tuxtla Gutiérrez puede ayudarte a encontrar la causa.",
      keywords: ["fatiga y debilidad en Tuxtla Gutiérrez", "cansancio constante Chiapas", "cardiólogo para fatiga"],
    },
  },
  {
    id: "sy-hinchazon-edema",
    slug: "hinchazon-edema",
    name: "Hinchazón (Edema)",
    colloquialNames: ["pies y tobillos inflamados", "retención de líquidos"],
    description:
      "La hinchazón, o edema, ocurre cuando se acumula líquido en los tejidos, con mayor frecuencia en piernas y tobillos por efecto de la gravedad. Cuando el corazón no bombea con la fuerza suficiente, la sangre se estanca en las venas y el líquido se filtra hacia los tejidos circundantes, por lo que la hinchazón persistente, sobre todo si es simétrica en ambas piernas, es un signo que conviene evaluar con un cardiólogo.",
    causes: [
      "Insuficiencia cardiaca",
      "Cardiomiopatías",
    ],
    alarmSigns: [
      "Hinchazón que aparece de forma súbita en una sola pierna, con dolor o enrojecimiento",
      "Hinchazón acompañada de falta de aire intensa",
      "Hinchazón que progresa rápidamente en pocos días",
    ],
    whyConsult:
      "La hinchazón persistente en ambas piernas puede ser el primer signo visible de una insuficiencia cardiaca que aún no se ha diagnosticado, y su evaluación oportuna permite iniciar tratamiento antes de que progrese a hinchazón abdominal o afecte otros órganos.",
    faqs: [
      {
        question: "¿Toda hinchazón en las piernas es del corazón?",
        answer:
          "No. También puede originarse por problemas venosos locales, por ejemplo, pero cuando la hinchazón es simétrica en ambas piernas y progresiva, el corazón es una de las causas que un médico debe evaluar junto con otras posibles.",
      },
      {
        question: "¿Por qué la hinchazón empeora al final del día?",
        answer:
          "Porque al estar de pie o sentado durante el día, la gravedad favorece que el líquido se acumule en las piernas; al recostarse por la noche, el líquido puede redistribuirse, por lo que algunas personas notan la hinchazón más marcada por las tardes.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca", "d-cardiomiopatias"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/hinchazon-edema.jpg",
    seo: {
      title: "Hinchazón (Edema)",
      description: "¿Pies o piernas hinchados con frecuencia? Un cardiólogo en Tuxtla Gutiérrez puede ayudarte a encontrar la causa.",
      keywords: ["hinchazón de piernas en Tuxtla Gutiérrez", "edema Chiapas", "cardiólogo para hinchazón"],
    },
  },
  {
    id: "sy-palpitaciones",
    slug: "latidos-rapidos-palpitaciones",
    name: "Latidos del Corazón Rápidos (Palpitaciones)",
    colloquialNames: ["corazón acelerado", "taquicardia"],
    description:
      "Las palpitaciones son la sensación consciente de que el corazón late de forma rápida, fuerte o irregular. Pueden ser ocasionales y sin importancia, relacionadas con estrés o cafeína, o ser la manifestación de una arritmia que requiere evaluación, por lo que su frecuencia, duración y los síntomas que las acompañan son claves para que el cardiólogo determine su origen.",
    causes: [
      "Arritmias cardiacas",
      "Fibrilación auricular",
      "Valvulopatías cardiacas",
      "Secuela de un infarto previo",
    ],
    alarmSigns: [
      "Palpitaciones acompañadas de mareo intenso o desmayo",
      "Palpitaciones con dolor en el pecho",
      "Palpitaciones que no se detienen después de varios minutos",
    ],
    whyConsult:
      "Las palpitaciones frecuentes o prolongadas pueden ser la primera señal de una arritmia como la fibrilación auricular, que sin diagnóstico ni tratamiento aumenta el riesgo de formación de coágulos y de eventos cerebrovasculares.",
    faqs: [
      {
        question: "¿Las palpitaciones ocasionales por estrés son peligrosas?",
        answer:
          "Generalmente no, y suelen resolverse por sí solas al pasar el momento de estrés o reducir el consumo de cafeína. Sin embargo, si se vuelven frecuentes, duran varios minutos o se acompañan de mareo, conviene una evaluación cardiológica para descartar una arritmia.",
      },
      {
        question: "¿Qué estudio capta mejor una palpitación que aparece y desaparece?",
        answer:
          "El Holter, que registra el ritmo cardiaco de forma continua durante 24 a 48 horas, es el estudio más útil cuando las palpitaciones son intermitentes y un electrocardiograma de un solo momento podría no captarlas.",
      },
    ],
    relatedConditions: ["d-arritmias", "d-infarto-miocardio", "d-valvulopatias", "d-fibrilacion-auricular"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/latidos-rapidos-palpitaciones.jpg",
    seo: {
      title: "Palpitaciones (Latidos Rápidos)",
      description: "¿Sientes el corazón acelerado o irregular? Un cardiólogo en Tuxtla Gutiérrez puede evaluar tus palpitaciones.",
      keywords: ["palpitaciones en Tuxtla Gutiérrez", "corazón acelerado Chiapas", "cardiólogo para palpitaciones"],
    },
  },
  {
    id: "sy-cansancio-ejercicio",
    slug: "cansancio-al-ejercitarse",
    name: "Cansancio al Ejercitarse (Intolerancia al Esfuerzo)",
    colloquialNames: ["no aguanto el esfuerzo como antes"],
    description:
      "El cansancio desproporcionado al realizar actividad física que antes se toleraba sin dificultad, conocido como intolerancia al esfuerzo, puede indicar que el corazón no está recibiendo o distribuyendo suficiente sangre oxigenada durante el ejercicio. Es un síntoma que muchas personas atribuyen al sedentarismo o la edad, pero que en cardiología se evalúa como una posible señal de enfermedad arterial coronaria o insuficiencia cardiaca.",
    causes: [
      "Enfermedad arterial coronaria",
      "Insuficiencia cardiaca",
    ],
    alarmSigns: [
      "Cansancio extremo con esfuerzos mínimos",
      "Cansancio acompañado de dolor en el pecho",
      "Cansancio con falta de aire que no mejora al detenerse",
    ],
    whyConsult:
      "La reducción progresiva de la capacidad para hacer esfuerzo puede ser el primer signo de que una arteria coronaria se está estrechando, o de que el corazón ya no bombea con la eficiencia necesaria, por lo que evaluarlo a tiempo permite actuar antes de un evento más grave.",
    faqs: [
      {
        question: "¿Cómo sé si mi cansancio al ejercitarme es normal o del corazón?",
        answer:
          "Si notas que actividades que antes realizabas sin dificultad ahora te generan un cansancio desproporcionado, y esto ha ido empeorando de forma progresiva, conviene una evaluación cardiológica en lugar de atribuirlo únicamente a falta de condición física.",
      },
      {
        question: "¿Qué estudio evalúa mejor el cansancio relacionado con el esfuerzo?",
        answer:
          "La prueba de esfuerzo es el estudio principal, ya que reproduce bajo condiciones controladas la actividad física que causa el síntoma mientras se monitorea el electrocardiograma y la presión arterial del paciente.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca", "d-eac"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/cansancio-al-ejercitarse.jpg",
    seo: {
      title: "Cansancio al Ejercitarse",
      description: "¿Ya no aguantas el esfuerzo como antes? Un cardiólogo en Tuxtla Gutiérrez puede evaluar la causa.",
      keywords: ["cansancio al ejercitarse en Tuxtla Gutiérrez", "intolerancia al esfuerzo Chiapas", "cardiólogo para cansancio"],
    },
  },
  {
    id: "sy-tos-sibilancias",
    slug: "tos-o-sibilancias",
    name: "Tos o Sibilancias",
    colloquialNames: ["silbidos al respirar"],
    description:
      "La tos persistente o las sibilancias (silbidos al respirar), sobre todo al recostarse, pueden estar relacionadas con congestión de líquido en los pulmones de origen cardiaco, un signo frecuente en la insuficiencia cardiaca. Aunque la mayoría de las veces la tos se debe a causas respiratorias comunes, cuando se acompaña de otros síntomas cardiacos amerita una evaluación más amplia.",
    causes: [
      "Insuficiencia cardiaca con congestión pulmonar",
    ],
    alarmSigns: [
      "Tos con esputo espumoso o teñido",
      "Tos acompañada de falta de aire intensa",
      "Sibilancias que empeoran al recostarse y mejoran al sentarse",
    ],
    whyConsult:
      "Cuando la tos o las sibilancias aparecen junto con falta de aire, hinchazón o fatiga, pueden ser parte del mismo cuadro de insuficiencia cardiaca, y su evaluación conjunta evita atribuir el síntoma únicamente a una causa respiratoria.",
    faqs: [
      {
        question: "¿Por qué la insuficiencia cardiaca causa tos?",
        answer:
          "Cuando el corazón no bombea con suficiente fuerza, la sangre se puede acumular en los pulmones y filtrar líquido hacia los espacios aéreos, lo que irrita las vías respiratorias y provoca tos o sibilancias, especialmente al recostarse.",
      },
      {
        question: "¿Cómo diferenciar una tos cardiaca de una tos respiratoria común?",
        answer:
          "La tos de origen cardiaco suele empeorar al recostarse y mejorar al sentarse, y frecuentemente se acompaña de otros síntomas como falta de aire o hinchazón; una evaluación médica completa es la forma confiable de diferenciarlas.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/tos-o-sibilancias.jpg",
    seo: {
      title: "Tos o Sibilancias",
      description: "¿Tos persistente al recostarte? Un cardiólogo en Tuxtla Gutiérrez puede evaluar si el origen es cardiaco.",
      keywords: ["tos de origen cardiaco en Tuxtla Gutiérrez", "sibilancias Chiapas", "cardiólogo para tos persistente"],
    },
  },
  {
    id: "sy-ascitis",
    slug: "hinchazon-abdominal-ascitis",
    name: "Hinchazón Abdominal (Ascitis)",
    colloquialNames: ["abdomen inflamado", "vientre hinchado"],
    description:
      "La hinchazón abdominal por acumulación de líquido, conocida como ascitis, puede presentarse en etapas más avanzadas de insuficiencia cardiaca cuando la congestión venosa afecta también al abdomen. Suele acompañarse de otros signos como hinchazón en las piernas y aumento de peso, y su aparición generalmente indica que la insuficiencia cardiaca requiere ajuste en el tratamiento.",
    causes: [
      "Insuficiencia cardiaca avanzada",
    ],
    alarmSigns: [
      "Hinchazón abdominal de aparición rápida",
      "Hinchazón abdominal con dolor intenso",
      "Hinchazón abdominal acompañada de falta de aire marcada",
    ],
    whyConsult:
      "La hinchazón abdominal en el contexto de una enfermedad cardiaca conocida suele indicar que el control de líquidos y el tratamiento necesitan ajustarse pronto, por lo que no debe esperarse a la siguiente cita programada si aparece de forma notoria.",
    faqs: [
      {
        question: "¿La hinchazón abdominal siempre significa que la insuficiencia cardiaca está avanzada?",
        answer:
          "Es un signo que generalmente aparece en etapas más avanzadas de la congestión por insuficiencia cardiaca, por lo que su presencia debe comunicarse al cardiólogo tratante lo antes posible para valorar un ajuste del tratamiento.",
      },
      {
        question: "¿Qué otros síntomas suelen acompañar a la hinchazón abdominal de origen cardiaco?",
        answer:
          "Con frecuencia se acompaña de hinchazón en piernas, aumento de peso inesperado, falta de apetito y falta de aire, ya que todos forman parte del mismo proceso de retención de líquidos por insuficiencia cardiaca.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/hinchazon-abdominal-ascitis.jpg",
    seo: {
      title: "Hinchazón Abdominal (Ascitis)",
      description: "¿Abdomen hinchado por retención de líquidos? Un cardiólogo en Tuxtla Gutiérrez puede evaluar la causa.",
      keywords: ["hinchazón abdominal en Tuxtla Gutiérrez", "ascitis Chiapas", "cardiólogo para hinchazón abdominal"],
    },
  },
  {
    id: "sy-aumento-peso",
    slug: "aumento-de-peso-inesperado",
    name: "Aumento de Peso Inesperado",
    colloquialNames: ["subir de peso de golpe sin comer más"],
    description:
      "El aumento de peso rápido e inesperado, que ocurre en pocos días sin cambios en la alimentación, suele deberse a retención de líquidos y no a ganancia real de grasa corporal. En personas con alguna condición cardiaca conocida, este tipo de aumento de peso es una de las señales más tempranas de que se está acumulando líquido en el cuerpo por insuficiencia cardiaca.",
    causes: [
      "Retención de líquidos por insuficiencia cardiaca",
    ],
    alarmSigns: [
      "Aumento de más de 2 kilogramos en pocos días",
      "Aumento de peso acompañado de hinchazón marcada o falta de aire",
    ],
    whyConsult:
      "En personas con una condición cardiaca ya diagnosticada, vigilar el peso diario es una forma sencilla de detectar retención de líquidos antes de que se vuelva más grave, por lo que un aumento rápido debe comunicarse al cardiólogo sin esperar a la siguiente cita.",
    faqs: [
      {
        question: "¿Por qué un cardiólogo pregunta sobre cambios de peso recientes?",
        answer:
          "Porque un aumento de peso rápido, en días en lugar de semanas, generalmente refleja retención de líquidos relacionada con el corazón y no un cambio real en la grasa corporal, por lo que es una señal útil para detectar descompensación a tiempo.",
      },
      {
        question: "¿Debo pesarme todos los días si tengo una condición cardiaca?",
        answer:
          "En muchos casos sí se recomienda, especialmente si ya se tiene un diagnóstico de insuficiencia cardiaca, ya que permite detectar retención de líquidos de forma temprana; el cardiólogo tratante puede indicar la frecuencia más adecuada para cada caso.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/aumento-de-peso-inesperado.jpg",
    seo: {
      title: "Aumento de Peso Inesperado",
      description: "¿Subiste de peso rápido sin cambiar tu alimentación? Un cardiólogo en Tuxtla Gutiérrez puede evaluarlo.",
      keywords: ["aumento de peso inesperado en Tuxtla Gutiérrez", "retención de líquidos Chiapas", "cardiólogo para retención de líquidos"],
    },
  },
  {
    id: "sy-falta-apetito",
    slug: "falta-de-apetito",
    name: "Falta de Apetito",
    colloquialNames: ["no tener ganas de comer"],
    description:
      "La falta de apetito sostenida, cuando se presenta junto con otros síntomas cardiacos, puede relacionarse con la congestión del sistema digestivo que ocurre en etapas de insuficiencia cardiaca avanzada, cuando la acumulación de líquido afecta también al abdomen. Por sí sola es un síntoma inespecífico, pero en el contexto de una enfermedad cardiaca conocida conviene mencionarla en consulta.",
    causes: [
      "Congestión digestiva por insuficiencia cardiaca avanzada",
    ],
    alarmSigns: [
      "Falta de apetito con pérdida de peso marcada e involuntaria",
      "Falta de apetito acompañada de hinchazón abdominal",
    ],
    whyConsult:
      "En una persona con una condición cardiaca conocida, la falta de apetito sostenida puede ser parte del mismo cuadro de congestión que causa la hinchazón abdominal, por lo que su mención en consulta ayuda a ajustar el tratamiento a tiempo.",
    faqs: [
      {
        question: "¿La falta de apetito siempre está relacionada con el corazón?",
        answer:
          "No siempre; tiene muchas causas posibles. Sin embargo, en una persona con insuficiencia cardiaca conocida, la falta de apetito sostenida puede formar parte del mismo proceso de congestión que afecta al abdomen, por lo que conviene mencionarla en el seguimiento cardiológico.",
      },
      {
        question: "¿Qué otros síntomas cardiacos suelen acompañar a la falta de apetito?",
        answer:
          "Con frecuencia se presenta junto con hinchazón abdominal, aumento de peso por retención de líquidos y fatiga, ya que todos pueden formar parte del mismo cuadro de insuficiencia cardiaca en progresión.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/falta-de-apetito.jpg",
    seo: {
      title: "Falta de Apetito",
      description: "¿Falta de apetito sostenida junto con otros síntomas? Un cardiólogo en Tuxtla Gutiérrez puede evaluarlo.",
      keywords: ["falta de apetito en Tuxtla Gutiérrez", "falta de apetito Chiapas", "cardiólogo para falta de apetito"],
    },
  },
  {
    id: "sy-dificultad-concentrarse",
    slug: "dificultad-para-concentrarse",
    name: "Dificultad para Concentrarse",
    colloquialNames: ["mente nublada", "no puedo concentrarme"],
    description:
      "La dificultad para concentrarse de forma sostenida puede relacionarse con una reducción en el flujo de sangre oxigenada que llega al cerebro, ya sea por una arritmia que reduce la eficiencia del bombeo del corazón o por presión arterial mal controlada durante periodos prolongados. Es un síntoma que suele atribuirse a otras causas, pero que en el contexto cardiovascular amerita evaluación.",
    causes: [
      "Arritmias cardiacas que reducen el bombeo eficiente de sangre",
      "Hipertensión arterial de larga evolución",
    ],
    alarmSigns: [
      "Dificultad para concentrarse junto con desmayo o pérdida de conocimiento",
      "Confusión súbita acompañada de debilidad en un lado del cuerpo",
    ],
    whyConsult:
      "Cuando la dificultad para concentrarse se acompaña de palpitaciones o mareo, puede ser señal de una arritmia que reduce de forma intermitente el flujo de sangre al cerebro, y su evaluación con electrocardiograma u Holter ayuda a identificarla.",
    faqs: [
      {
        question: "¿Por qué una arritmia puede afectar la concentración?",
        answer:
          "Cuando el ritmo cardiaco se vuelve muy rápido, muy lento o irregular, el corazón puede bombear sangre de forma menos eficiente durante esos episodios, reduciendo momentáneamente el flujo de sangre oxigenada al cerebro y generando sensación de mente nublada o dificultad para concentrarse.",
      },
      {
        question: "¿Qué estudio ayuda a relacionar la dificultad para concentrarse con el ritmo cardiaco?",
        answer:
          "El Holter, al registrar el ritmo cardiaco durante 24 a 48 horas de actividad normal, permite correlacionar los episodios de dificultad para concentrarse que el paciente anota con lo que el corazón está haciendo en ese momento.",
      },
    ],
    relatedConditions: ["d-arritmias", "d-hipertension"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/dificultad-para-concentrarse.jpg",
    seo: {
      title: "Dificultad para Concentrarse",
      description: "¿Dificultad para concentrarte junto con palpitaciones? Un cardiólogo en Tuxtla Gutiérrez puede evaluarlo.",
      keywords: ["dificultad para concentrarse en Tuxtla Gutiérrez", "mente nublada Chiapas", "cardiólogo para arritmias"],
    },
  },
  {
    id: "sy-dolor-pecho",
    slug: "dolor-en-el-pecho",
    name: "Dolor en el Pecho",
    colloquialNames: ["dolor de pecho", "opresión en el pecho"],
    description:
      "El dolor en el pecho es uno de los síntomas cardiacos más conocidos y, a la vez, uno de los más importantes de evaluar sin demora, ya que puede corresponder a condiciones que van desde la angina de pecho hasta el infarto agudo del miocardio o un aneurisma de aorta. Su localización, duración, factores que lo desencadenan y síntomas asociados son claves para que el cardiólogo determine su origen con rapidez.",
    causes: [
      "Infarto agudo del miocardio",
      "Angina de pecho",
      "Aneurisma de aorta",
      "Enfermedad arterial coronaria",
      "Hipertensión arterial descontrolada",
    ],
    alarmSigns: [
      "Dolor de pecho intenso y opresivo que no mejora con el reposo",
      "Dolor de pecho que se extiende al brazo, mandíbula o espalda",
      "Dolor de pecho con falta de aire, sudoración fría o náusea",
      "Dolor de pecho súbito y desgarrante, especialmente hacia la espalda",
    ],
    whyConsult:
      "El dolor en el pecho de origen cardiaco puede ser la manifestación de una urgencia médica real, por lo que cualquier episodio nuevo, intenso o acompañado de otros síntomas de alarma debe evaluarse de inmediato en un servicio de urgencias, no esperar a una cita programada.",
    faqs: [
      {
        question: "¿Todo dolor de pecho es un infarto?",
        answer:
          "No. El dolor de pecho tiene muchas causas posibles, algunas no relacionadas con el corazón, pero dado que el infarto es una de las causas más graves que debe descartarse, cualquier dolor de pecho nuevo o intenso debe evaluarse sin demora en un servicio de urgencias.",
      },
      {
        question: "¿Cómo se diferencia el dolor de pecho de un infarto del de una angina de pecho?",
        answer:
          "El dolor de la angina de pecho generalmente mejora con el reposo, mientras que el del infarto no cede y suele ser más intenso y prolongado; sin embargo, esta diferencia solo debe usarse como referencia general, nunca como razón para esperar antes de buscar atención médica de urgencia.",
      },
      {
        question: "¿El dolor de pecho relacionado con la presión arterial es distinto al de un infarto?",
        answer:
          "La hipertensión arterial muy elevada puede causar dolor de pecho por la tensión adicional sobre el corazón y los vasos sanguíneos, pero diferenciarlo con certeza de un infarto requiere evaluación médica inmediata con electrocardiograma, no debe intentarse en casa.",
      },
    ],
    relatedConditions: ["d-infarto-miocardio", "d-angina-pecho", "d-aneurisma-aorta", "d-eac", "d-hipertension"],
    lastReviewed: "2026-12-02",
    image: "/images/symptoms/dolor-en-el-pecho.jpg",
    seo: {
      title: "Dolor en el Pecho",
      description: "¿Dolor en el pecho? Conoce cuándo buscar atención urgente con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["dolor en el pecho en Tuxtla Gutiérrez", "dolor de pecho Chiapas", "cardiólogo urgente Tuxtla Gutiérrez"],
    },
  },
];
