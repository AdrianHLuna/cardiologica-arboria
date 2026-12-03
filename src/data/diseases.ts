import type { MedicalCondition } from "@/types/schema";

export const diseases: MedicalCondition[] = [
  {
    id: "d-infarto-miocardio",
    slug: "infarto-agudo-del-miocardio",
    name: "Infarto Agudo del Miocardio",
    technicalName: "Infarto Agudo del Miocardio",
    colloquialNames: ["ataque al corazón", "paro cardiaco" ],
    description:
      "El infarto agudo del miocardio ocurre cuando una arteria coronaria se obstruye de forma súbita, generalmente por la ruptura de una placa de colesterol que forma un coágulo, interrumpiendo el flujo de sangre a una zona del músculo cardiaco. Sin flujo, esa zona del corazón comienza a dañarse en minutos, por lo que la atención oportuna en un servicio de urgencias es determinante para limitar el daño permanente.",
    symptoms: [
      "Dolor u opresión intensa en el centro del pecho",
      "Dolor que se extiende al brazo izquierdo, mandíbula o espalda",
      "Falta de aire súbita",
      "Sudoración fría",
      "Náusea o malestar en la boca del estómago",
    ],
    causes: [
      "Ruptura de una placa de ateroma con formación de coágulo dentro de una arteria coronaria",
      "Obstrucción completa del flujo sanguíneo a una zona del músculo cardiaco",
    ],
    riskFactors: [
      "Enfermedad arterial coronaria previa",
      "Hipertensión arterial no controlada",
      "Colesterol elevado",
      "Tabaquismo",
      "Diabetes",
      "Antecedentes familiares de infarto a edad temprana",
    ],
    mexicoStats:
      "Las enfermedades del corazón, con el infarto agudo del miocardio entre las principales, se mantienen como una de las primeras causas de muerte en México según cifras oficiales de mortalidad, y una proporción importante de los casos ocurre en personas que no habían identificado antes sus factores de riesgo.",
    complications: [
      "Insuficiencia cardiaca posterior al evento",
      "Arritmias graves",
      "Ruptura de estructuras del corazón",
      "Muerte súbita",
    ],
    treatments: [
      "Atención de urgencia inmediata para restablecer el flujo sanguíneo",
      "Angioplastia coronaria con colocación de stent cuando está indicada",
      "Seguimiento cardiológico continuo tras el evento agudo",
      "Control estricto de los factores de riesgo cardiovascular",
    ],
    faqs: [
      {
        question: "¿Un infarto agudo del miocardio siempre causa dolor de pecho muy intenso?",
        answer:
          "No siempre. Algunas personas, sobre todo mujeres y pacientes con diabetes, pueden presentar síntomas menos típicos como falta de aire, náusea o fatiga intensa en lugar de un dolor de pecho clásico. Ante cualquier combinación sospechosa de estos síntomas, lo correcto es acudir de inmediato a urgencias, no esperar a que el dolor sea muy intenso.",
      },
      {
        question: "¿Qué tan rápido debo buscar atención si sospecho un infarto?",
        answer:
          "De inmediato, sin esperar a ver si el síntoma mejora por sí solo. El tiempo entre el inicio del infarto y la restauración del flujo sanguíneo es el factor más determinante para limitar el daño al músculo cardiaco, por lo que cada minuto de demora cuenta.",
      },
      {
        question: "¿Después de un infarto se puede volver a la vida normal?",
        answer:
          "En muchos casos sí, con seguimiento cardiológico continuo, control estricto de los factores de riesgo y, cuando se indica, rehabilitación cardiaca. El pronóstico depende de qué tan rápido se restableció el flujo sanguíneo y de la extensión del daño al músculo cardiaco.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento del infarto agudo de miocardio con elevación del ST"],
    relatedServices: ["s-cateterismo", "s-angioplastia", "s-ecg", "s-ecocardiograma"],
    relatedSymptoms: ["sy-dolor-pecho", "sy-falta-aire", "sy-palpitaciones"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/infarto-agudo-del-miocardio.jpg",
    seo: {
      title: "Infarto Agudo del Miocardio",
      description:
        "¿Qué es el infarto agudo del miocardio? Síntomas, causas y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "infarto agudo del miocardio en Tuxtla Gutiérrez",
        "ataque al corazón Chiapas",
        "cardiólogo para infarto en Tuxtla Gutiérrez",
      ],
    },
  },
  {
    id: "d-insuficiencia-cardiaca",
    slug: "insuficiencia-cardiaca",
    name: "Insuficiencia Cardiaca",
    technicalName: "Insuficiencia Cardiaca",
    colloquialNames: ["corazón débil", "corazón cansado"],
    description:
      "La insuficiencia cardiaca es una condición en la que el corazón no logra bombear sangre con la fuerza suficiente para cubrir las necesidades del cuerpo, o no logra llenarse de forma adecuada entre cada latido. No significa que el corazón haya dejado de funcionar, sino que trabaja por debajo de su capacidad normal, lo que provoca acumulación de líquido en pulmones, piernas y abdomen.",
    symptoms: [
      "Falta de aire al esfuerzo o al recostarse",
      "Hinchazón en piernas y tobillos",
      "Fatiga y debilidad persistente",
      "Hinchazón abdominal",
      "Aumento de peso inesperado por retención de líquidos",
      "Tos o sibilancias, sobre todo al recostarse",
    ],
    causes: [
      "Daño previo al músculo cardiaco por un infarto",
      "Hipertensión arterial de larga evolución no controlada",
      "Valvulopatías cardiacas",
      "Cardiomiopatías",
      "Arritmias sostenidas de larga duración",
    ],
    riskFactors: [
      "Infarto previo",
      "Hipertensión arterial no controlada",
      "Diabetes",
      "Enfermedad arterial coronaria",
      "Edad mayor a 65 años",
    ],
    mexicoStats:
      "La insuficiencia cardiaca es una de las principales causas de hospitalización en adultos mayores en México, y gran parte de los reingresos hospitalarios se relacionan con un seguimiento médico interrumpido o un control inadecuado de líquidos y medicamentos.",
    complications: [
      "Hospitalizaciones recurrentes por descompensación",
      "Arritmias graves",
      "Daño renal asociado",
      "Reducción progresiva de la capacidad física",
    ],
    treatments: [
      "Control del volumen de líquidos y restricción de sodio",
      "Seguimiento cardiológico periódico con ecocardiograma de control",
      "Tratamiento de la causa de fondo (hipertensión, valvulopatía, arritmia)",
      "Programa de rehabilitación cardiaca cuando está indicado",
    ],
    faqs: [
      {
        question: "¿Insuficiencia cardiaca significa que el corazón se va a detener?",
        answer:
          "No. Insuficiencia cardiaca significa que el corazón bombea por debajo de su capacidad normal, no que esté a punto de detenerse. Con tratamiento y seguimiento adecuado, muchas personas mantienen una buena calidad de vida durante años.",
      },
      {
        question: "¿Por qué la insuficiencia cardiaca causa hinchazón en las piernas?",
        answer:
          "Cuando el corazón no bombea con suficiente fuerza, la sangre se acumula en las venas y el líquido se filtra hacia los tejidos, generalmente primero en piernas y tobillos por efecto de la gravedad, y en etapas más avanzadas también en el abdomen.",
      },
      {
        question: "¿Con qué frecuencia debo revisarme si tengo insuficiencia cardiaca?",
        answer:
          "La frecuencia la determina el cardiólogo tratante según la gravedad del caso, pero en general requiere control periódico con ecocardiograma y ajuste continuo del tratamiento, además de vigilancia del peso diario en casa para detectar retención de líquidos a tiempo.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de la insuficiencia cardiaca"],
    relatedServices: ["s-ecocardiograma", "s-irm-cardiaca", "s-holter", "s-mapa"],
    relatedSymptoms: [
      "sy-falta-aire",
      "sy-hinchazon-edema",
      "sy-ascitis",
      "sy-aumento-peso",
      "sy-fatiga-debilidad",
      "sy-cansancio-ejercicio",
      "sy-falta-apetito",
      "sy-tos-sibilancias",
    ],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/insuficiencia-cardiaca.jpg",
    seo: {
      title: "Insuficiencia Cardiaca",
      description:
        "¿Qué es la insuficiencia cardiaca? Causas, síntomas y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "insuficiencia cardiaca en Tuxtla Gutiérrez",
        "corazón débil Chiapas",
        "cardiólogo para insuficiencia cardiaca",
      ],
    },
  },
  {
    id: "d-arritmias",
    slug: "arritmias-cardiacas",
    name: "Arritmias Cardiacas",
    technicalName: "Arritmias Cardiacas",
    colloquialNames: ["ritmo cardiaco irregular", "corazón acelerado"],
    description:
      "Las arritmias cardiacas son alteraciones del ritmo eléctrico normal del corazón: puede latir demasiado rápido, demasiado lento o de forma irregular. Algunas son inofensivas y no requieren tratamiento, mientras que otras pueden aumentar el riesgo de formación de coágulos, desmayos o complicaciones graves, por lo que su evaluación con un cardiólogo es necesaria incluso cuando los episodios son breves.",
    symptoms: [
      "Latidos del corazón rápidos o irregulares",
      "Sensación de que el corazón se detiene o da un vuelco",
      "Mareo o sensación de desmayo",
      "Dificultad para concentrarse durante los episodios",
      "Fatiga inexplicable",
    ],
    causes: [
      "Alteración del sistema de conducción eléctrica del corazón",
      "Enfermedad arterial coronaria",
      "Valvulopatías cardiacas",
      "Desequilibrios de electrolitos",
      "Consumo elevado de cafeína, alcohol o estimulantes",
    ],
    riskFactors: [
      "Edad mayor a 60 años",
      "Hipertensión arterial",
      "Enfermedad cardiaca estructural previa",
      "Hipertiroidismo no controlado",
      "Apnea del sueño",
    ],
    mexicoStats:
      "Las arritmias, en particular la fibrilación auricular, aumentan de frecuencia con la edad y son una causa reconocida de consulta cardiológica de urgencia en adultos mayores en México.",
    complications: [
      "Formación de coágulos con riesgo de evento cerebrovascular",
      "Desmayos con riesgo de caídas y lesiones",
      "Insuficiencia cardiaca si la arritmia es sostenida",
      "Paro cardiaco en arritmias graves no tratadas",
    ],
    treatments: [
      "Monitoreo del ritmo cardiaco con Holter o estudios electrocardiográficos",
      "Ajuste de factores desencadenantes (cafeína, alcohol, desequilibrios de electrolitos)",
      "Implante de marcapasos cuando el ritmo es demasiado lento",
      "Seguimiento cardiológico continuo para prevenir complicaciones",
    ],
    faqs: [
      {
        question: "¿Toda arritmia cardiaca es peligrosa?",
        answer:
          "No. Muchas arritmias son benignas y no requieren tratamiento, pero solo un cardiólogo puede diferenciarlas de las que sí representan un riesgo, por lo que cualquier episodio de palpitaciones persistente amerita evaluación con electrocardiograma u Holter.",
      },
      {
        question: "¿Qué estudio detecta mejor una arritmia que aparece y desaparece?",
        answer:
          "El Holter, que registra el ritmo cardiaco de forma continua durante 24 a 48 horas, es el estudio indicado cuando la arritmia es intermitente y un electrocardiograma de un solo momento podría no captarla.",
      },
      {
        question: "¿Las palpitaciones ocasionales siempre son una arritmia?",
        answer:
          "No siempre; pueden deberse a estrés, cafeína o esfuerzo físico. Sin embargo, cuando son frecuentes, duran varios minutos o se acompañan de mareo, conviene que un cardiólogo las evalúe para descartar una arritmia que requiera tratamiento.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de las arritmias cardiacas"],
    relatedServices: ["s-ecg", "s-holter", "s-prueba-esfuerzo", "s-marcapasos", "s-mesa-inclinada"],
    relatedSymptoms: ["sy-palpitaciones", "sy-dificultad-concentrarse"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/arritmias-cardiacas.jpg",
    seo: {
      title: "Arritmias Cardiacas",
      description:
        "¿Qué son las arritmias cardiacas? Causas, síntomas y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "arritmias cardiacas en Tuxtla Gutiérrez",
        "ritmo cardiaco irregular Chiapas",
        "cardiólogo para arritmias",
      ],
    },
  },
  {
    id: "d-malformaciones-av",
    slug: "malformaciones-arteriovenosas",
    name: "Malformaciones Arteriovenosas",
    technicalName: "Malformaciones Arteriovenosas",
    colloquialNames: ["conexión anormal entre vasos sanguíneos"],
    description:
      "Las malformaciones arteriovenosas son conexiones anormales entre una arteria y una vena que se forman sin pasar por la red normal de capilares, lo que altera la presión y el flujo sanguíneo en la zona afectada. Pueden presentarse desde el nacimiento o desarrollarse con el tiempo, y su evaluación cardiovascular es importante porque pueden afectar la circulación de forma significativa según su tamaño y ubicación.",
    symptoms: [
      "Fatiga o debilidad asociada a la zona afectada",
      "Sensación de pulso o vibración perceptible sobre la piel",
      "Hinchazón localizada en la zona de la malformación",
      "En casos más grandes, sobrecarga del trabajo del corazón",
    ],
    causes: [
      "Alteración en el desarrollo de los vasos sanguíneos antes del nacimiento",
      "Formación adquirida tras un traumatismo o procedimiento vascular previo",
    ],
    riskFactors: [
      "Antecedente de traumatismo vascular",
      "Procedimientos vasculares previos en la zona",
      "Condiciones genéticas que afectan la formación de vasos sanguíneos",
    ],
    mexicoStats: undefined,
    complications: [
      "Sobrecarga de trabajo para el corazón en malformaciones grandes",
      "Sangrado si la malformación se rompe",
      "Alteración del flujo sanguíneo normal a los tejidos cercanos",
    ],
    treatments: [
      "Evaluación con estudios de imagen vascular para definir tamaño y ubicación",
      "Seguimiento cardiológico cuando la malformación afecta la carga de trabajo del corazón",
      "Valoración conjunta con especialistas vasculares según el caso",
    ],
    faqs: [
      {
        question: "¿Una malformación arteriovenosa siempre da síntomas?",
        answer:
          "No siempre. Las malformaciones pequeñas pueden no causar ningún síntoma y descubrirse de forma incidental en un estudio de imagen realizado por otro motivo, mientras que las más grandes sí pueden generar síntomas relacionados con el flujo sanguíneo alterado.",
      },
      {
        question: "¿Por qué una malformación arteriovenosa afecta al corazón?",
        answer:
          "Cuando la conexión anormal es grande, permite que la sangre pase de la arteria a la vena sin la resistencia normal de los capilares, lo que obliga al corazón a bombear un volumen mayor de sangre para mantener la circulación adecuada al resto del cuerpo.",
      },
      {
        question: "¿Qué estudio ayuda a evaluar una malformación arteriovenosa?",
        answer:
          "La ecografía vascular Doppler permite valorar el flujo anormal entre la arteria y la vena, y en algunos casos se complementa con resonancia magnética para definir con mayor detalle su tamaño y extensión.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico de malformaciones vasculares"],
    relatedServices: ["s-eco-vascular-doppler", "s-irm-cardiaca"],
    relatedSymptoms: ["sy-fatiga-debilidad"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/malformaciones-arteriovenosas.jpg",
    seo: {
      title: "Malformaciones Arteriovenosas",
      description:
        "¿Qué son las malformaciones arteriovenosas? Evaluación y seguimiento cardiológico en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "malformaciones arteriovenosas en Tuxtla Gutiérrez",
        "malformación vascular Chiapas",
        "cardiólogo para malformaciones vasculares",
      ],
    },
  },
  {
    id: "d-angina-pecho",
    slug: "angina-de-pecho",
    name: "Angina de Pecho",
    technicalName: "Angina de Pecho",
    colloquialNames: ["dolor de pecho al esfuerzo"],
    description:
      "La angina de pecho es el dolor u opresión en el pecho que aparece cuando el corazón no recibe suficiente sangre oxigenada para la actividad que está realizando, generalmente por un estrechamiento de una arteria coronaria. A diferencia del infarto, el flujo no está completamente bloqueado, por lo que el dolor suele aparecer con el esfuerzo y mejorar con el reposo, pero su presencia indica que la circulación coronaria ya está comprometida.",
    symptoms: [
      "Opresión o dolor en el pecho al esfuerzo físico",
      "Dolor que mejora con el reposo",
      "Falta de aire asociada al dolor",
      "Dolor que puede extenderse al brazo o la mandíbula",
    ],
    causes: [
      "Estrechamiento de una arteria coronaria por placa de ateroma",
      "Espasmo de una arteria coronaria",
    ],
    riskFactors: [
      "Enfermedad arterial coronaria",
      "Hipertensión arterial",
      "Colesterol elevado",
      "Tabaquismo",
      "Diabetes",
    ],
    mexicoStats: undefined,
    complications: [
      "Progresión a infarto agudo del miocardio si no se trata la causa de fondo",
      "Limitación progresiva de la actividad física por el dolor",
    ],
    treatments: [
      "Identificación del grado de obstrucción coronaria con estudios de esfuerzo o cateterismo",
      "Control estricto de los factores de riesgo cardiovascular",
      "Angioplastia coronaria cuando el estrechamiento es significativo",
      "Seguimiento cardiológico periódico",
    ],
    faqs: [
      {
        question: "¿La angina de pecho es lo mismo que un infarto?",
        answer:
          "No. En la angina de pecho el flujo sanguíneo está reducido pero no bloqueado por completo, por lo que el dolor suele mejorar con el reposo; en el infarto el bloqueo es completo y el dolor no cede, lo que representa una urgencia médica inmediata.",
      },
      {
        question: "¿La angina de pecho siempre aparece con el esfuerzo?",
        answer:
          "La forma más común sí aparece con el esfuerzo y mejora con el reposo, pero existe una forma menos común que puede aparecer en reposo, la cual requiere evaluación cardiológica urgente porque puede indicar mayor riesgo de infarto.",
      },
      {
        question: "¿Qué estudio confirma la causa de la angina de pecho?",
        answer:
          "La prueba de esfuerzo ayuda a reproducir el dolor bajo condiciones controladas y observar el electrocardiograma durante el esfuerzo; si el resultado es sospechoso, el cateterismo cardiaco confirma el grado de obstrucción de las arterias coronarias.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento del síndrome coronario crónico"],
    relatedServices: ["s-prueba-esfuerzo", "s-cateterismo", "s-ecg"],
    relatedSymptoms: ["sy-dolor-pecho", "sy-falta-aire"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/angina-de-pecho.jpg",
    seo: {
      title: "Angina de Pecho",
      description:
        "¿Qué es la angina de pecho? Causas, síntomas y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "angina de pecho en Tuxtla Gutiérrez",
        "dolor de pecho al esfuerzo Chiapas",
        "cardiólogo para angina de pecho",
      ],
    },
  },
  {
    id: "d-aneurisma-aorta",
    slug: "aneurisma-de-aorta",
    name: "Aneurisma de Aorta",
    technicalName: "Aneurisma de Aorta",
    colloquialNames: ["dilatación de la arteria aorta"],
    description:
      "El aneurisma de aorta es una dilatación anormal y progresiva de la pared de la aorta, la arteria principal que lleva sangre del corazón al resto del cuerpo. Suele crecer lentamente y sin síntomas durante años, por lo que la mayoría se detecta en estudios de imagen realizados por otro motivo; su principal riesgo es que, si crece lo suficiente, la pared puede debilitarse al punto de romperse.",
    symptoms: [
      "Generalmente sin síntomas en etapas iniciales",
      "Dolor en el pecho o abdomen si el aneurisma crece de forma significativa",
      "Sensación de pulso abdominal en aneurismas grandes",
    ],
    causes: [
      "Debilitamiento progresivo de la pared de la aorta",
      "Hipertensión arterial de larga evolución",
      "Predisposición genética en el tejido de la pared arterial",
    ],
    riskFactors: [
      "Hipertensión arterial no controlada",
      "Tabaquismo",
      "Edad mayor a 60 años",
      "Antecedentes familiares de aneurisma de aorta",
    ],
    mexicoStats: undefined,
    complications: [
      "Ruptura del aneurisma, una urgencia médica grave",
      "Disección de la pared de la aorta",
    ],
    treatments: [
      "Vigilancia periódica con estudios de imagen para medir el crecimiento",
      "Control estricto de la presión arterial para reducir la tensión sobre la pared del vaso",
      "Valoración para tratamiento según el tamaño y la velocidad de crecimiento del aneurisma",
    ],
    faqs: [
      {
        question: "¿Un aneurisma de aorta da síntomas antes de ser peligroso?",
        answer:
          "La mayoría no da síntomas mientras crece lentamente, por lo que suele descubrirse de forma incidental en un estudio de imagen. Esta es precisamente la razón por la que la vigilancia periódica es tan importante una vez identificado, aunque el paciente se sienta bien.",
      },
      {
        question: "¿Todos los aneurismas de aorta requieren tratamiento inmediato?",
        answer:
          "No. Los aneurismas pequeños suelen vigilarse de forma periódica con estudios de imagen, mientras que el tratamiento se considera cuando el tamaño o la velocidad de crecimiento aumentan el riesgo de ruptura.",
      },
      {
        question: "¿Qué estudio detecta un aneurisma de aorta?",
        answer:
          "La ecografía vascular Doppler y la resonancia magnética cardiaca son los estudios principales para identificar y medir un aneurisma de aorta, y permiten dar seguimiento a su tamaño en el tiempo sin exponer al paciente a radiación repetida.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento del aneurisma de aorta"],
    relatedServices: ["s-irm-cardiaca", "s-eco-vascular-doppler"],
    relatedSymptoms: ["sy-dolor-pecho"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/aneurisma-de-aorta.jpg",
    seo: {
      title: "Aneurisma de Aorta",
      description:
        "¿Qué es el aneurisma de aorta? Causas, vigilancia y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "aneurisma de aorta en Tuxtla Gutiérrez",
        "dilatación de la aorta Chiapas",
        "cardiólogo para aneurisma de aorta",
      ],
    },
  },
  {
    id: "d-hipertension",
    slug: "hipertension-arterial",
    name: "Hipertensión Arterial",
    technicalName: "Hipertensión Arterial Sistémica",
    colloquialNames: ["presión alta"],
    description:
      "La hipertensión arterial es la elevación sostenida de la presión con la que la sangre circula por las arterias. Suele no presentar síntomas evidentes durante años, por lo que se detecta principalmente en revisiones médicas de rutina, pero su efecto sostenido sobre las arterias y el corazón la convierte en uno de los principales factores de riesgo cardiovascular que un cardiólogo evalúa y da seguimiento.",
    symptoms: [
      "Generalmente sin síntomas evidentes",
      "Dolor de cabeza ocasional",
      "Dificultad para concentrarse",
      "Visión borrosa esporádica",
    ],
    causes: [
      "Predisposición genética",
      "Consumo elevado de sodio",
      "Sedentarismo",
      "Sobrepeso u obesidad",
      "Estrés crónico sostenido",
    ],
    riskFactors: [
      "Antecedentes familiares de hipertensión",
      "Edad mayor a 40 años",
      "Sobrepeso",
      "Tabaquismo",
      "Consumo elevado de alcohol",
    ],
    mexicoStats:
      "Según encuestas nacionales de salud, poco más de 1 de cada 4 personas adultas en México vive con hipertensión arterial, y una proporción importante lo desconoce por falta de revisión médica periódica.",
    complications: [
      "Enfermedad arterial coronaria",
      "Insuficiencia cardiaca",
      "Aneurisma de aorta",
      "Enfermedad renal crónica",
      "Eventos cerebrovasculares",
    ],
    treatments: [
      "Monitoreo ambulatorio de la presión arterial para confirmar el diagnóstico real",
      "Cambios en la alimentación con reducción de sodio",
      "Actividad física regular supervisada",
      "Control periódico con el cardiólogo tratante",
    ],
    faqs: [
      {
        question: "¿La hipertensión arterial es lo mismo que la presión alta?",
        answer:
          "Sí, hipertensión arterial y presión alta se refieren a la misma condición: la elevación sostenida de la presión con la que la sangre circula por las arterias. Los términos se usan de forma intercambiable tanto en consulta médica como en el lenguaje cotidiano.",
      },
      {
        question: "¿Por qué un cardiólogo da seguimiento a la hipertensión si no es una enfermedad del corazón en sí?",
        answer:
          "Porque la presión arterial elevada sostenida es uno de los principales factores que, con los años, daña directamente el corazón y las arterias, aumentando el riesgo de insuficiencia cardiaca, enfermedad arterial coronaria y aneurisma de aorta, por lo que su control forma parte central de la prevención cardiovascular.",
      },
      {
        question: "¿Una sola toma de presión alta en el consultorio significa que tengo hipertensión?",
        answer:
          "No necesariamente; una sola lectura elevada puede deberse a nervios o al momento de la medición. El diagnóstico confiable suele confirmarse con un monitoreo ambulatorio de la presión arterial (MAPA) durante 24 horas, que refleja el comportamiento real de la presión en la vida diaria.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de la hipertensión arterial"],
    relatedServices: ["s-mapa", "s-ecg"],
    relatedSymptoms: ["sy-dolor-pecho", "sy-dificultad-concentrarse"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/hipertension-arterial.jpg",
    seo: {
      title: "Hipertensión Arterial",
      description:
        "¿Tienes presión alta? Conoce causas, riesgos y control de la hipertensión arterial con cardiólogos en Tuxtla Gutiérrez.",
      keywords: [
        "hipertensión arterial en Tuxtla Gutiérrez",
        "presión alta Chiapas",
        "cardiólogo para hipertensión",
      ],
    },
  },
  {
    id: "d-eac",
    slug: "enfermedad-arterial-coronaria",
    name: "Enfermedad Arterial Coronaria",
    technicalName: "Enfermedad Arterial Coronaria",
    colloquialNames: ["arterias del corazón tapadas"],
    description:
      "La enfermedad arterial coronaria es la acumulación progresiva de placa de colesterol en las paredes de las arterias que irrigan el corazón, reduciendo poco a poco el espacio disponible para el paso de la sangre. Es la causa de fondo más frecuente detrás de la angina de pecho y del infarto agudo del miocardio, y su progresión puede ser silenciosa durante años antes de dar los primeros síntomas.",
    symptoms: [
      "Dolor u opresión en el pecho al esfuerzo",
      "Falta de aire al realizar actividad física habitual",
      "Cansancio inusual al ejercitarse",
      "En casos avanzados, dolor en reposo",
    ],
    causes: [
      "Acumulación progresiva de placa de colesterol en la pared arterial",
      "Inflamación crónica de la pared de las arterias coronarias",
    ],
    riskFactors: [
      "Colesterol elevado",
      "Hipertensión arterial",
      "Tabaquismo",
      "Diabetes",
      "Antecedentes familiares de enfermedad coronaria",
    ],
    mexicoStats: undefined,
    complications: [
      "Angina de pecho progresiva",
      "Infarto agudo del miocardio",
      "Insuficiencia cardiaca",
    ],
    treatments: [
      "Control estricto de colesterol, presión arterial y glucosa",
      "Prueba de esfuerzo o estudio de estrés farmacológico para evaluar la gravedad",
      "Cateterismo cardiaco diagnóstico cuando el riesgo es alto",
      "Angioplastia coronaria cuando la obstrucción es significativa",
    ],
    faqs: [
      {
        question: "¿La enfermedad arterial coronaria da síntomas desde el principio?",
        answer:
          "No necesariamente. Puede progresar de forma silenciosa durante años antes de que la obstrucción sea suficiente para causar síntomas como dolor de pecho o falta de aire al esfuerzo, por lo que el control de factores de riesgo es importante incluso sin síntomas.",
      },
      {
        question: "¿Qué diferencia hay entre enfermedad arterial coronaria y angina de pecho?",
        answer:
          "La enfermedad arterial coronaria es la acumulación de placa en las arterias del corazón; la angina de pecho es el síntoma de dolor que aparece cuando esa acumulación ya reduce el flujo de sangre lo suficiente para que el músculo cardiaco no reciba el oxígeno que necesita durante el esfuerzo.",
      },
      {
        question: "¿El cateterismo cardiaco es necesario para todos los casos?",
        answer:
          "No. El cateterismo se reserva para los casos donde los estudios no invasivos (prueba de esfuerzo, ecocardiograma de estrés) sugieren una obstrucción significativa o cuando existe alto riesgo cardiovascular, ya que permite ver las arterias coronarias de forma directa.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento del síndrome coronario crónico"],
    relatedServices: ["s-cateterismo", "s-angioplastia", "s-prueba-esfuerzo", "s-eco-estres-farmacologico"],
    relatedSymptoms: ["sy-dolor-pecho", "sy-falta-aire", "sy-cansancio-ejercicio"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/enfermedad-arterial-coronaria.jpg",
    seo: {
      title: "Enfermedad Arterial Coronaria",
      description:
        "¿Qué es la enfermedad arterial coronaria? Causas, riesgos y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "enfermedad arterial coronaria en Tuxtla Gutiérrez",
        "arterias del corazón tapadas Chiapas",
        "cardiólogo intervencionista Tuxtla Gutiérrez",
      ],
    },
  },
  {
    id: "d-valvulopatias",
    slug: "valvulopatias-cardiacas",
    name: "Valvulopatías Cardiacas",
    technicalName: "Valvulopatías Cardiacas",
    colloquialNames: ["enfermedad de las válvulas del corazón"],
    description:
      "Las valvulopatías cardiacas son alteraciones en una o más de las cuatro válvulas del corazón, que pueden no abrir por completo (estenosis) o no cerrar por completo (insuficiencia), afectando el flujo normal de sangre dentro del corazón. Algunas son congénitas y otras se desarrollan con la edad o tras infecciones, y su gravedad varía ampliamente, por lo que requieren seguimiento cardiológico con estudios de imagen.",
    symptoms: [
      "Falta de aire, sobre todo al esfuerzo",
      "Fatiga y debilidad",
      "Palpitaciones",
      "En casos avanzados, hinchazón en piernas",
    ],
    causes: [
      "Degeneración de la válvula asociada a la edad",
      "Enfermedad valvular congénita",
      "Secuela de fiebre reumática o endocarditis previa",
    ],
    riskFactors: [
      "Edad avanzada",
      "Antecedente de fiebre reumática",
      "Infección previa del corazón (endocarditis)",
      "Enfermedad valvular congénita",
    ],
    mexicoStats: undefined,
    complications: [
      "Insuficiencia cardiaca",
      "Arritmias, en particular fibrilación auricular",
      "Formación de coágulos",
    ],
    treatments: [
      "Seguimiento periódico con ecocardiograma para medir la gravedad",
      "Control de síntomas y de la causa de fondo",
      "Valoración para reparación o sustitución valvular en casos avanzados",
    ],
    faqs: [
      {
        question: "¿Toda valvulopatía cardiaca requiere cirugía?",
        answer:
          "No. Muchas valvulopatías leves o moderadas solo requieren seguimiento periódico con ecocardiograma para vigilar que no progresen; la intervención se considera cuando la válvula afecta de forma significativa la función del corazón o causa síntomas relevantes.",
      },
      {
        question: "¿Cómo se detecta una valvulopatía cardiaca?",
        answer:
          "Generalmente se sospecha por un soplo cardiaco detectado en la exploración física y se confirma con un ecocardiograma, que permite ver el movimiento de las válvulas y medir la gravedad de la alteración con precisión.",
      },
      {
        question: "¿Una valvulopatía leve puede empeorar con el tiempo?",
        answer:
          "Sí, algunas valvulopatías son progresivas, por lo que incluso los casos leves requieren seguimiento periódico con el cardiólogo para detectar a tiempo cualquier cambio en su gravedad.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de las valvulopatías cardiacas"],
    relatedServices: ["s-ecocardiograma", "s-eco-transesofagico"],
    relatedSymptoms: ["sy-falta-aire", "sy-fatiga-debilidad", "sy-palpitaciones"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/valvulopatias-cardiacas.jpg",
    seo: {
      title: "Valvulopatías Cardiacas",
      description:
        "¿Qué son las valvulopatías cardiacas? Causas, síntomas y seguimiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "valvulopatías cardiacas en Tuxtla Gutiérrez",
        "enfermedad de las válvulas del corazón Chiapas",
        "cardiólogo para válvulas del corazón",
      ],
    },
  },
  {
    id: "d-fibrilacion-auricular",
    slug: "fibrilacion-auricular",
    name: "Fibrilación Auricular",
    technicalName: "Fibrilación Auricular",
    colloquialNames: ["arritmia de las aurículas"],
    description:
      "La fibrilación auricular es la arritmia sostenida más común: las aurículas, las cámaras superiores del corazón, se contraen de forma rápida y desorganizada en lugar de hacerlo de manera coordinada. Esto reduce la eficiencia del bombeo y favorece la formación de coágulos dentro del corazón, por lo que además de controlar el ritmo, su manejo incluye evaluar el riesgo de eventos cerebrovasculares.",
    symptoms: [
      "Palpitaciones o sensación de latido irregular",
      "Falta de aire",
      "Fatiga",
      "Mareo",
    ],
    causes: [
      "Alteración del sistema eléctrico de las aurículas",
      "Valvulopatías cardiacas",
      "Hipertensión arterial de larga evolución",
      "Hipertiroidismo no controlado",
    ],
    riskFactors: [
      "Edad mayor a 65 años",
      "Hipertensión arterial",
      "Valvulopatía cardiaca",
      "Consumo elevado de alcohol",
      "Apnea del sueño",
    ],
    mexicoStats: undefined,
    complications: [
      "Formación de coágulos con riesgo de evento cerebrovascular",
      "Insuficiencia cardiaca si la arritmia es sostenida",
    ],
    treatments: [
      "Control del ritmo o de la frecuencia cardiaca según el caso",
      "Evaluación del riesgo de formación de coágulos",
      "Monitoreo con Holter o electrocardiograma seriado",
      "Ecocardiograma transesofágico cuando se requiere evaluar el riesgo antes de ciertos procedimientos",
    ],
    faqs: [
      {
        question: "¿La fibrilación auricular se siente siempre?",
        answer:
          "No. Algunos episodios son asintomáticos y se descubren por un electrocardiograma o Holter realizado por otro motivo, lo que hace importante el seguimiento cardiológico en personas con factores de riesgo aunque no perciban palpitaciones.",
      },
      {
        question: "¿Por qué la fibrilación auricular aumenta el riesgo de evento cerebrovascular?",
        answer:
          "Porque la contracción desorganizada de las aurículas permite que la sangre se estanque en ciertas zonas del corazón, favoreciendo la formación de coágulos que, si se desprenden, pueden viajar hacia el cerebro.",
      },
      {
        question: "¿Se puede regresar a un ritmo cardiaco normal después de la fibrilación auricular?",
        answer:
          "En muchos casos sí, dependiendo del tiempo de evolución y la causa de fondo; el cardiólogo determina si es mejor buscar restaurar el ritmo normal o controlar la frecuencia cardiaca manteniendo la arritmia bajo vigilancia.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de la fibrilación auricular"],
    relatedServices: ["s-ecg", "s-holter", "s-eco-transesofagico", "s-marcapasos"],
    relatedSymptoms: ["sy-palpitaciones", "sy-falta-aire"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/fibrilacion-auricular.jpg",
    seo: {
      title: "Fibrilación Auricular",
      description:
        "¿Qué es la fibrilación auricular? Causas, riesgos y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "fibrilación auricular en Tuxtla Gutiérrez",
        "arritmia de las aurículas Chiapas",
        "cardiólogo para fibrilación auricular",
      ],
    },
  },
  {
    id: "d-cardiomiopatias",
    slug: "cardiomiopatias",
    name: "Cardiomiopatías",
    technicalName: "Cardiomiopatías",
    colloquialNames: ["enfermedad del músculo del corazón"],
    description:
      "Las cardiomiopatías son enfermedades del músculo cardiaco que alteran su tamaño, grosor o capacidad de contraerse, sin que la causa sea directamente una obstrucción de las arterias coronarias. Pueden ser de origen genético, adquiridas tras una infección o secundarias a otra enfermedad, y su evaluación con ecocardiograma es clave para definir el tipo específico y el tratamiento adecuado.",
    symptoms: [
      "Falta de aire",
      "Fatiga y debilidad",
      "Hinchazón en piernas",
      "Palpitaciones",
    ],
    causes: [
      "Predisposición genética",
      "Infección viral previa del músculo cardiaco",
      "Hipertensión arterial de larga evolución no controlada",
      "Consumo elevado y prolongado de alcohol",
    ],
    riskFactors: [
      "Antecedentes familiares de cardiomiopatía",
      "Hipertensión arterial no controlada",
      "Infección viral reciente con afectación cardiaca",
    ],
    mexicoStats: undefined,
    complications: [
      "Insuficiencia cardiaca",
      "Arritmias graves",
      "Formación de coágulos dentro del corazón",
    ],
    treatments: [
      "Ecocardiograma para definir el tipo y la gravedad de la cardiomiopatía",
      "Resonancia magnética cardiaca cuando se requiere mayor detalle del tejido muscular",
      "Control de la causa de fondo cuando es identificable",
      "Seguimiento cardiológico continuo",
    ],
    faqs: [
      {
        question: "¿Las cardiomiopatías son siempre hereditarias?",
        answer:
          "No todas. Algunas tienen un componente genético claro y pueden presentarse en varios miembros de una familia, pero otras se desarrollan por infecciones previas, presión arterial no controlada u otras causas adquiridas.",
      },
      {
        question: "¿Qué diferencia hay entre cardiomiopatía y enfermedad arterial coronaria?",
        answer:
          "La enfermedad arterial coronaria afecta las arterias que irrigan el corazón; la cardiomiopatía afecta directamente al músculo cardiaco en sí, aunque ambas pueden, con el tiempo, llevar a una insuficiencia cardiaca si no se tratan.",
      },
      {
        question: "¿Se puede hacer deporte con una cardiomiopatía?",
        answer:
          "Depende por completo del tipo y la gravedad de la cardiomiopatía; algunas formas requieren restricción de la actividad física intensa, por lo que esta decisión siempre debe tomarla el cardiólogo tratante tras una evaluación completa.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de las cardiomiopatías"],
    relatedServices: ["s-ecocardiograma", "s-irm-cardiaca"],
    relatedSymptoms: ["sy-falta-aire", "sy-fatiga-debilidad", "sy-hinchazon-edema"],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/cardiomiopatias.jpg",
    seo: {
      title: "Cardiomiopatías",
      description:
        "¿Qué son las cardiomiopatías? Causas, síntomas y tratamiento con cardiólogos en Tuxtla Gutiérrez, Chiapas.",
      keywords: [
        "cardiomiopatías en Tuxtla Gutiérrez",
        "enfermedad del músculo del corazón Chiapas",
        "cardiólogo para cardiomiopatías",
      ],
    },
  },
  {
    id: "d-dislipidemia",
    slug: "dislipidemia-colesterol-alto",
    name: "Dislipidemia (Colesterol Alto)",
    technicalName: "Dislipidemia",
    colloquialNames: ["colesterol alto", "triglicéridos altos"],
    description:
      "La dislipidemia es la alteración en los niveles de grasas en la sangre, como el colesterol y los triglicéridos, que favorece la acumulación progresiva de placa en las paredes de las arterias. No produce síntomas por sí misma, pero es uno de los principales factores de riesgo modificables de la enfermedad arterial coronaria, el infarto y la enfermedad cerebrovascular, por lo que su detección y control son parte central de la prevención cardiovascular.",
    symptoms: [
      "Generalmente sin síntomas, se detecta en estudios de laboratorio",
    ],
    causes: [
      "Predisposición genética",
      "Alimentación con alto contenido de grasas saturadas",
      "Sedentarismo",
      "Sobrepeso u obesidad",
    ],
    riskFactors: [
      "Antecedentes familiares de colesterol elevado",
      "Sobrepeso u obesidad",
      "Diabetes",
      "Sedentarismo",
    ],
    mexicoStats:
      "Los niveles elevados de colesterol y triglicéridos son frecuentes en la población adulta mexicana y suelen pasar desapercibidos durante años por no causar ningún síntoma, por lo que su detección depende de estudios de laboratorio solicitados en consulta.",
    complications: [
      "Enfermedad arterial coronaria",
      "Infarto agudo del miocardio",
      "Aneurisma de aorta",
    ],
    treatments: [
      "Evaluación del riesgo cardiovascular global junto con el resto de factores de riesgo",
      "Cambios en la alimentación orientados a reducir grasas saturadas",
      "Actividad física regular",
      "Seguimiento periódico de laboratorio con el cardiólogo tratante",
    ],
    faqs: [
      {
        question: "¿El colesterol alto da síntomas que yo pueda notar?",
        answer:
          "No. La dislipidemia no produce síntomas evidentes por sí misma, y su único medio real de detección es un estudio de laboratorio solicitado en consulta, por lo que la revisión periódica es la única forma confiable de identificarla a tiempo.",
      },
      {
        question: "¿Por qué un cardiólogo revisa el colesterol si no es un especialista en nutrición?",
        answer:
          "Porque el colesterol y los triglicéridos elevados son factores de riesgo cardiovascular directos: con el tiempo favorecen la acumulación de placa en las arterias del corazón, por lo que su control forma parte esencial de la prevención que hace un cardiólogo, en conjunto con cambios de alimentación y actividad física.",
      },
      {
        question: "¿Toda persona con colesterol alto necesita el mismo nivel de control?",
        answer:
          "No. El nivel de control recomendado depende del riesgo cardiovascular global de cada persona, que considera también la presión arterial, la glucosa, el tabaquismo y los antecedentes familiares, por lo que la meta se individualiza en consulta.",
      },
    ],
    sources: ["Guía de Práctica Clínica CENETEC: Diagnóstico y tratamiento de las dislipidemias"],
    relatedServices: [],
    relatedSymptoms: [],
    lastReviewed: "2026-12-02",
    image: "/images/diseases/dislipidemia-colesterol-alto.jpg",
    seo: {
      title: "Dislipidemia (Colesterol Alto)",
      description:
        "¿Qué es la dislipidemia o colesterol alto? Riesgos cardiovasculares y control con cardiólogos en Tuxtla Gutiérrez.",
      keywords: [
        "colesterol alto en Tuxtla Gutiérrez",
        "dislipidemia Chiapas",
        "cardiólogo para colesterol alto",
      ],
    },
  },
];
