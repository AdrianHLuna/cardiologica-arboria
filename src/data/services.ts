import type { MedicalService } from "@/types/schema";

export const services: MedicalService[] = [
  {
    id: "s-cateterismo",
    slug: "cateterismo-cardiaco",
    name: "Cateterismo Cardiaco",
    description:
      "Estudio invasivo que evalúa de forma directa las arterias coronarias y las cámaras del corazón mediante un catéter guiado desde un vaso sanguíneo periférico.",
    longDescription:
      "El cateterismo cardiaco consiste en introducir un catéter delgado a través de un vaso sanguíneo, generalmente en la muñeca o la ingle, y guiarlo hasta el corazón para inyectar un medio de contraste que permite ver con precisión el estado de las arterias coronarias y la función de las cámaras cardiacas. Es el estudio de referencia cuando los estudios no invasivos sugieren una obstrucción coronaria significativa, y en el mismo procedimiento puede realizarse una angioplastia si se encuentra una obstrucción que lo requiera.",
    type: "hospitalario",
    anesthesiaType: "Anestesia local en el sitio de punción",
    duration: "30 a 60 minutos",
    recoveryTime: "Pocas horas de observación, con alta el mismo día en la mayoría de los casos",
    isPainful: false,
    benefits: [
      "Visualización directa y precisa de las arterias coronarias",
      "Permite diagnóstico y tratamiento en el mismo procedimiento cuando es necesario",
      "Evalúa también la función de las cámaras del corazón",
    ],
    postOpRecommendations: [
      "Reposo relativo del brazo o la pierna usado para la punción durante las primeras horas",
      "Vigilancia del sitio de punción para detectar sangrado o hinchazón",
      "Hidratación adecuada para ayudar a eliminar el medio de contraste",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Hospitalario",
      Duración: "30 a 60 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El cateterismo cardiaco duele?",
        answer:
          "El procedimiento se realiza con anestesia local en el sitio de punción, por lo que no es doloroso; el paciente puede sentir una ligera presión al introducir el catéter, pero permanece despierto durante todo el estudio.",
      },
      {
        question: "¿El cateterismo cardiaco requiere hospitalización prolongada?",
        answer:
          "En la mayoría de los casos no. El paciente permanece en observación unas horas tras el procedimiento y puede recibir el alta el mismo día, salvo que durante el estudio se realice un tratamiento adicional que requiera vigilancia más prolongada.",
      },
    ],
    relatedConditions: ["d-infarto-miocardio", "d-angina-pecho", "d-eac"],
    lastReviewed: "2026-12-02",
    image: "/images/services/cateterismo-cardiaco.jpg",
    seo: {
      title: "Cateterismo Cardiaco",
      description: "Cateterismo cardiaco en Tuxtla Gutiérrez, Chiapas. Evaluación directa de las arterias coronarias.",
      keywords: ["cateterismo cardiaco en Tuxtla Gutiérrez", "cateterismo Chiapas", "cardiólogo intervencionista"],
    },
  },
  {
    id: "s-ecocardiograma",
    slug: "ecocardiograma",
    name: "Ecocardiograma",
    description:
      "Estudio de ultrasonido que permite ver la estructura y el movimiento del corazón en tiempo real, sin radiación.",
    longDescription:
      "El ecocardiograma utiliza ondas de ultrasonido para generar imágenes en movimiento del corazón, permitiendo evaluar el tamaño de sus cámaras, el grosor del músculo, el movimiento de las válvulas y la fuerza con la que el corazón bombea sangre. Es uno de los estudios más utilizados en cardiología porque no usa radiación, no requiere preparación especial y aporta información clave para el diagnóstico de insuficiencia cardiaca, valvulopatías y cardiomiopatías.",
    type: "consultorio",
    duration: "20 a 30 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "No utiliza radiación",
      "Evalúa estructura y función del corazón en tiempo real",
      "No requiere preparación especial",
    ],
    postOpRecommendations: [],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Consultorio",
      Duración: "20 a 30 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El ecocardiograma requiere alguna preparación previa?",
        answer:
          "No. El ecocardiograma no requiere ayuno ni ninguna preparación especial; el paciente solo debe presentarse con ropa cómoda que permita exponer el pecho para colocar el transductor.",
      },
      {
        question: "¿Qué diferencia hay entre un ecocardiograma y un electrocardiograma?",
        answer:
          "El electrocardiograma registra la actividad eléctrica del corazón, mientras que el ecocardiograma muestra, mediante ultrasonido, la estructura física del corazón y su movimiento en tiempo real; ambos estudios se complementan y aportan información distinta.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca", "d-valvulopatias", "d-cardiomiopatias", "d-infarto-miocardio"],
    lastReviewed: "2026-12-02",
    image: "/images/services/ecocardiograma.jpg",
    seo: {
      title: "Ecocardiograma",
      description: "Ecocardiograma en Tuxtla Gutiérrez, Chiapas. Evaluación de la estructura y función del corazón.",
      keywords: ["ecocardiograma en Tuxtla Gutiérrez", "ecocardiograma Chiapas", "estudio del corazón Tuxtla"],
    },
  },
  {
    id: "s-eco-transesofagico",
    slug: "ecocardiograma-transesofagico",
    name: "Ecocardiograma Transesofágico",
    description:
      "Ecocardiograma realizado desde el esófago, que ofrece una vista más cercana y detallada del corazón que el ecocardiograma convencional.",
    longDescription:
      "El ecocardiograma transesofágico utiliza una sonda delgada con un transductor de ultrasonido en su punta, que se introduce a través de la boca hasta el esófago, ubicado justo detrás del corazón. Al eliminar la interferencia de la pared torácica y los pulmones, ofrece imágenes mucho más detalladas de las válvulas cardiacas y de ciertas zonas del corazón, por lo que se utiliza cuando el ecocardiograma convencional no es suficiente, o antes de procedimientos como el control del ritmo en fibrilación auricular.",
    type: "ambulatorio",
    anesthesiaType: "Sedación ligera y anestesia local en la garganta",
    duration: "30 a 45 minutos",
    recoveryTime: "1 a 2 horas de observación por la sedación",
    isPainful: false,
    benefits: [
      "Imágenes mucho más detalladas que el ecocardiograma convencional",
      "Evalúa con precisión las válvulas cardiacas",
      "Permite descartar coágulos antes de ciertos procedimientos",
    ],
    postOpRecommendations: [
      "Ayuno de varias horas antes del estudio por la sedación",
      "No conducir el resto del día por efecto de la sedación",
      "Esperar a que pase el efecto de la anestesia en la garganta antes de comer o beber",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "30 a 45 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El ecocardiograma transesofágico es doloroso?",
        answer:
          "No es doloroso, pero puede resultar incómodo al introducir la sonda; por eso se realiza con sedación ligera y anestesia local en la garganta, lo que hace que la mayoría de los pacientes no recuerde la parte más incómoda del procedimiento.",
      },
      {
        question: "¿Cuándo se necesita un ecocardiograma transesofágico en lugar del convencional?",
        answer:
          "Cuando el ecocardiograma convencional no ofrece suficiente detalle de una válvula o estructura específica, o cuando se necesita descartar coágulos dentro del corazón antes de procedimientos relacionados con arritmias como la fibrilación auricular.",
      },
    ],
    relatedConditions: ["d-valvulopatias", "d-fibrilacion-auricular"],
    lastReviewed: "2026-12-02",
    image: "/images/services/ecocardiograma-transesofagico.jpg",
    seo: {
      title: "Ecocardiograma Transesofágico",
      description: "Ecocardiograma transesofágico en Tuxtla Gutiérrez, Chiapas. Vista detallada de válvulas cardiacas.",
      keywords: [
        "ecocardiograma transesofágico en Tuxtla Gutiérrez",
        "ecocardiograma transesofágico Chiapas",
        "estudio de válvulas cardiacas",
      ],
    },
  },
  {
    id: "s-eco-vascular-doppler",
    slug: "ecografia-vascular-doppler",
    name: "Ecografía Vascular (Doppler)",
    description:
      "Estudio de ultrasonido que evalúa el flujo de sangre en arterias y venas, útil para detectar obstrucciones, malformaciones y aneurismas.",
    longDescription:
      "La ecografía vascular Doppler utiliza ondas de ultrasonido para medir la velocidad y dirección del flujo sanguíneo dentro de arterias y venas. Permite detectar estrechamientos, obstrucciones, malformaciones arteriovenosas y aneurismas sin necesidad de radiación ni medio de contraste, por lo que es frecuentemente el primer estudio de imagen vascular solicitado antes de considerar estudios más detallados como la resonancia magnética.",
    type: "consultorio",
    duration: "20 a 40 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "No utiliza radiación ni medio de contraste",
      "Evalúa la velocidad y dirección real del flujo sanguíneo",
      "Útil para detectar aneurismas y malformaciones vasculares",
    ],
    postOpRecommendations: [],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Consultorio",
      Duración: "20 a 40 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿La ecografía vascular Doppler requiere preparación?",
        answer:
          "Generalmente no requiere ayuno ni preparación especial, salvo indicación específica del cardiólogo según la zona a evaluar.",
      },
      {
        question: "¿Qué detecta una ecografía vascular Doppler?",
        answer:
          "Permite detectar estrechamientos u obstrucciones en arterias y venas, malformaciones arteriovenosas y aneurismas, evaluando directamente la velocidad y dirección del flujo sanguíneo en la zona estudiada.",
      },
    ],
    relatedConditions: ["d-malformaciones-av", "d-aneurisma-aorta"],
    lastReviewed: "2026-12-02",
    image: "/images/services/ecografia-vascular-doppler.jpg",
    seo: {
      title: "Ecografía Vascular Doppler",
      description: "Ecografía vascular Doppler en Tuxtla Gutiérrez, Chiapas. Evaluación del flujo en arterias y venas.",
      keywords: [
        "ecografía vascular Doppler en Tuxtla Gutiérrez",
        "Doppler vascular Chiapas",
        "estudio de arterias y venas",
      ],
    },
  },
  {
    id: "s-irm-cardiaca",
    slug: "resonancia-magnetica-cardiaca",
    name: "Resonancia Magnética Cardiaca (IRM)",
    description:
      "Estudio de imagen avanzada que ofrece un detalle preciso del tejido del corazón y los grandes vasos, sin radiación.",
    longDescription:
      "La resonancia magnética cardiaca utiliza un campo magnético para generar imágenes de alta resolución del músculo cardiaco, las cámaras del corazón y los grandes vasos sanguíneos. Es especialmente útil para evaluar cardiomiopatías, malformaciones vasculares y aneurismas de aorta con un nivel de detalle que otros estudios no siempre ofrecen, y no utiliza radiación ionizante.",
    type: "ambulatorio",
    duration: "45 a 60 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Detalle de imagen muy preciso del tejido cardiaco",
      "No utiliza radiación ionizante",
      "Útil para evaluar cardiomiopatías y aneurismas con precisión",
    ],
    postOpRecommendations: [],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "45 a 60 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿La resonancia magnética cardiaca es incómoda?",
        answer:
          "No es dolorosa, aunque requiere permanecer inmóvil dentro del equipo durante el estudio y puede resultar ruidosa; se informa al paciente previamente para que se sienta preparado.",
      },
      {
        question: "¿Quién no puede realizarse una resonancia magnética cardiaca?",
        answer:
          "Personas con ciertos dispositivos metálicos implantados, como algunos marcapasos antiguos, pueden tener restricciones; por eso se revisa el historial médico completo antes de programar el estudio.",
      },
    ],
    relatedConditions: ["d-insuficiencia-cardiaca", "d-cardiomiopatias", "d-aneurisma-aorta", "d-malformaciones-av"],
    lastReviewed: "2026-12-02",
    image: "/images/services/resonancia-magnetica-cardiaca.jpg",
    seo: {
      title: "Resonancia Magnética Cardiaca",
      description: "Resonancia magnética cardiaca (IRM) en Tuxtla Gutiérrez, Chiapas. Imagen de alta precisión del corazón.",
      keywords: [
        "resonancia magnética cardiaca en Tuxtla Gutiérrez",
        "IRM cardiaca Chiapas",
        "estudio de imagen del corazón",
      ],
    },
  },
  {
    id: "s-prueba-esfuerzo",
    slug: "prueba-de-esfuerzo",
    name: "Prueba de Esfuerzo",
    description:
      "Estudio que evalúa la respuesta del corazón al ejercicio físico controlado en banda o cicloergómetro, con monitoreo electrocardiográfico continuo.",
    longDescription:
      "La prueba de esfuerzo, también conocida como ergometría, consiste en hacer ejercicio de forma progresiva en una banda caminadora o un cicloergómetro mientras se monitorea de forma continua el electrocardiograma, la presión arterial y los síntomas del paciente. Permite detectar si el corazón recibe suficiente flujo sanguíneo durante el esfuerzo y es uno de los estudios principales para evaluar angina de pecho, enfermedad arterial coronaria y ciertas arritmias que solo aparecen con la actividad física.",
    type: "consultorio",
    duration: "30 a 45 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Evalúa la respuesta real del corazón al esfuerzo físico",
      "Ayuda a detectar angina de pecho y arritmias inducidas por el ejercicio",
      "Orienta la capacidad física segura para cada paciente",
    ],
    postOpRecommendations: [
      "Usar ropa y calzado cómodos para caminar o pedalear",
      "Evitar comidas pesadas 2 a 3 horas antes del estudio",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Consultorio",
      Duración: "30 a 45 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿La prueba de esfuerzo es riesgosa?",
        answer:
          "Se realiza bajo supervisión médica continua con monitoreo constante del electrocardiograma y la presión arterial, lo que permite detener el estudio de inmediato si aparece cualquier signo de alarma, haciéndola un procedimiento seguro en la gran mayoría de los casos.",
      },
      {
        question: "¿Qué debo llevar a mi prueba de esfuerzo?",
        answer:
          "Ropa y calzado cómodos para caminar o pedalear, evitar comidas pesadas antes del estudio y, si tomas algún medicamento, preguntar previamente al cardiólogo si debes suspenderlo antes de la prueba.",
      },
    ],
    relatedConditions: ["d-angina-pecho", "d-eac", "d-arritmias"],
    lastReviewed: "2026-12-02",
    image: "/images/services/prueba-de-esfuerzo.jpg",
    seo: {
      title: "Prueba de Esfuerzo",
      description: "Prueba de esfuerzo (ergometría) en Tuxtla Gutiérrez, Chiapas. Evaluación del corazón bajo ejercicio.",
      keywords: ["prueba de esfuerzo en Tuxtla Gutiérrez", "ergometría Chiapas", "prueba de esfuerzo cardiaca"],
    },
  },
  {
    id: "s-mesa-inclinada",
    slug: "prueba-de-mesa-inclinada",
    name: "Prueba de Mesa Inclinada",
    description:
      "Estudio que evalúa episodios de desmayo relacionados con cambios en la presión arterial y el ritmo cardiaco al cambiar de posición.",
    longDescription:
      "La prueba de mesa inclinada (tilt test) consiste en colocar al paciente sobre una mesa motorizada que cambia de posición horizontal a semi-vertical de forma controlada, mientras se monitorea continuamente la presión arterial y el ritmo cardiaco. Se utiliza para reproducir, bajo condiciones seguras, los episodios de mareo o desmayo que algunas personas presentan al estar de pie por tiempo prolongado, ayudando a identificar si su origen es cardiovascular.",
    type: "ambulatorio",
    duration: "30 a 60 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Reproduce el episodio de mareo o desmayo bajo condiciones controladas y seguras",
      "Ayuda a identificar el origen cardiovascular de los desmayos",
      "No es invasiva",
    ],
    postOpRecommendations: [],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "30 a 60 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿La prueba de mesa inclinada provoca el desmayo a propósito?",
        answer:
          "El objetivo es reproducir, bajo vigilancia médica constante y en un entorno seguro, las condiciones que desencadenan el mareo o desmayo en la vida diaria, para poder observar qué sucede con la presión arterial y el ritmo cardiaco en ese momento.",
      },
      {
        question: "¿Para quién está indicada la prueba de mesa inclinada?",
        answer:
          "Está indicada en personas con episodios recurrentes de mareo o desmayo sin causa clara, cuando el cardiólogo necesita determinar si el origen está relacionado con la regulación de la presión arterial o el ritmo cardiaco.",
      },
    ],
    relatedConditions: ["d-arritmias"],
    lastReviewed: "2026-12-02",
    image: "/images/services/prueba-de-mesa-inclinada.jpg",
    seo: {
      title: "Prueba de Mesa Inclinada",
      description: "Prueba de mesa inclinada (tilt test) en Tuxtla Gutiérrez, Chiapas. Evaluación de desmayos de origen cardiovascular.",
      keywords: ["prueba de mesa inclinada en Tuxtla Gutiérrez", "tilt test Chiapas", "estudio de desmayos"],
    },
  },
  {
    id: "s-holter",
    slug: "holter",
    name: "Holter (Monitoreo Ambulatorio del Ritmo Cardiaco)",
    description:
      "Dispositivo portátil que registra el ritmo cardiaco de forma continua durante 24 a 48 horas mientras el paciente realiza sus actividades normales.",
    longDescription:
      "El Holter es un dispositivo pequeño y portátil, conectado a electrodos sobre el pecho, que registra la actividad eléctrica del corazón de forma continua durante 24 a 48 horas mientras el paciente realiza sus actividades cotidianas. Es especialmente útil para detectar arritmias intermitentes que un electrocardiograma de un solo momento podría no captar, correlacionando los episodios registrados con los síntomas que el paciente anota durante ese periodo.",
    type: "ambulatorio",
    duration: "Colocación de 10 a 15 minutos, registro de 24 a 48 horas",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Detecta arritmias intermitentes que un electrocardiograma puntual no capta",
      "Permite correlacionar síntomas con el ritmo cardiaco real en el momento en que ocurren",
      "No interfiere con las actividades normales del paciente",
    ],
    postOpRecommendations: [
      "Evitar mojar los electrodos durante el periodo de registro",
      "Anotar los síntomas y la hora en que ocurren durante el uso del dispositivo",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "24 a 48 horas de registro",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿Puedo bañarme con el Holter puesto?",
        answer:
          "No es recomendable mojar los electrodos durante el periodo de registro, por lo que se indica evitar el baño completo o ducharse mientras el dispositivo está colocado, según las instrucciones específicas del consultorio.",
      },
      {
        question: "¿El Holter interfiere con mis actividades diarias?",
        answer:
          "No. El objetivo del Holter es precisamente registrar el ritmo cardiaco durante las actividades normales del paciente, por lo que se recomienda mantener la rutina habitual (salvo mojar el dispositivo) para obtener un registro representativo.",
      },
    ],
    relatedConditions: ["d-arritmias", "d-insuficiencia-cardiaca", "d-fibrilacion-auricular"],
    lastReviewed: "2026-12-02",
    image: "/images/services/holter.jpg",
    seo: {
      title: "Holter",
      description: "Holter (monitoreo ambulatorio del ritmo cardiaco) en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["Holter en Tuxtla Gutiérrez", "monitoreo de ritmo cardiaco Chiapas", "Holter cardiaco"],
    },
  },
  {
    id: "s-mapa",
    slug: "mapa-presion-arterial",
    name: "MAPA (Monitoreo Ambulatorio de la Presión Arterial)",
    description:
      "Dispositivo portátil que mide la presión arterial de forma automática cada cierto tiempo durante 24 horas, en las actividades normales del paciente.",
    longDescription:
      "El MAPA es un dispositivo portátil conectado a un brazalete que mide la presión arterial de forma automática cada 15 a 30 minutos durante un periodo de 24 horas, incluyendo las horas de sueño. A diferencia de una sola toma en el consultorio, refleja el comportamiento real de la presión arterial durante el día, lo que permite confirmar el diagnóstico de hipertensión arterial y evaluar qué tan bien está controlada en quienes ya tienen tratamiento.",
    type: "ambulatorio",
    duration: "Colocación de 10 minutos, registro de 24 horas",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Refleja el comportamiento real de la presión arterial durante 24 horas",
      "Incluye mediciones durante el sueño, un dato clave en el diagnóstico",
      "Ayuda a confirmar o descartar hipertensión arterial con mayor precisión que una sola toma",
    ],
    postOpRecommendations: [
      "Mantener el brazo relajado durante cada toma automática",
      "Anotar actividades relevantes del día (ejercicio, estrés, sueño) para correlacionarlas con los resultados",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "24 horas de registro",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El MAPA interrumpe el sueño?",
        answer:
          "El dispositivo toma lecturas automáticas también durante la noche, lo que puede despertar brevemente a algunas personas; sin embargo, esas mediciones nocturnas son clave para evaluar correctamente el comportamiento de la presión arterial durante el descanso.",
      },
      {
        question: "¿Por qué el MAPA es más confiable que una sola toma de presión en el consultorio?",
        answer:
          "Porque una sola lectura puede estar influida por nervios o el momento específico del día, mientras que el MAPA registra decenas de mediciones durante 24 horas en las actividades normales del paciente, incluyendo el sueño, ofreciendo un panorama mucho más representativo.",
      },
    ],
    relatedConditions: ["d-hipertension", "d-insuficiencia-cardiaca"],
    lastReviewed: "2026-12-02",
    image: "/images/services/mapa-presion-arterial.jpg",
    seo: {
      title: "MAPA",
      description: "MAPA (monitoreo ambulatorio de la presión arterial) en Tuxtla Gutiérrez, Chiapas.",
      keywords: ["MAPA en Tuxtla Gutiérrez", "monitoreo de presión arterial Chiapas", "MAPA presión arterial"],
    },
  },
  {
    id: "s-eco-estres-farmacologico",
    slug: "ecocardiograma-de-estres-farmacologico",
    name: "Ecocardiograma de Estrés Farmacológico",
    description:
      "Ecocardiograma realizado bajo estimulación farmacológica controlada, para evaluar el corazón en condiciones equivalentes al esfuerzo físico en pacientes que no pueden hacer ejercicio.",
    longDescription:
      "El ecocardiograma de estrés farmacológico combina un ecocardiograma con la administración controlada de un medicamento que simula el efecto del ejercicio sobre el corazón, bajo vigilancia médica continua. Se utiliza en pacientes que no pueden realizar una prueba de esfuerzo física por limitaciones articulares, musculares u otras condiciones, permitiendo evaluar igualmente si existe una obstrucción coronaria significativa que limite el flujo de sangre al corazón durante el esfuerzo simulado.",
    type: "ambulatorio",
    duration: "45 a 60 minutos",
    recoveryTime: "Breve periodo de observación hasta que el efecto farmacológico se revierte",
    isPainful: false,
    benefits: [
      "Permite evaluar el corazón bajo esfuerzo simulado en pacientes que no pueden hacer ejercicio físico",
      "Combina la información estructural del ecocardiograma con la respuesta al estrés",
      "Se realiza bajo vigilancia médica continua",
    ],
    postOpRecommendations: [
      "Permanecer en observación hasta que el efecto del medicamento se revierta por completo",
      "No conducir inmediatamente después del estudio",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Ambulatorio",
      Duración: "45 a 60 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿Para quién está indicado el ecocardiograma de estrés farmacológico?",
        answer:
          "Está indicado en pacientes que necesitan evaluar su corazón bajo condiciones de esfuerzo, pero que no pueden caminar en banda o pedalear en cicloergómetro por limitaciones físicas, articulares o de otro tipo.",
      },
      {
        question: "¿El ecocardiograma de estrés farmacológico es seguro?",
        answer:
          "Se realiza bajo vigilancia médica continua con monitoreo constante de la presión arterial, el electrocardiograma y los síntomas del paciente, lo que permite actuar de inmediato ante cualquier respuesta inesperada.",
      },
    ],
    relatedConditions: ["d-eac"],
    lastReviewed: "2026-12-02",
    image: "/images/services/ecocardiograma-de-estres-farmacologico.jpg",
    seo: {
      title: "Ecocardiograma de Estrés Farmacológico",
      description: "Ecocardiograma de estrés farmacológico en Tuxtla Gutiérrez, Chiapas. Evaluación del corazón bajo esfuerzo simulado.",
      keywords: [
        "ecocardiograma de estrés farmacológico en Tuxtla Gutiérrez",
        "ecocardiograma de estrés Chiapas",
        "estudio de esfuerzo simulado",
      ],
    },
  },
  {
    id: "s-angioplastia",
    slug: "angioplastia-coronaria",
    name: "Angioplastia Coronaria",
    description:
      "Procedimiento para abrir una arteria coronaria obstruida mediante un balón y, frecuentemente, la colocación de un stent para mantenerla abierta.",
    longDescription:
      "La angioplastia coronaria es un procedimiento que se realiza generalmente durante un cateterismo cardiaco: un catéter con un balón en su punta se guía hasta la zona obstruida de la arteria coronaria y se infla para comprimir la placa contra la pared del vaso, restableciendo el flujo de sangre. En la mayoría de los casos se coloca además un stent, una pequeña malla metálica, para mantener la arteria abierta a largo plazo. Es el tratamiento principal en obstrucciones coronarias significativas, tanto en el contexto de un infarto agudo como en la enfermedad arterial coronaria.",
    type: "hospitalario",
    anesthesiaType: "Anestesia local en el sitio de punción",
    duration: "30 a 90 minutos según la complejidad",
    recoveryTime: "1 a 2 días de observación hospitalaria en la mayoría de los casos",
    isPainful: false,
    benefits: [
      "Restablece el flujo sanguíneo en la arteria obstruida",
      "Se realiza en el mismo procedimiento que el cateterismo diagnóstico cuando es necesario",
      "Reduce el riesgo de progresión a infarto en obstrucciones significativas",
    ],
    postOpRecommendations: [
      "Vigilancia del sitio de punción",
      "Seguimiento cardiológico estricto tras el procedimiento",
      "Control riguroso de los factores de riesgo cardiovascular",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Hospitalario",
      Duración: "30 a 90 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿La angioplastia coronaria siempre incluye un stent?",
        answer:
          "En la mayoría de los casos sí se coloca un stent para mantener la arteria abierta a largo plazo, aunque la decisión final depende de las características específicas de la obstrucción evaluadas durante el procedimiento.",
      },
      {
        question: "¿Cuánto tiempo de recuperación requiere una angioplastia coronaria?",
        answer:
          "La mayoría de los pacientes permanece en observación hospitalaria entre 1 y 2 días, con un seguimiento cardiológico estrecho posterior y control estricto de los factores de riesgo para proteger el resultado del procedimiento a largo plazo.",
      },
    ],
    relatedConditions: ["d-eac", "d-infarto-miocardio"],
    lastReviewed: "2026-12-02",
    image: "/images/services/angioplastia-coronaria.jpg",
    seo: {
      title: "Angioplastia Coronaria",
      description: "Angioplastia coronaria en Tuxtla Gutiérrez, Chiapas. Tratamiento de obstrucciones coronarias.",
      keywords: ["angioplastia coronaria en Tuxtla Gutiérrez", "angioplastia Chiapas", "stent coronario"],
    },
  },
  {
    id: "s-marcapasos",
    slug: "implante-de-marcapasos",
    name: "Implante de Marcapasos",
    description:
      "Colocación de un dispositivo que regula el ritmo cardiaco mediante impulsos eléctricos, indicado cuando el corazón late de forma demasiado lenta o irregular.",
    longDescription:
      "El marcapasos es un pequeño dispositivo que se implanta debajo de la piel, generalmente cerca de la clavícula, y se conecta al corazón mediante electrodos que envían impulsos eléctricos para regular el ritmo cardiaco cuando este es demasiado lento o presenta pausas significativas. El procedimiento de implante se realiza con anestesia local y sedación ligera, y el dispositivo se programa individualmente según las necesidades específicas de cada paciente.",
    type: "hospitalario",
    anesthesiaType: "Anestesia local y sedación ligera",
    duration: "60 a 90 minutos",
    recoveryTime: "24 a 48 horas de observación hospitalaria",
    isPainful: false,
    benefits: [
      "Regula el ritmo cardiaco en arritmias lentas significativas",
      "Reduce el riesgo de desmayos relacionados con pausas del ritmo cardiaco",
      "Se programa de forma individualizada para cada paciente",
    ],
    postOpRecommendations: [
      "Evitar movimientos bruscos del brazo del lado del implante durante las primeras semanas",
      "Vigilancia de la herida quirúrgica",
      "Seguimiento periódico para revisar la programación del dispositivo",
    ],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Hospitalario",
      Duración: "60 a 90 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El implante de marcapasos es una cirugía mayor?",
        answer:
          "Es un procedimiento relativamente breve que se realiza con anestesia local y sedación ligera, no con anestesia general, y la mayoría de los pacientes permanece en observación hospitalaria solo 24 a 48 horas.",
      },
      {
        question: "¿Un marcapasos requiere revisiones periódicas?",
        answer:
          "Sí. El dispositivo se revisa de forma periódica para confirmar que su programación sigue siendo adecuada y que la batería mantiene suficiente carga, un seguimiento que forma parte normal de tener un marcapasos.",
      },
    ],
    relatedConditions: ["d-arritmias", "d-fibrilacion-auricular"],
    lastReviewed: "2026-12-02",
    image: "/images/services/implante-de-marcapasos.jpg",
    seo: {
      title: "Implante de Marcapasos",
      description: "Implante de marcapasos en Tuxtla Gutiérrez, Chiapas. Regulación del ritmo cardiaco.",
      keywords: ["implante de marcapasos en Tuxtla Gutiérrez", "marcapasos Chiapas", "marcapasos cardiaco"],
    },
  },
  {
    id: "s-ecg",
    slug: "electrocardiograma",
    name: "Electrocardiograma (ECG)",
    description:
      "Registro de la actividad eléctrica del corazón mediante electrodos colocados en la piel, un estudio rápido y sin molestias.",
    longDescription:
      "El electrocardiograma registra, mediante electrodos colocados en el pecho, brazos y piernas, la actividad eléctrica del corazón en forma de un trazo gráfico. Es uno de los estudios más básicos y utilizados en cardiología: permite detectar arritmias, signos de infarto previo o en curso, y alteraciones relacionadas con hipertensión arterial de larga evolución, todo en pocos minutos y sin ninguna molestia para el paciente.",
    type: "consultorio",
    duration: "5 a 10 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Estudio rápido y sin molestias",
      "Detecta arritmias y signos de infarto",
      "No requiere preparación especial",
    ],
    postOpRecommendations: [],
    priceRange: "Consultar directamente con el consultorio",
    technicalSpecs: {
      Tipo: "Consultorio",
      Duración: "5 a 10 minutos",
      Doloroso: "No",
    },
    faqs: [
      {
        question: "¿El electrocardiograma duele?",
        answer:
          "No. El electrocardiograma es completamente indoloro: solo requiere colocar electrodos adhesivos sobre la piel durante unos segundos mientras se registra el trazo eléctrico del corazón.",
      },
      {
        question: "¿Un electrocardiograma normal descarta cualquier problema del corazón?",
        answer:
          "No por completo. Un electrocardiograma normal es una buena señal en el momento del estudio, pero algunas arritmias intermitentes o ciertas condiciones solo se detectan con estudios complementarios como el Holter o el ecocardiograma, por lo que el cardiólogo decide si se necesita evaluación adicional.",
      },
    ],
    relatedConditions: ["d-arritmias", "d-infarto-miocardio", "d-angina-pecho", "d-hipertension", "d-fibrilacion-auricular"],
    lastReviewed: "2026-12-02",
    image: "/images/services/electrocardiograma.jpg",
    seo: {
      title: "Electrocardiograma",
      description: "Electrocardiograma (ECG) en Tuxtla Gutiérrez, Chiapas. Registro de la actividad eléctrica del corazón.",
      keywords: ["electrocardiograma en Tuxtla Gutiérrez", "ECG Chiapas", "electrocardiograma cardiológico"],
    },
  },
];
