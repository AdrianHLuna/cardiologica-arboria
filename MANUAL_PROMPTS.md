# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3.1)
## Cardiológica Arboria — Cardiología Clínica, Ecocardiografía, Hemodinamia e Intervencionismo Coronario
**Ciudad:** Tuxtla Gutiérrez, Chiapas

**Nota de discreción clínica (ver AGENTS.md §5):** el catálogo incluye infarto, arritmias, procedimientos invasivos (cateterismo, angioplastia, marcapasos) y estudios de imagen cardiaca. El objetivo no es la máxima discreción posible sino representar el padecimiento real con claridad — una imagen tan genérica que no comunica nada sobre la condición es tan incorrecta como una explícita. Reglas aplicadas en todo el archivo:
- **Cada prompt nombra el diagnóstico/síntoma/servicio real exacto** en una línea de "Contexto clínico".
- **Ninguna ilustración anatómica queda aislada sin contexto corporal**: toda vista del corazón/vasos en corte incluye una silueta torácica de referencia para ubicar la estructura, nunca un órgano flotante sin contexto.
- **Las fotografías de síntomas muestran a la persona sintiendo el malestar real** (gesto de incomodidad, mano en el pecho, expresión tensa) — nunca neutral ni feliz.
- **Máximo cuidado en NO mostrar**: sangre, cirugía a corazón abierto, desfibrilación/paro cardiaco de forma gráfica, catéteres/guías dentro de un vaso sanguíneo real y visible — se representan de forma esquemática/editorial, nunca como fotografía clínica explícita de un procedimiento invasivo en curso.
- Cero radiografías/angiografías reales identificables, cero rostros de pacientes reales — representación esquemática tipo libro de texto o fotografía editorial discreta.

Cada prompt indica entre paréntesis la ruta de archivo a la que corresponde en el sitio (`public/images/...jpg`).

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER PARA GEMINI / CHATGPT / MIDJOURNEY

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud en cardiología clínica, ecocardiografía, hemodinamia e intervencionismo coronario.
Tono: Preciso, técnico y de autoridad clínica — editorial y confiable, nunca gráfico ni alarmista, pero SIEMPRE representando el padecimiento real, nunca una escena tan genérica que no comunique la condición.
Estilo: Renders 3D anatómicos esquemáticos del corazón/vasos (nunca cirugía abierta ni sangre) para enfermedades y síntomas — SIEMPRE con una silueta torácica de referencia para ubicar la estructura, nunca un órgano aislado sin contexto; fotografía clínica de equipo/instrumental cardiológico real (electrodos, transductor de ecocardiograma, monitor, catéter fuera del cuerpo) o del momento del estudio/procedimiento para servicios — nunca el instante invasivo explícito dentro de un vaso; fotografía editorial de una persona real mostrando el malestar del síntoma (gesto de incomodidad genuino, mano en el pecho, nunca neutral o feliz) para síntomas.
Identidad visual OBLIGATORIA (paleta real de marca del sitio): ink petróleo oscuro (#16242a), coral-pulso vivo (#ff6b54) como único acento saturado, papel cálido (#faf5ef) de fondo — nunca mezclar con acentos ajenos a la marca.
Restricciones: Cero sangre, cero cirugía a corazón abierto, cero desfibrilación/paro cardiaco gráfico, cero catéter/guía visible dentro de un vaso real, cero radiografías/angiografías de pacientes reales o identificables, cero nombres de medicamentos, cero logotipos de marcas comerciales de equipo médico, cero rostros de pacientes reales o reconocibles, cero texto superpuesto en la imagen. Prohibidos hologramas, neones, HUDs futuristas.
Formato: JPG horizontal de aspecto 16:10 (--ar 16:10 --v 6.0).

Instrucciones generales de color y estilo:
- Lighting: Iluminación de estudio clínica, limpia y cálida-fría balanceada — nunca oscura ni dramática.
- Color Palette: Ink petróleo (#16242a), coral-pulso (#ff6b54), papel cálido (#faf5ef).
- Composition: Centrada, calmada, encuadre editorial con espacio negativo generoso — nunca gráfica ni invasiva.
- Suffixes: realistic medical CGI or high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
- Negative Prompt: hologram, neon, sci-fi, text, watermark, signature, blood, gore, open heart surgery, visible catheter inside vessel, real identifiable patient, real angiography/x-ray.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: PROMPTS PARA ENFERMEDADES

### 1. Infarto Agudo del Miocardio (`public/images/diseases/infarto-agudo-del-miocardio.jpg`)
```text
Contexto clínico: Infarto Agudo del Miocardio (obstrucción súbita del flujo sanguíneo a una zona del corazón).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón, con un acercamiento a una arteria coronaria obstruida y la zona de tejido muscular afectada resaltada — la silueta del tórax permanece visible alrededor para dar contexto de ubicación.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) silueta y corazón, coral-pulso (#ff6b54) resaltando la obstrucción y la zona afectada, papel cálido (#faf5ef) de fondo.
Composition: Silueta torácica completa a la izquierda, acercamiento a la arteria coronaria a la derecha conectado visualmente, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, open heart surgery, graphic detail.
```

### 2. Insuficiencia Cardiaca (`public/images/diseases/insuficiencia-cardiaca.jpg`)
```text
Contexto clínico: Insuficiencia Cardiaca (el corazón no bombea con la fuerza suficiente).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón de tamaño aumentado con paredes debilitadas, en contraste sutil con un corazón de tamaño/fuerza normal al lado — silueta torácica visible para contexto de ubicación.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a), coral-pulso (#ff6b54) en el contorno debilitado, papel cálido de fondo.
Composition: Comparación lado a lado dentro de la silueta torácica, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 3. Arritmias Cardiacas (`public/images/diseases/arritmias-cardiacas.jpg`)
```text
Contexto clínico: Arritmias Cardiacas (alteración del ritmo eléctrico del corazón).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con el sistema de conducción eléctrica señalado, y una línea de trazo de ritmo irregular (barras tipo electrocardiograma, no una onda continua) superpuesta de forma esquemática junto al corazón — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) silueta y corazón, coral-pulso (#ff6b54) en el trazo eléctrico irregular, papel cálido de fondo.
Composition: Silueta torácica centrada, trazo de ritmo irregular junto al corazón, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 4. Malformaciones Arteriovenosas (`public/images/diseases/malformaciones-arteriovenosas.jpg`)
```text
Contexto clínico: Malformaciones Arteriovenosas (conexión anormal entre arterias y venas).
Render 3D anatómico de una silueta corporal parcial translúcida mostrando una red de vasos sanguíneos, con un acercamiento a un ovillo de vasos entrelazados de forma anormal donde una arteria conecta directo con una vena — silueta corporal visible para contexto de ubicación.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) vasos venosos, coral-pulso (#ff6b54) vasos arteriales y la zona de conexión anormal, papel cálido de fondo.
Composition: Silueta corporal parcial, ovillo de vasos centrado en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 5. Angina de Pecho (`public/images/diseases/angina-de-pecho.jpg`)
```text
Contexto clínico: Angina de Pecho (dolor por riego sanguíneo insuficiente al corazón durante esfuerzo).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con una arteria coronaria parcialmente estrechada (no obstruida por completo, a diferencia del infarto) y un resplandor sutil de tensión sobre el músculo irrigado por esa arteria — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a), coral-pulso (#ff6b54) en el estrechamiento y el resplandor de tensión, papel cálido de fondo.
Composition: Silueta torácica centrada, arteria estrechada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 6. Aneurisma de Aorta (`public/images/diseases/aneurisma-de-aorta.jpg`)
```text
Contexto clínico: Aneurisma de Aorta (dilatación anormal de la pared de la aorta).
Render 3D anatómico de una silueta torácica/abdominal translúcida mostrando la aorta con un segmento dilatado en forma de globo junto al trayecto normal del vaso — silueta corporal visible para contexto de ubicación.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) trayecto normal de la aorta, coral-pulso (#ff6b54) resaltando el segmento dilatado, papel cálido de fondo.
Composition: Silueta corporal completa, segmento dilatado centrado en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 7. Hipertensión Arterial (`public/images/diseases/hipertension-arterial.jpg`)
```text
Contexto clínico: Hipertensión Arterial (presión sostenida elevada en las arterias).
Render 3D anatómico de una silueta corporal translúcida mostrando el sistema arterial principal, con un segmento de arteria mostrando la pared tensa/engrosada por presión elevada en contraste con un segmento de pared relajada — silueta corporal visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) arterias en reposo, coral-pulso (#ff6b54) en la pared tensa/engrosada, papel cálido de fondo.
Composition: Silueta corporal completa, comparación de segmentos arteriales en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 8. Enfermedad Arterial Coronaria (`public/images/diseases/enfermedad-arterial-coronaria.jpg`)
```text
Contexto clínico: Enfermedad Arterial Coronaria (acumulación de placa en las arterias que irrigan el corazón).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con su red de arterias coronarias, con un acercamiento a una arteria mostrando placa de ateroma acumulada en su pared interna reduciendo el flujo — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) arteria y corazón, coral-pulso (#ff6b54) resaltando la placa acumulada, papel cálido de fondo.
Composition: Silueta torácica completa, corte transversal de la arteria en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 9. Valvulopatías Cardiacas (`public/images/diseases/valvulopatias-cardiacas.jpg`)
```text
Contexto clínico: Valvulopatías Cardiacas (mal funcionamiento de una válvula del corazón).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con un acercamiento a una válvula cardiaca que no cierra ni abre por completo (engrosada/rígida), junto a una válvula de referencia funcionando con normalidad — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) válvula normal, coral-pulso (#ff6b54) resaltando la válvula afectada, papel cálido de fondo.
Composition: Silueta torácica completa, comparación de válvulas en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 10. Fibrilación Auricular (`public/images/diseases/fibrilacion-auricular.jpg`)
```text
Contexto clínico: Fibrilación Auricular (contracción rápida y desorganizada de las aurículas del corazón).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con las aurículas resaltadas en un patrón de actividad eléctrica caótica (ondas pequeñas e irregulares), en contraste con los ventrículos de contracción normal — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) ventrículos, coral-pulso (#ff6b54) en las aurículas con actividad caótica, papel cálido de fondo.
Composition: Silueta torácica completa, corazón centrado en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 11. Cardiomiopatías (`public/images/diseases/cardiomiopatias.jpg`)
```text
Contexto clínico: Cardiomiopatías (enfermedad del músculo cardiaco que altera su forma o función).
Render 3D anatómico de una silueta torácica translúcida mostrando el corazón con el músculo de una pared visiblemente engrosada o dilatada de forma anormal, en contraste con el grosor normal de la pared opuesta — silueta torácica visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) pared normal, coral-pulso (#ff6b54) resaltando la pared alterada, papel cálido de fondo.
Composition: Silueta torácica completa, corte transversal del corazón en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 12. Dislipidemia (Colesterol Alto) (`public/images/diseases/dislipidemia-colesterol-alto.jpg`)
```text
Contexto clínico: Dislipidemia (Colesterol Alto) — concentración elevada de lípidos en la sangre.
Render 3D anatómico de una silueta corporal translúcida mostrando una arteria con partículas de colesterol/lípidos acumulándose gradualmente en su pared interna, mostrada en 2 etapas progresivas dentro del mismo vaso — silueta corporal visible para contexto.
Lighting: Iluminación de estudio limpia.
Color Palette: Ink petróleo (#16242a) arteria, coral-pulso (#ff6b54) resaltando la acumulación de lípidos, papel cálido de fondo.
Composition: Silueta corporal completa, corte transversal de la arteria en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

---

## 🛠️ SECCIÓN 2: PROMPTS PARA SERVICIOS

### 1. Cateterismo Cardiaco (`public/images/services/cateterismo-cardiaco.jpg`)
```text
Contexto clínico: Cateterismo Cardiaco (estudio invasivo para evaluar las arterias coronarias).
Fotografía clínica editorial de una sala de hemodinamia moderna con el monitor de fluoroscopía encendido mostrando una silueta esquemática de arterias coronarias (no una angiografía real), equipo de catéteres estériles ordenado en una charola junto a la mesa — sin paciente visible, sin catéter dentro de un vaso.
Lighting: Iluminación de sala de hemodinamia limpia y brillante.
Color Palette: Ink petróleo (#16242a) en equipo/fondo, coral-pulso (#ff6b54) en el monitor, papel cálido de apoyo.
Composition: Sala y equipo centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, visible catheter inside vessel, real identifiable patient, real angiography.
```

### 2. Ecocardiograma (`public/images/services/ecocardiograma.jpg`)
```text
Contexto clínico: Ecocardiograma (estudio de ultrasonido del corazón).
Fotografía clínica editorial de un transductor de ecocardiograma sobre una camilla junto al monitor del equipo mostrando una imagen esquemática estilizada de un corazón en escala de grises (no una imagen diagnóstica real), consultorio de cardiología luminoso.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) acento en el monitor, papel cálido de fondo.
Composition: Transductor y monitor centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real diagnostic imagery, real identifiable patient.
```

### 3. Ecocardiograma Transesofágico (`public/images/services/ecocardiograma-transesofagico.jpg`)
```text
Contexto clínico: Ecocardiograma Transesofágico (ecocardiograma realizado desde el esófago para una vista más cercana del corazón).
Fotografía clínica editorial de la sonda transesofágica estéril en su empaque junto al equipo de ecocardiograma y monitor con una silueta esquemática del corazón en escala de grises, sala de procedimientos luminosa — sin paciente visible, sin mostrar la sonda insertada.
Lighting: Iluminación de sala de procedimientos limpia.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) acento en el monitor, papel cálido de fondo.
Composition: Sonda y equipo centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient, graphic detail.
```

### 4. Ecografía Vascular (Doppler) (`public/images/services/ecografia-vascular-doppler.jpg`)
```text
Contexto clínico: Ecografía Vascular Doppler (estudio de ultrasonido del flujo en arterias y venas).
Fotografía clínica editorial de un transductor de Doppler vascular sobre una camilla junto al monitor mostrando un mapa de flujo esquemático en tonos coral/petróleo (no una imagen diagnóstica real), consultorio luminoso.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) en el mapa de flujo, papel cálido de fondo.
Composition: Transductor y monitor centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real diagnostic imagery, real identifiable patient.
```

### 5. Resonancia Magnética Cardiaca (IRM) (`public/images/services/resonancia-magnetica-cardiaca.jpg`)
```text
Contexto clínico: Resonancia Magnética Cardiaca (estudio de imagen avanzada del corazón).
Fotografía clínica editorial de la entrada de un equipo de resonancia magnética moderno en una sala luminosa, camilla preparada, sin paciente dentro del equipo.
Lighting: Iluminación de sala de imagenología limpia y brillante.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) acento en señalización, papel cálido de fondo.
Composition: Equipo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 6. Prueba de Esfuerzo (Ergometría en Banda/Cicloergómetro) (`public/images/services/prueba-de-esfuerzo.jpg`)
```text
Contexto clínico: Prueba de Esfuerzo (ergometría en banda o cicloergómetro con monitoreo electrocardiográfico).
Fotografía clínica editorial de una banda para caminar de uso clínico con electrodos de monitoreo colgando listos para colocarse, monitor de electrocardiograma encendido al fondo mostrando un trazo esquemático de ritmo en reposo — sin paciente conectado, sala de pruebas luminosa.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) en el trazo del monitor, papel cálido de fondo.
Composition: Banda y monitor centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 7. Prueba de Mesa Inclinada (Tilt Test) (`public/images/services/prueba-de-mesa-inclinada.jpg`)
```text
Contexto clínico: Prueba de Mesa Inclinada (evalúa episodios de desmayo relacionados con la presión arterial y el ritmo cardiaco).
Fotografía clínica editorial de una mesa de inclinación motorizada de uso clínico en posición semi-vertical, monitor de presión arterial y electrocardiograma junto a ella, sala de procedimientos luminosa — sin paciente visible.
Lighting: Iluminación de sala de procedimientos limpia.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) acento en monitores, papel cálido de fondo.
Composition: Mesa y equipo centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 8. Holter (Monitoreo Ambulatorio del Ritmo Cardiaco) (`public/images/services/holter.jpg`)
```text
Contexto clínico: Holter (dispositivo portátil que registra el ritmo cardiaco durante 24 a 48 horas).
Fotografía clínica editorial de un dispositivo Holter moderno y compacto con sus electrodos y cables ordenados sobre una superficie clínica limpia, pantalla pequeña mostrando un trazo esquemático de ritmo — sin paciente visible.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) dispositivo, coral-pulso (#ff6b54) acento en la pantalla, papel cálido de fondo.
Composition: Dispositivo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 9. MAPA (Monitoreo Ambulatorio de la Presión Arterial) (`public/images/services/mapa-presion-arterial.jpg`)
```text
Contexto clínico: MAPA (dispositivo portátil que mide la presión arterial de forma automática durante 24 horas).
Fotografía clínica editorial de un dispositivo de MAPA (monitor ambulatorio de presión) con su brazalete y bolsa de transporte sobre una superficie clínica limpia, pantalla pequeña mostrando una lectura esquemática — sin paciente visible.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) dispositivo, coral-pulso (#ff6b54) acento en la pantalla, papel cálido de fondo.
Composition: Dispositivo y brazalete centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 10. Ecocardiograma de Estrés Farmacológico (`public/images/services/ecocardiograma-de-estres-farmacologico.jpg`)
```text
Contexto clínico: Ecocardiograma de Estrés Farmacológico (ecocardiograma realizado bajo estimulación farmacológica controlada para evaluar el corazón bajo esfuerzo simulado).
Fotografía clínica editorial de un equipo de ecocardiograma junto a una bomba de infusión controlada y monitor de signos vitales en una sala de procedimientos luminosa, monitor mostrando una silueta esquemática del corazón — sin paciente visible, sin nombres de fármacos visibles.
Lighting: Iluminación de sala de procedimientos limpia.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) acento en monitores, papel cálido de fondo.
Composition: Equipo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient, medication brand names.
```

### 11. Angioplastia Coronaria (`public/images/services/angioplastia-coronaria.jpg`)
```text
Contexto clínico: Angioplastia Coronaria (procedimiento para abrir una arteria coronaria obstruida mediante un balón y, frecuentemente, un stent).
Render 3D anatómico esquemático de un segmento de arteria coronaria en silueta torácica de contexto, mostrando un balón expandiéndose dentro del vaso y un stent quedando colocado para mantenerlo abierto — representación educativa esquemática, nunca fotografía real de un catéter dentro de un vaso humano.
Lighting: Iluminación de estudio clínica.
Color Palette: Ink petróleo (#16242a) arteria y silueta, coral-pulso (#ff6b54) en el balón/stent, papel cálido de fondo.
Composition: Silueta torácica de contexto, segmento de arteria centrado en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient, real catheter photography.
```

### 12. Implante de Marcapasos (`public/images/services/implante-de-marcapasos.jpg`)
```text
Contexto clínico: Implante de Marcapasos (dispositivo que regula el ritmo cardiaco mediante impulsos eléctricos).
Fotografía clínica editorial de un marcapasos moderno y sus electrodos exhibidos sobre una superficie clínica limpia, estilo catálogo médico premium, sala de procedimientos luminosa de fondo.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) fondo, coral-pulso (#ff6b54) acento en el dispositivo, papel cálido de apoyo.
Composition: Dispositivo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 13. Electrocardiograma (ECG) (`public/images/services/electrocardiograma.jpg`)
```text
Contexto clínico: Electrocardiograma (registro de la actividad eléctrica del corazón mediante electrodos en la piel).
Fotografía clínica editorial de un equipo de electrocardiograma de 12 derivaciones con sus cables y electrodos ordenados sobre una camilla, pantalla mostrando un trazo de ritmo esquemático regular — sin paciente visible.
Lighting: Iluminación de estudio clínica brillante.
Color Palette: Ink petróleo (#16242a) equipo, coral-pulso (#ff6b54) en el trazo de la pantalla, papel cálido de fondo.
Composition: Equipo y cables centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

---

## 🩻 SECCIÓN 3: PROMPTS PARA SÍNTOMAS

### 1. Falta de Aire (Disnea) (`public/images/symptoms/falta-de-aire-disnea.jpg`)
```text
Contexto clínico: Falta de Aire (Disnea).
Fotografía editorial cálida de un paciente adulto sentado, inclinado ligeramente hacia adelante con una mano en el pecho, expresión de esfuerzo visible al respirar (ceja fruncida, boca ligeramente abierta) — malestar real, nunca neutro ni feliz.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo/vestuario, tonos de piel naturales, papel cálido (#faf5ef).
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 2. Fatiga y Debilidad (`public/images/symptoms/fatiga-y-debilidad.jpg`)
```text
Contexto clínico: Fatiga y Debilidad.
Fotografía editorial cálida de un paciente adulto sentado en el borde de una silla, hombros caídos y cabeza apoyada pesadamente en la mano, expresión de agotamiento genuino — malestar real, no neutro.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo, tonos de piel naturales, papel cálido de fondo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 3. Hinchazón (Edema) (`public/images/symptoms/hinchazon-edema.jpg`)
```text
Contexto clínico: Hinchazón (Edema), típicamente en piernas y tobillos por retención de líquido.
Fotografía editorial discreta de una persona presionando con un dedo la piel de su tobillo hinchado, dejando una marca visible, gesto de atención/preocupación en la postura — sin rostro visible, encuadre amplio y no gráfico.
Lighting: Luz natural suave.
Color Palette: Tonos de piel naturales, ink petróleo (#16242a) en fondo, papel cálido de apoyo.
Composition: Encuadre amplio y discreto, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient, graphic detail.
```

### 4. Latidos del Corazón Rápidos (Palpitaciones) (`public/images/symptoms/latidos-rapidos-palpitaciones.jpg`)
```text
Contexto clínico: Latidos del Corazón Rápidos (Palpitaciones).
Fotografía editorial cálida de un paciente adulto con una mano presionada firmemente sobre el pecho, expresión de alerta/incomodidad (ojos ligeramente abiertos, respiración contenida) — malestar real y perceptible, nunca neutro.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo/vestuario, tonos de piel naturales, papel cálido de fondo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 5. Cansancio al Ejercitarse (Intolerancia al Esfuerzo) (`public/images/symptoms/cansancio-al-ejercitarse.jpg`)
```text
Contexto clínico: Cansancio al Ejercitarse (Intolerancia al Esfuerzo).
Fotografía editorial cálida de un paciente adulto deteniéndose a mitad de una caminata, manos en las rodillas, respirando con esfuerzo visible, expresión de fatiga genuina — malestar real, no una pausa casual.
Lighting: Luz natural cálida de exterior.
Color Palette: Ink petróleo (#16242a) en vestuario, tonos naturales de exterior, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 6. Tos o Sibilancias (`public/images/symptoms/tos-o-sibilancias.jpg`)
```text
Contexto clínico: Tos o Sibilancias (relacionadas con congestión pulmonar de origen cardiaco).
Fotografía editorial cálida de un paciente adulto con el puño cerrado cerca de la boca en mitad de un episodio de tos, hombros tensos, expresión de malestar real — nunca neutro ni posado.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo, tonos de piel naturales, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro parcialmente visible, no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 7. Hinchazón Abdominal (Ascitis) (`public/images/symptoms/hinchazon-abdominal-ascitis.jpg`)
```text
Contexto clínico: Hinchazón Abdominal (Ascitis) por acumulación de líquido relacionada con insuficiencia cardiaca.
Fotografía editorial discreta de un paciente adulto con una mano apoyada sobre su abdomen visiblemente distendido por encima de la ropa, expresión de incomodidad, encuadre amplio y no gráfico, sin piel expuesta.
Lighting: Luz natural suave.
Color Palette: Ink petróleo (#16242a) en vestuario, tonos de piel naturales, papel cálido de apoyo.
Composition: Encuadre amplio, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient, nudity, exposed body.
```

### 8. Aumento de Peso Inesperado (`public/images/symptoms/aumento-de-peso-inesperado.jpg`)
```text
Contexto clínico: Aumento de Peso Inesperado (relacionado con retención de líquidos de origen cardiaco).
Fotografía editorial cálida de un paciente adulto de pie sobre una báscula en casa, mirando hacia abajo con expresión de sorpresa/preocupación genuina, baño o habitación luminosa de fondo.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo, tonos de piel naturales, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 9. Falta de Apetito (`public/images/symptoms/falta-de-apetito.jpg`)
```text
Contexto clínico: Falta de Apetito.
Fotografía editorial cálida de un paciente adulto sentado a la mesa frente a un plato de comida apenas tocado, expresión de desgano/malestar genuino, sin sonreír — mesa de cocina luminosa.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo, tonos cálidos naturales, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 10. Dificultad para Concentrarse (`public/images/symptoms/dificultad-para-concentrarse.jpg`)
```text
Contexto clínico: Dificultad para Concentrarse (asociada a bajo flujo sanguíneo cerebral de origen cardiaco).
Fotografía editorial cálida de un paciente adulto frente a un escritorio con la mano en la frente y la mirada perdida, expresión de confusión/cansancio mental genuino, papeles desordenados frente a él.
Lighting: Luz natural cálida de interior.
Color Palette: Ink petróleo (#16242a) en fondo, tonos de piel naturales, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 11. Dolor en el Pecho (`public/images/symptoms/dolor-en-el-pecho.jpg`)
```text
Contexto clínico: Dolor en el Pecho.
Fotografía editorial cálida de un paciente adulto con ambas manos presionadas sobre el centro del pecho, cuerpo ligeramente encorvado hacia adelante, expresión de dolor real y evidente (ojos cerrados con fuerza, mandíbula tensa) — nunca neutro ni leve.
Lighting: Luz natural cálida.
Color Palette: Ink petróleo (#16242a) en fondo/vestuario, tonos de piel naturales, papel cálido de apoyo.
Composition: Centrada, espacio negativo generoso, rostro parcialmente visible, no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```
