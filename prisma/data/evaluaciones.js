export const evaluacionesPorModulo = {
  "introduccion-io": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "¿Cuáles son los tres elementos clave de la Investigación Operativa según el material?",
        opciones: [
          "Probabilidad y estadísticas, Optimización y Simulación",
          "Contabilidad, Marketing y Logística",
          "Programación web, Bases de datos y Redes",
          "Diagramas de Gantt, Finanzas y Recursos Humanos",
        ],
        respuestaCorrecta: "Probabilidad y estadísticas, Optimización y Simulación",
        explicacion:
          "El PDF (pág. 210–211) destaca tres elementos clave: Probabilidad y estadísticas (medir riesgo), Optimización (reducir elecciones a lo mejor) y Simulación (probar enfoques).",
        formulaRelacionada: null,
      },
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "¿Cuál es el orden correcto de las 5 etapas de la Investigación Operativa?",
        opciones: [
          "Formular el problema → Formulación del modelo matemático → Solución del modelo → Validación del modelo → Implementar la solución",
          "Implementar → Validar → Formular el problema → Simular → Optimizar",
          "Recolección de datos → Gantt → Pago a proveedores → Solución → Validación",
          "Formulación del modelo → Formular el problema → Implementar → Validar → Solución",
        ],
        respuestaCorrecta:
          "Formular el problema → Formulación del modelo matemático → Solución del modelo → Validación del modelo → Implementar la solución",
        explicacion:
          "Las 5 etapas del proceso (pág. 211–212) comienzan formulando el problema y terminan validando e implementando la solución.",
        formulaRelacionada: null,
      },
      {
        tipo: "verdadero_falso",
        dificultad: "basico",
        enunciado:
          "Una limitación de la Investigación Operativa es que los modelos normalmente encuentran solución para un solo objetivo y requieren simplificar la realidad.",
        opciones: ["Verdadero", "Falso"],
        respuestaCorrecta: "Verdadero",
        explicacion:
          "En la pág. 212 se señala explícitamente que los modelos solo encuentran solución para un objetivo, requieren simplificar el problema y a veces implementar el modelo es más costoso que sus beneficios.",
        formulaRelacionada: null,
      },
    ],
    flashcards: [
      {
        frente: "¿Qué es la Investigación Operativa (IO)?",
        reverso:
          "Es un método analítico avanzado que aplica el método científico y modelos cuantitativos para resolver problemas organizacionales y tomar mejores decisiones.",
        formula: "Optimizar Z = f(x₁, ..., xₙ)",
        ejemplo: "Uso de optimización y simulación por equipos multidisciplinarios para decidir rutas, inventarios o producción.",
      },
      {
        frente: "Decisiones estratégicas vs. operacionales en IO",
        reverso:
          "Estratégicas: evalúan reemplazar sistemas o cambiar políticas administrativas. Operacionales: organizan plantilla laboral, desarrollo de productos y menor uso de recursos.",
        formula: null,
        ejemplo: "Cambiar la política de distribución nacional (estratégica) vs. asignar turnos semanales (operacional).",
      },
    ],
  },

  "programacion-lineal-grafico": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "Según el Teorema Fundamental de la Programación Lineal (2 variables), si existe una solución óptima única y acotada, ¿dónde se encuentra?",
        opciones: [
          "En un punto extremo (vértice) de la región factible",
          "Exactamente en el centro geométrico de la región factible",
          "En el punto (0, 0) siempre",
          "Fuera de la región factible",
        ],
        respuestaCorrecta: "En un punto extremo (vértice) de la región factible",
        explicacion:
          "El Teorema Fundamental (pág. 198) establece que la solución óptima nunca está en el interior de la región factible acotada, sino en uno de sus vértices.",
        formulaRelacionada: "Max / Min Z = c₁x₁ + c₂x₂",
      },
      {
        tipo: "calculo",
        dificultad: "intermedio",
        enunciado:
          "En el problema de pantalones (x, $50) y chaquetas (y, $40), los vértices de la región factible son (0, 500), (500, 0) y (375, 250). ¿Cuál es el beneficio máximo?",
        opciones: ["$28,750", "$25,000", "$20,000", "$30,000"],
        respuestaCorrecta: "$28,750",
        explicacion:
          "Evaluando F(375, 250) = 50(375) + 40(250) = 18,750 + 10,000 = $28,750, que supera a $25,000 y $20,000.",
        formulaRelacionada: "F(x,y) = 50x + 40y",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado:
          "En el problema de helado y horchata (pág. 205), el vértice óptimo continuo era (15, 2.5), pero se exigían litros enteros. ¿Por qué se eligió (15, 2) en vez de (15, 3)?",
        opciones: [
          "Porque (15, 3) queda fuera de la región factible (supera las 20 horas disponibles)",
          "Porque (15, 2) da mayor beneficio aunque viole las horas",
          "Porque el helado siempre vale más que la horchata",
          "Porque 15 + 3 es menor que 10",
        ],
        respuestaCorrecta: "Porque (15, 3) queda fuera de la región factible (supera las 20 horas disponibles)",
        explicacion:
          "La restricción de tiempo es x + 2y ≤ 20. Para (15, 3): 15 + 2(3) = 21 > 20 (infactible). Para (15, 2): 15 + 4 = 19 ≤ 20 (factible, Z = 399€).",
        formulaRelacionada: "x + 2y ≤ 20",
      },
    ],
    flashcards: [
      {
        frente: "¿Qué son las restricciones de no negatividad en PL?",
        reverso:
          "Condiciones que estipulan que todas las variables de decisión deben tomar valores positivos o nulos (xᵢ ≥ 0), ya que no tiene sentido producir cantidades negativas.",
        formula: "x₁, x₂, ..., xₙ ≥ 0",
        ejemplo: "No se pueden fabricar -30 tartas ni -50 camisetas.",
      },
      {
        frente: "¿Cuándo existe solución múltiple en Programación Lineal?",
        reverso:
          "Cuando la función objetivo toma exactamente el mismo valor óptimo en dos vértices adyacentes; entonces todos los puntos del segmento que los une también son óptimos.",
        formula: "Z(V₁) = Z(V₂) = Z*",
        ejemplo: "Recta de nivel paralela a una restricción activa.",
      },
    ],
  },

  "metodo-simplex": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "En la tabla Simplex, ¿cuál es el criterio para elegir la variable de ENTRADA en un problema de MAXIMIZACIÓN?",
        opciones: [
          "La variable no básica con el coeficiente más negativo en el vector de costes reducidos (fila Z)",
          "La variable básica con el valor más grande en la columna R",
          "La variable no básica con el coeficiente más positivo en la fila Z",
          "Siempre la primera columna X₁",
        ],
        respuestaCorrecta: "La variable no básica con el coeficiente más negativo en el vector de costes reducidos (fila Z)",
        explicacion:
          "En maximización (pág. 117), entra la variable con el coeficiente más negativo en Z; cuando todos los valores en Z son ≥ 0 se alcanza el óptimo.",
        formulaRelacionada: "Zⱼ − Cⱼ < 0 (Max) | Zⱼ − Cⱼ > 0 (Min)",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "¿Qué indica si al buscar la variable de salida en Simplex ningún coeficiente en la columna pivote es estrictamente mayor que 0?",
        opciones: [
          "Que el problema tiene solución ilimitada (no acotada)",
          "Que el problema ya llegó a su solución óptima única",
          "Que debemos multiplicar la fila Z por -1",
          "Que el problema es infactible por variables artificiales",
        ],
        respuestaCorrecta: "Que el problema tiene solución ilimitada (no acotada)",
        explicacion:
          "Como se explica en las págs. 118 y 132–134, si no hay ningún coeficiente positivo (> 0) en la columna entrante para dividir R, no se cumple la condición de factibilidad y la solución es no acotada.",
        formulaRelacionada: "min { Rᵢ / aᵢₖ : aᵢₖ > 0 }",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "En el Método de la M Grande, si una restricción tiene signo ≥ (mayor o igual), ¿qué variables se agregan para pasar a igualdad?",
        opciones: [
          "Se resta una variable de exceso (−Sᵢ) y se suma una variable artificial (+Rᵢ)",
          "Solo se suma una variable de holgura (+Sᵢ)",
          "Solo se resta una variable de holgura (−Sᵢ)",
          "Se suma una variable de holgura y se resta una artificial",
        ],
        respuestaCorrecta: "Se resta una variable de exceso (−Sᵢ) y se suma una variable artificial (+Rᵢ)",
        explicacion:
          "Para ≥ (págs. 99 y 114), se resta una variable de exceso y se suma una variable artificial para disponer de vector identidad inicial.",
        formulaRelacionada: "a₁x₁ + a₂x₂ − Sᵢ + Rᵢ = bᵢ",
      },
      {
        tipo: "multiple",
        dificultad: "avanzado",
        enunciado: "En el Método de las Dos Fases, ¿qué significa si al terminar la Fase I el valor de la función objetivo auxiliar Z' es distinto de cero (Z' > 0)?",
        opciones: [
          "El problema original es infactible (no tiene solución) y no se pasa a la Fase II",
          "Debemos multiplicar toda la tabla por M y continuar",
          "Significa que existen soluciones múltiples",
          "Se pasa a Fase II conservando las columnas artificiales",
        ],
        respuestaCorrecta: "El problema original es infactible (no tiene solución) y no se pasa a la Fase II",
        explicacion:
          "La Fase I minimiza la suma de variables artificiales (pág. 142, 146). Si Z' ≠ 0 al llegar al óptimo de Fase I, no es posible anular las artificiales y el dominio factible es vacío.",
        formulaRelacionada: "Fase I: Min Z' = ∑ Rᵢ = 0",
      },
      {
        tipo: "multiple",
        dificultad: "avanzado",
        enunciado: "En el Método Simplex Dual, ¿cómo se selecciona la variable que SALE de la base en cada iteración?",
        opciones: [
          "La variable básica asociada al lado derecho (R) más negativo",
          "La variable con el menor cociente R / aᵢₖ positivo",
          "La variable con el costo reducido más negativo",
          "La variable artificial de menor índice",
        ],
        respuestaCorrecta: "La variable básica asociada al lado derecho (R) más negativo",
        explicacion:
          "El Simplex Dual parte de infactibilidad primal (valores R negativos) y factibilidad dual (costos reducidos ≥ 0 en Min). Sale la fila con el R más negativo (pág. 154).",
        formulaRelacionada: "Salida: min { Rᵢ < 0 }",
      },
    ],
    flashcards: [
      {
        frente: "Fórmulas de actualización Gauss-Jordan en Simplex",
        reverso:
          "1) Nueva Fila Pivote = Fila Pivote Actual / Elemento Pivote. 2) Otras Filas = Fila Actual − (Elemento en Columna Pivote × Nueva Fila Pivote).",
        formula: "F_nueva = F_actual − (a_ik · F_pivote_nueva)",
        ejemplo: "Si elemento pivote es 3 y fila pivote es [3, -2, 0, 1, 0 | 18], nueva fila = [1, -2/3, 0, 1/3, 0 | 6].",
      },
      {
        frente: "Estado de los recursos en Gutchi Company (Holgura = 0 vs > 0)",
        reverso:
          "Si la variable de holgura en el óptimo es 0 (ej. Piel S₁=0, Costura S₂=0), el recurso es ESCASO. Si es > 0 (Acabado S₃=25), el recurso es ABUNDANTE.",
        formula: "Sᵢ = 0 → Escaso | Sᵢ > 0 → Abundante",
        ejemplo: "Gutchi Company: Z* = $882 con X₂=36, X₃=2, S₃=25 h sobrantes de acabado.",
      },
    ],
  },

  "programacion-lineal-entera": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "¿Cómo se denomina un modelo de Programación Lineal Entera donde algunas variables deben ser enteras y otras pueden ser continuas?",
        opciones: ["Mixto (MILP)", "Completamente entero (AILP)", "Binaria (BILP)", "Simplex Dual"],
        respuestaCorrecta: "Mixto (MILP)",
        explicacion:
          "La tabla de la pág. 161 clasifica: Completamente entero (AILP: todas enteras), Mixto (MILP: algunas enteras), Binaria (BILP: todas 0 o 1).",
        formulaRelacionada: null,
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "En un problema de maximización, al agregar la restricción de que las variables sean enteras, ¿qué sucede con el valor óptimo de Z respecto a la solución real continua?",
        opciones: [
          "Disminuye o en el mejor de los casos permanece igual",
          "Siempre aumenta porque hay menos puntos",
          "Siempre se duplica",
          "Nunca cambia",
        ],
        respuestaCorrecta: "Disminuye o en el mejor de los casos permanece igual",
        explicacion:
          "Imponer que las variables sean enteras añade restricciones al problema (pág. 162); por eso en maximización Z no puede mejorar (ej. Boxcar baja de $11,900 real a $10,800 entero).",
        formulaRelacionada: "Z_entero* ≤ Z_real* (Max)",
      },
    ],
    flashcards: [
      {
        frente: "¿Por qué es riesgoso simplemente redondear la solución continua de un LP?",
        reverso:
          "Al redondear pueden ocurrir 3 resultados: 1) El punto sea NO-FACTIBLE, 2) Sea factible pero NO-ÓPTIMO, o 3) Coincida con el óptimo.",
        formula: "Boxcar: Real (5.44, 2.69) → Redondeo (6,3) infactible; Óptimo entero (4,3)",
        ejemplo: "En Boxcar, (6, 3) requiere 2(6)+6(3)=30 > 27 de presupuesto ($2.7M).",
      },
    ],
  },

  "transporte-transbordo-asignacion": {
    preguntas: [
      {
        tipo: "calculo",
        dificultad: "basico",
        enunciado: "En un problema de transporte balanceado con 4 fábricas (m=4) y 5 distribuidores (n=5), ¿cuántas variables básicas debe tener una solución básica factible no degenerada?",
        opciones: ["8", "9", "20", "7"],
        respuestaCorrecta: "8",
        explicacion:
          "El número de variables básicas en transporte es m + n − 1 = 4 + 5 − 1 = 8 (pág. 52, 54).",
        formulaRelacionada: "# V.B. = m + n − 1",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "¿Para qué se utiliza la cantidad ε (épsilon ≈ 0) en los métodos de Esquina Noroeste, Costo Mínimo o Vogel?",
        opciones: [
          "Para evitar eliminar fila y columna al mismo tiempo (salvo en la última casilla) y evitar una solución degenerada",
          "Para representar rutas prohibidas de costo infinito",
          "Para multiplicar los costos totales de transporte",
          "Para convertir un problema de minimización en maximización",
        ],
        respuestaCorrecta:
          "Para evitar eliminar fila y columna al mismo tiempo (salvo en la última casilla) y evitar una solución degenerada",
        explicacion:
          "Si oferta y demanda empatan antes de la última casilla, se satisface una y a la otra se asigna ε=0 como variable básica para mantener m+n-1 variables básicas (págs. 53–55).",
        formulaRelacionada: "ε ≅ 0 (mantiene m + n − 1 básicas)",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "De los tres métodos iniciales de transporte (Esquina Noroeste, Costo Mínimo, Vogel), ¿cuál considera costos, ofertas y demandas mediante penalizaciones y suele dejar más cerca del óptimo?",
        opciones: [
          "Método de Aproximación de Vogel",
          "Método de la Esquina Noroeste",
          "Método del Costo Mínimo",
          "Todos dan exactamente el mismo costo inicial",
        ],
        respuestaCorrecta: "Método de Aproximación de Vogel",
        explicacion:
          "Vogel (pág. 56) calcula la diferencia entre los dos menores costos por fila y columna, eligiendo la mayor penalización; generalmente deja muy cerca del óptimo.",
        formulaRelacionada: "Diferencia = C_segundo_menor − C_menor",
      },
      {
        tipo: "multiple",
        dificultad: "avanzado",
        enunciado: "En el Método Húngaro para MINIMIZACIÓN, después de restar mínimos por fila y columna y trazar las líneas mínimas para cubrir ceros, ¿qué se hace si #líneas < n?",
        opciones: [
          "Se toma el menor valor no tachado, se resta a todos los no tachados y se suma a las intersecciones de dos líneas",
          "Se detiene el algoritmo porque ya es óptimo",
          "Se resta el mayor elemento de la matriz a todas las celdas",
          "Se multiplican las filas por -1",
        ],
        respuestaCorrecta:
          "Se toma el menor valor no tachado, se resta a todos los no tachados y se suma a las intersecciones de dos líneas",
        explicacion:
          "Paso 6 del Método Húngaro (pág. 186): el menor valor no cubierto se resta a los no cubiertos, se suma en las intersecciones de dos líneas y los demás tachados no cambian.",
        formulaRelacionada: "Óptimo cuando #líneas = n",
      },
    ],
    flashcards: [
      {
        frente: "Ecuaciones del Método MODI (Transporte)",
        reverso:
          "Para variables básicas: Cᵢⱼ − uᵢ − vⱼ = 0. Para variables no básicas: Δᵢⱼ = Cᵢⱼ − uᵢ − vⱼ. Si todas las Δᵢⱼ ≥ 0, la solución es óptima; si alguna es < 0, entra la más negativa formando un circuito cerrado (+/−).",
        formula: "Básicas: uᵢ + vⱼ = Cᵢⱼ | No básicas: Δᵢⱼ = Cᵢⱼ − uᵢ − vⱼ",
        ejemplo: "En el ejemplo 3×5, Vogel dio Z=2,650 y MODI identificó Δ₃₁ = -2 bajando el costo óptimo a Z*=$2,590.",
      },
      {
        frente: "¿Qué diferencia al problema de Transbordo del de Transporte clásico?",
        reverso:
          "El transporte solo envía directo de orígenes a destinos. El transbordo incorpora nodos intermedios (bodegas/almacenes/control) que pueden recibir y enviar unidades.",
        formula: "Oferta pura → Transbordo → Demanda pura",
        ejemplo: "Monitores P₁, P₂ → Centros de control C₁, C₂ → Ventas V₁..V₄ (Z* = $4,920).",
      },
    ],
  },

  "pert-y-cpm": {
    preguntas: [
      {
        tipo: "calculo",
        dificultad: "basico",
        enunciado: "Una tarea tiene tiempo Optimista O = 4, Más probable M = 8 y Pesimista P = 10 semanas. Usando la fórmula PERT, ¿cuál es su tiempo esperado E?",
        opciones: ["7.67 semanas", "7.33 semanas", "8.00 semanas", "6.50 semanas"],
        respuestaCorrecta: "7.67 semanas",
        explicacion:
          "Aplicando E = (O + 4M + P) / 6 = (4 + 4×8 + 10) / 6 = (4 + 32 + 10) / 6 = 46 / 6 ≈ 7.67 semanas (Actividad A de Bill Fennema, pág. 14).",
        formulaRelacionada: "E = (O + 4M + P) / 6",
      },
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "¿Cuál es la diferencia fundamental entre un Diagrama PERT y un Diagrama de Gantt?",
        opciones: [
          "PERT muestra las relaciones de dependencia entre actividades, mientras que Gantt solo muestra el calendario de cuándo se realizan",
          "Gantt calcula tiempos probabilísticos O, M, P y PERT no",
          "Con un Gantt se puede construir un PERT, pero no al revés",
          "Son exactamente la misma herramienta",
        ],
        respuestaCorrecta:
          "PERT muestra las relaciones de dependencia entre actividades, mientras que Gantt solo muestra el calendario de cuándo se realizan",
        explicacion:
          "Según la pág. 7: Con un Diagrama PERT puedes crear un Gantt, pero con un Gantt NO puedes crear un PERT porque no conoces las actividades condicionales ni las dependencias.",
        formulaRelacionada: null,
      },
      {
        tipo: "calculo",
        dificultad: "intermedio",
        enunciado: "En CPM, una actividad dura 6 días, su Inicio más Próximo es IP = 7 y su Terminación más Lejana es TL = 15. ¿Cuál es su holgura H y es crítica?",
        opciones: ["H = 2 días (No crítica)", "H = 0 días (Crítica)", "H = 8 días (No crítica)", "H = 1 día (No crítica)"],
        respuestaCorrecta: "H = 2 días (No crítica)",
        explicacion:
          "TP = IP + t = 7 + 6 = 13. IL = TL − t = 15 − 6 = 9. Holgura H = TL − TP = 15 − 13 = 2 días (también IL − IP = 9 − 7 = 2). Como H > 0, no es crítica (Actividad D de Dave Carhart, pág. 40).",
        formulaRelacionada: "H = IL − IP = TL − TP",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "¿Cómo se llaman las actividades en PERT que solo pueden comenzar cuando 2 o más actividades paralelas previas han finalizado?",
        opciones: [
          "Actividades Condicionales",
          "Actividades Secuenciales",
          "Actividades Ficticias sin holgura",
          "Terminadores",
        ],
        respuestaCorrecta: "Actividades Condicionales",
        explicacion:
          "El PDF (págs. 5–6) clasifica las actividades en Secuenciales (lineales), Paralelas (independientes) y Condicionales (requieren que terminen 2 o más paralelas).",
        formulaRelacionada: null,
      },
    ],
    flashcards: [
      {
        frente: "Fórmula PERT y diferencia frente a CPM",
        reverso:
          "PERT usa tiempos probabilísticos con E = (O + 4M + P)/6. CPM usa tiempos determinísticos (fijos) para calcular IP, TP, IL, TL y holgura H.",
        formula: "E = (O + 4M + P) / 6  |  H = IL − IP = TL − TP",
        ejemplo: "Remodelación: O=160, M=200, P=365 → E = (160+800+365)/6 ≈ 221 días.",
      },
      {
        frente: "¿Qué significa 'Romper la ruta crítica' vs 'Ruta rápida'?",
        reverso:
          "Romper la ruta crítica: agregar recursos adicionales para comprimir el cronograma. Ruta rápida: ejecutar simultáneamente actividades que antes iban en secuencia.",
        formula: "Actividad crítica ⇔ H = 0",
        ejemplo: "En Dave Carhart la ruta crítica es A–C–F–H (21 días); en Shirley Hopkins es B–D–E–G (26 días).",
      },
    ],
  },

  "modelos-de-redes": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "En terminología de redes (pág. 220), ¿qué es un 'Ciclo'?",
        opciones: [
          "Una cadena cerrada que une a un nodo consigo mismo a través de otros nodos",
          "Un árbol que conecta todos los nodos sin repeticiones",
          "La ruta de flujo máximo entre origen y destino",
          "Un nodo sin arcos salientes",
        ],
        respuestaCorrecta: "Una cadena cerrada que une a un nodo consigo mismo a través de otros nodos",
        explicacion:
          "Ejemplo del PDF (pág. 220): el ciclo está compuesto por la cadena [4-2, 2-5, 5-7, 7-4] que vuelve al nodo 4.",
        formulaRelacionada: "Red = (N, A)",
      },
      {
        tipo: "calculo",
        dificultad: "intermedio",
        enunciado: "En el problema RentCar (págs. 217–218), ¿cuál fue la política óptima de reemplazo (ruta más corta de nodo 1 a nodo 5) y su costo total?",
        opciones: [
          "Ruta 1 → 3 → 5 con costo de $12,500",
          "Ruta 1 → 2 → 5 con costo de $12,700",
          "Ruta 1 → 4 → 5 con costo de $14,700",
          "Ruta 1 → 2 → 3 → 4 → 5 con costo de $18,000",
        ],
        respuestaCorrecta: "Ruta 1 → 3 → 5 con costo de $12,500",
        explicacion:
          "1→3 cuesta $5,400 y 3→5 cuesta $7,100; sumando $12,500, menor que 1→2→5 ($4,000+$8,700=$12,700) y 1→4→5 ($9,800+$4,900=$14,700).",
        formulaRelacionada: "Min ∑ Cᵢⱼ Xᵢⱼ",
      },
    ],
    flashcards: [
      {
        frente: "Los 3 algoritmos clásicos de Modelos de Redes",
        reverso:
          "1) Árbol de Expansión Mínima (conecta todos los nodos con distancia mínima), 2) Flujo Máximo (maximiza flujo origen-destino según capacidades), 3) Ruta Más Corta (camino de menor costo/distancia).",
        formula: "Arcos máx (no dirigido) = n(n − 1) / 2",
        ejemplo: "Roxie LaMothe (Árbol expansión), PetroChem (Flujo máximo), RentCar (Ruta más corta).",
      },
    ],
  },

  "modelos-de-inventario": {
    preguntas: [
      {
        tipo: "calculo",
        dificultad: "basico",
        enunciado: "Una empresa tiene demanda anual D = 1,000 unidades, costo de pedido K = $50 y costo de almacenamiento G = $20/unidad. ¿Cuál es la Cantidad Económica de Pedido (EOQ)?",
        opciones: ["50 unidades", "100 unidades", "25 unidades", "2,500 unidades"],
        respuestaCorrecta: "50 unidades",
        explicacion:
          "EOQ = √(2 × 1000 × 50 / 20) = √(100,000 / 20) = √2,500 = 50 unidades (pág. 16).",
        formulaRelacionada: "Q* = √(2·K·D / G)",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "En el modelo EOQ con descuentos por cantidad, si el Q* calculado para un tramo es MENOR que la cantidad mínima exigida para obtener ese descuento, ¿qué se hace?",
        opciones: [
          "Se ajusta Q* hacia arriba igualándolo al límite inferior del tramo de descuento",
          "Se descarta automáticamente ese tramo porque nunca conviene",
          "Se redondea hacia abajo al tramo anterior",
          "Se multiplica por el porcentaje i",
        ],
        respuestaCorrecta: "Se ajusta Q* hacia arriba igualándolo al límite inferior del tramo de descuento",
        explicacion:
          "Según la pág. 22 y 24: si Q* es muy bajo para alcanzar el descuento, se ajusta al límite mínimo del rango y con ese nuevo Q* se calcula el Costo Total CT para comparar.",
        formulaRelacionada: "CT = C·D + (D/Q)S + (Q/2)(i·C)",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "¿Qué caracteriza al sistema de inventario de Revisión Continua (Modelo Q) frente al de Revisión Periódica (Modelo P)?",
        opciones: [
          "En el Modelo Q la cantidad pedida es fija y el tiempo entre pedidos es variable; en el Modelo P el tiempo es fijo y la cantidad es variable",
          "En el Modelo Q nunca se usa punto de reorden",
          "En el Modelo P se realiza conteo físico tras cada venta individual",
          "El Modelo Q solo aplica a demanda determinística",
        ],
        respuestaCorrecta:
          "En el Modelo Q la cantidad pedida es fija y el tiempo entre pedidos es variable; en el Modelo P el tiempo es fijo y la cantidad es variable",
        explicacion:
          "Págs. 156–157: Revisión continua (Modelo Q): cantidad fija, tiempo variable. Revisión periódica (Modelo P): tiempo fijo, cantidad variable.",
        formulaRelacionada: "R = μ_L + z·σ_L",
      },
    ],
    flashcards: [
      {
        frente: "Fórmula del Lote Económico de Producción (POQ / EPQ)",
        reverso:
          "Se usa cuando el pedido se produce/entrega gradualmente a tasa p mientras se consume a tasa d (p > d). Reduce el inventario máximo a I_max = Q(1 − d/p).",
        formula: "Q* = √( 2·D·S / [H·(1 − d/p)] )",
        ejemplo: "FitnessYEP (pesa 20 kg): D=2000, p=12, d=8.33, H=4.2, S=20 → Q*=249.68, I_max=76.29, CT=$320.42.",
      },
      {
        frente: "Costo de mantenimiento como porcentaje (%)",
        reverso:
          "Costo mantenimiento (%) = (Suma de gastos de mantener existencias / Valor total del inventario) × 100. Luego H = % × Costo unitario.",
        formula: "H = i × C",
        ejemplo: "Fabricante de muebles (pág. 19): (5000+3600+1900+75000)/320000 × 100 = 27%.",
      },
    ],
  },

  "teoria-decisiones-comparacion": {
    preguntas: [
      {
        tipo: "multiple",
        dificultad: "basico",
        enunciado: "En Teoría de Decisiones bajo incertidumbre, ¿qué busca el criterio MAXIMIN?",
        opciones: [
          "Escoger 'lo mejor de lo peor' (maximizar el pago mínimo posible de cada alternativa)",
          "Escoger 'lo mejor de lo mejor' (máximo absoluto de la tabla)",
          "Minimizar el arrepentimiento máximo",
          "Multiplicar cada estado por 1/n",
        ],
        respuestaCorrecta: "Escoger 'lo mejor de lo peor' (maximizar el pago mínimo posible de cada alternativa)",
        explicacion:
          "Pág. 225: Maximin es un criterio conservador/pesimista que elige la alternativa cuyo peor escenario sea el menos malo.",
        formulaRelacionada: "maxᵢ ( minⱼ Pagoᵢⱼ )",
      },
      {
        tipo: "calculo",
        dificultad: "intermedio",
        enunciado:
          "En el problema del voceador de periódicos, el Valor Esperado óptimo es $30 y el VEIPER es $40. ¿Cuál es el máximo que estaría dispuesto a pagar por un estudio de mercado (Información Perfecta)?",
        opciones: ["$10 (o hasta $40 según el enfoque total del VEIPER)", "$70", "$5", "$0"],
        respuestaCorrecta: "$10 (o hasta $40 según el enfoque total del VEIPER)",
        explicacion:
          "En la pág. 227–228 se calcula VEIPER = 40 y VE = 30. El valor esperado con información perfecta es 40, y la ganancia neta de la información perfecta (VEIP) es VEIPER − VE = 40 − 30 = $10.",
        formulaRelacionada: "VEIP = VEIPER − VE*",
      },
      {
        tipo: "multiple",
        dificultad: "intermedio",
        enunciado: "En la Matriz Tipo-L de Comparación por Pares (pág. 230), ¿qué significa la anotación 'A/2' en la celda de la fila A y columna B?",
        opciones: [
          "Que la opción A se considera bastante superior (puntuación 2) a la alternativa B",
          "Que A y B empataron con 2 puntos cada una",
          "Que la opción B es 2 veces mejor que la opción A",
          "Que se descarta la opción A",
        ],
        respuestaCorrecta: "Que la opción A se considera bastante superior (puntuación 2) a la alternativa B",
        explicacion:
          "La escala es: 0 = sin diferencia, 1 = algo superior, 2 = bastante superior, 3 = muy superior. Se anota la letra preferida seguida de la puntuación.",
        formulaRelacionada: "Pares = n(n − 1) / 2",
      },
    ],
    flashcards: [
      {
        frente: "Criterio de Arrepentimiento Minimax (Savage)",
        reverso:
          "1) Se construye la matriz de costo de oportunidad restando cada valor de la columna al máximo de esa columna. 2) Se identifica el máximo arrepentimiento de cada fila. 3) Se elige el menor de esos máximos.",
        formula: "Arrepentimientoᵢⱼ = maxᵢ(Pagoᵢⱼ) − Pagoᵢⱼ",
        ejemplo: "Voceador de periódicos: arrepentimientos máximos [20, 20, 40, 60, 80] → elegir comprar 6 o 7.",
      },
      {
        frente: "Certeza vs. Incertidumbre vs. Riesgo",
        reverso:
          "Certeza: resultado único garantizado. Incertidumbre: múltiples estados sin probabilidades conocidas. Riesgo: múltiples estados con probabilidades conocidas.",
        formula: "Bajo riesgo: VE = ∑ P(Eⱼ)·Pago(Aᵢ, Eⱼ)",
        ejemplo: "Voceador con demanda equiprobable P = 0.2 para cada nivel de demanda.",
      },
    ],
  },
};
