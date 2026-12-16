export const modulosParte2 = [
  {
    slug: "transporte-transbordo-asignacion",
    orden: 5,
    titulo: "Transporte, Transbordo y Método Húngaro",
    subtitulo: "Esquina Noroeste, Costo Mínimo, Vogel, MODI y Asignación 1 a 1",
    descripcion:
      "Resuelve problemas de distribución con costos mínimos, balancea modelos imperfectos, aplica Esquina Noroeste, Costo Mínimo, Vogel, optimiza con MODI y asigna recursos 1 a 1 con el Método Húngaro.",
    icono: "🚚",
    color: "#f59e0b",
    paginasPdf: "Págs. 47–97, 164–196",
    estimadoMinutos: 50,
    lecciones: [
      {
        orden: 1,
        titulo: "Modelo de Transporte y Soluciones Básicas Iniciales",
        resumen:
          "Mercado perfecto vs imperfecto, variables básicas (m+n-1), uso de épsilon (ε), Esquina Noroeste, Costo Mínimo y Vogel.",
        simuladorTipo: "transporte",
        simuladorPreset: "fabricas_3x5",
        contenido: {
          introduccion:
            "El modelo de transporte es un caso especial de PL donde todos los coeficientes de las restricciones son 1. Busca enviar mercancía de m fuentes (oferta aᵢ) a n destinos (demanda bⱼ) al menor costo total Z.",
          secciones: [
            {
              titulo: "Equilibrio y regla de no degeneración",
              puntos: [
                "Mercado Perfecto (Equilibrado): ∑ aᵢ = ∑ bⱼ. Si Oferta ≠ Demanda (Modelo Imperfecto), se añade una fuente o destino ficticio/holgura con costos = 0 (o penalización si hay déficit).",
                "Ruta imposible ('X'): Se penaliza con costo 'Gran M' para que nunca sea básica en el óptimo.",
                "Número de variables básicas requeridas = m + n − 1.",
                "Uso de ε (épsilon ≈ 0): Nunca elimines fila y columna al mismo tiempo (salvo en la última casilla); si ocurre un empate entre oferta y demanda restante, satisface una y deja ε en la otra para mantener exactamente m + n − 1 variables básicas.",
              ],
            },
            {
              titulo: "Los 3 métodos de solución básica factible inicial",
              tarjetas: [
                {
                  nombre: "1. Esquina Noroeste",
                  detalle: "Comienza en (1,1), asigna min(oferta, demanda), muévete derecha o abajo. Sencillo pero ignora costos (lejos del óptimo).",
                },
                {
                  nombre: "2. Costo Mínimo",
                  detalle: "Asigna lo máximo posible en la celda de menor costo disponible (desempate arbitrario). Mejor que Noroeste, pero no garantiza el óptimo.",
                },
                {
                  nombre: "3. Aproximación de Vogel (VAM)",
                  detalle: "Calcula diferencias (penalizaciones) entre los dos menores costos de cada fila y columna; elige la mayor diferencia y asigna en su celda de menor costo. Deja muy cerca del óptimo.",
                },
              ],
            },
          ],
          formulas: [
            { nombre: "Función Objetivo Transporte", expresion: "Min Z = ∑ᵢ ∑ⱼ Cᵢⱼ · Xᵢⱼ" },
            { nombre: "Variables Básicas (No degenerada)", expresion: "# Variables Básicas = m + n − 1" },
          ],
          ejemploResuelto: {
            titulo: "3 Fábricas a 5 Distribuidores (Págs. 51–58, 76–83)",
            enunciado:
              "Ofertas: F₁=40, F₂=60, F₃=70 (Total 170). Demandas: 30, 40, 50, 40, 60 (Total 220). Ruta (3,5) prohibida (X → M).",
            pasos: [
              "Se agrega Fábrica 4 ficticia con oferta 50 y costos 0 para equilibrar (220 = 220). m=4, n=5 → m+n-1 = 8 variables básicas.",
              "Por Vogel: se calculan penalizaciones por fila y columna (ej. columna 4 tiene diferencia 19). Se asigna X₄₄=40, etc.",
              "Asignación inicial Vogel: X₁₅=40, X₂₁=30, X₂₃=20, X₂₅=10, X₃₂=40, X₃₃=30, X₄₄=40, X₄₅=10.",
            ],
            resultado: "Costo inicial de Vogel: Z = $2,650 (con 8 variables básicas exactas).",
          },
        },
      },
      {
        orden: 2,
        titulo: "Optimización con Método MODI y Transbordo",
        resumen:
          "Cálculo de multiplicadores uᵢ y vⱼ, evaluación de variables no básicas, circuito cerrado (+ / -) y nodos intermedios de transbordo.",
        simuladorTipo: "transporte",
        simuladorPreset: "fabricas_3x5",
        contenido: {
          introduccion:
            "Una solución inicial (Noroeste, Costo Mínimo o Vogel) no garantiza el óptimo. Para verificarlo y mejorarla sin el dispendioso método algebraico o de tanteo, usamos el Método Modificado de Distribución (MODI).",
          secciones: [
            {
              titulo: "Pasos del Método MODI",
              pasos: [
                "1. Para las variables BÁSICAS, calcular uᵢ y vⱼ cumpliendo Cᵢⱼ − uᵢ − vⱼ = 0 (asignar 0 a la fila o columna con más asignaciones).",
                "2. Para las variables NO BÁSICAS, calcular el índice de mejora: Δᵢⱼ = Cᵢⱼ − uᵢ − vⱼ.",
                "3. Si todos los Δᵢⱼ ≥ 0, estamos en la SOLUCIÓN ÓPTIMA.",
                "4. Si hay negativos, entra la variable con Δᵢⱼ más negativo. Trazar circuito cerrado alternando (+, −) pasando solo por celdas básicas.",
                "5. El valor máximo que entra es el menor de las casillas con signo (−). Actualizar asignaciones y repetir.",
              ],
            },
            {
              titulo: "Modelo de Transbordo y otros casos del PDF",
              tarjetas: [
                {
                  nombre: "Problema del Transbordo (Págs. 47–48, 67–69)",
                  detalle: "Incluye puntos intermedios (almacenes/control de calidad) que reciben y envían. Ejemplo monitores P₁(80), P₂(60) vía C₁, C₂ hacia V₁..V₄ → Z* = $4,920.",
                },
                {
                  nombre: "Transporte con Costos de Producción (Págs. 65–67)",
                  detalle: "4 fábricas y 4 almacenes sumando costo unitario de fabricación + transporte. Con almacén ficticio A₅(170) → Z* = $78,880.",
                },
                {
                  nombre: "Empresa Energética Colombiana (Págs. 165–169)",
                  detalle: "4 plantas a Cali, Bogotá, Medellín y Barranquilla. Costo mínimo Z* = $620 con solución óptima alternativa.",
                },
                {
                  nombre: "Plan Maestro Trimestral e Inventario (Págs. 69–72, 180–182)",
                  detalle: "Planeación agregada de producción (Tiempo Normal, Extra y Máquina) tratada como tabla de transporte (Z = $30,290,000).",
                },
              ],
            },
          ],
          formulas: [
            { nombre: "Ecuación variables básicas (MODI)", expresion: "Cᵢⱼ − uᵢ − vⱼ = 0  ⇒  uᵢ + vⱼ = Cᵢⱼ" },
            { nombre: "Coste reducido no básicas", expresion: "Δᵢⱼ = Cᵢⱼ − uᵢ − vⱼ  (Óptimo si ∀ Δᵢⱼ ≥ 0)" },
          ],
          ejemploResuelto: {
            titulo: "Iteración MODI en el ejemplo 3×5 (Págs. 61–64)",
            enunciado:
              "Partiendo de la solución de Vogel (Z = 2,650), verificamos si se puede reducir el costo.",
            pasos: [
              "Se fijan u₁=0, u₂=0, u₃=5, u₄=-16 y v=[15, 10, 13, 16, 16].",
              "Evaluando no básicas: Δ₃₁ = 18 - 5 - 15 = -2 (negativo, entra X₃₁); Δ₃₄ = -1.",
              "Circuito cerrado para X₃₁(+): X₃₁(+), X₂₁(-30), X₂₃(+20), X₃₃(-30). Mínimo negativo = 30.",
              "X₃₁=30, X₂₃=50, X₂₁=ε=0 (básica), X₃₃ sale. Nuevo Z = 2,650 - 2(30) = $2,590.",
              "Recalculando uᵢ, vⱼ: todos los Δᵢⱼ > 0.",
            ],
            resultado: "Solución óptima alcanzada: Z* = $2,590 con 170 unidades enviadas (50 unidades insatisfechas en D4 y D5).",
          },
        },
      },
      {
        orden: 3,
        titulo: "Modelo de Asignación y Método Húngaro",
        resumen:
          "Asignación uno a uno en matrices cuadradas m×m (Minimización y Maximización) con el algoritmo de Kuhn-Munkres.",
        simuladorTipo: "hungaro",
        simuladorPreset: "maquinas_4x4",
        contenido: {
          introduccion:
            "El modelo de asignación es un caso especial del transporte balanceado donde todas las ofertas y demandas son iguales a 1. Cada recurso se asigna de modo único a una actividad. Se resuelve eficientemente mediante el Método Húngaro (Harold Kuhn 1955, James Munkres 1957, basado en König y Egerváry).",
          secciones: [
            {
              titulo: "Algoritmo del Método Húngaro (Minimización)",
              pasos: [
                "1. Balancear la matriz (m = n). Si faltan filas o columnas, agregar ficticias con costo 0. Si una asignación es prohibida, colocar costo muy alto (M / ∞).",
                "2. Restar el MENOR valor de cada fila a todos los elementos de esa fila.",
                "3. En la tabla resultante, restar el MENOR valor de cada columna a todos los elementos de esa columna.",
                "4. Trazar el MÍNIMO número de líneas horizontales y verticales que cubran TODOS los ceros.",
                "5. Criterio de optimidad: Si #líneas = n (orden de la matriz), ya existe una asignación óptima 1 a 1 en los ceros.",
                "6. Si #líneas < n: tomar el menor valor NO tachado, restarlo a todos los elementos no tachados, sumarlo a las intersecciones de dos líneas (los tachados con una línea no cambian) y volver al paso 4.",
              ],
            },
            {
              titulo: "Caso B: Maximización (Págs. 186–187)",
              puntos: [
                "1. Encontrar el MAYOR elemento de toda la matriz de beneficios.",
                "2. Restar cada elemento de ese valor máximo (o restar el máximo a todos y tomar valor absoluto) para obtener la matriz de costos de oportunidad.",
                "3. Resolver esa nueva matriz como un problema estándar de Minimización.",
              ],
            },
          ],
          formulas: [
            { nombre: "Condición de asignación 1 a 1", expresion: "∑ⱼ xᵢⱼ = 1,  ∑ᵢ xᵢⱼ = 1,  xᵢⱼ ∈ {0, 1}" },
            { nombre: "Transformación Maximización", expresion: "C'_ᵢⱼ = max(C) − Cᵢⱼ" },
          ],
          ejemploResuelto: {
            titulo: "4 Tareas en 4 Máquinas (Págs. 187–191)",
            enunciado:
              "Minimizar desperdicio en pesos: A:[49,86,54,70], B:[45,79,66,81], C:[46,58,78,88], D:[44,38,66,69].",
            pasos: [
              "Resta por filas (mínimos 49, 45, 46, 38) y luego por columnas (0, 0, 5, 21).",
              "Trazado de líneas: solo 3 líneas cubren todos los ceros (3 ≠ 4). Menor no tachado = 12.",
              "Se ajusta restando 12 y sumando en intersecciones. Se trazan líneas nuevamente: 3 ≠ 4. Menor no tachado = 3.",
              "Nuevo ajuste con 3: ahora se requieren 4 líneas (4 = 4, ¡óptimo!).",
              "Asignación en ceros únicos: A→Máq 3 ($54), B→Máq 4 ($81), C→Máq 1 ($46), D→Máq 2 ($38).",
            ],
            resultado: "Costo total mínimo = $54 + $81 + $46 + $38 = $219. (Otros ejemplos del PDF: 3 Mecánicos = Q27; JoShop = Q140; Sr. Klyne = $27).",
          },
        },
      },
    ],
  },
  {
    slug: "pert-y-cpm",
    orden: 6,
    titulo: "Diagramas PERT y Ruta Crítica (CPM)",
    subtitulo: "Planificación de proyectos, tiempos probabilísticos y holguras",
    descripcion:
      "Aprende a construir redes de proyecto (actividades secuenciales, paralelas y condicionales), calcular E=(O+4M+P)/6, realizar recorridos hacia adelante/atrás y hallar la Ruta Crítica.",
    icono: "🗓️",
    color: "#10b981",
    paginasPdf: "Págs. 1–46",
    estimadoMinutos: 40,
    lecciones: [
      {
        orden: 1,
        titulo: "Diagramas PERT, Clasificación de Actividades y PERT vs Gantt",
        resumen:
          "Nodos, flechas, actividades secuenciales, paralelas y condicionales, fórmula PERT y diferencias frente a Gantt.",
        simuladorTipo: "pert",
        simuladorPreset: "fennema_3_17",
        contenido: {
          introduccion:
            "PERT (Program Evaluation and Review Technique) es una técnica visual de gestión de proyectos que identifica interdependencias y estima tiempos probabilísticos mediante tres escenarios: Optimista (O), Más Probable (M) y Pesimista (P).",
          secciones: [
            {
              titulo: "Clasificación de actividades en PERT (Págs. 5–6)",
              tarjetas: [
                { nombre: "Secuenciales (Lineales)", detalle: "Deben ejecutarse una detrás de otra; la siguiente no empieza hasta terminar la anterior." },
                { nombre: "Paralelas", detalle: "Son completamente independientes y pueden realizarse al mismo tiempo para ahorrar tiempo." },
                { nombre: "Condicionales", detalle: "Solo pueden iniciar cuando 2 o más actividades previas paralelas hayan terminado." },
              ],
            },
            {
              titulo: "¿Son lo mismo PERT y Gantt? (Pág. 7)",
              puntos: [
                "Respuesta corta: NO.",
                "Gantt muestra el calendario de cuándo deben completarse las actividades, pero NO muestra las relaciones de dependencia entre ellas ni por qué ocurren.",
                "Con un Diagrama PERT puedes crear un Diagrama de Gantt, pero con un Gantt NO puedes crear un PERT.",
              ],
            },
            {
              titulo: "Pros y Contras del Diagrama PERT (Págs. 1–2)",
              puntos: [
                "Ventajas: Análisis de actividad, coordinación entre departamentos, análisis hipotético de rutas críticas/subcríticas, reorganización de tareas no críticas.",
                "Desventajas: Bastante subjetivo (basado en estimaciones), no considera la situación financiera, requiere mucho tiempo y recursos de recopilación.",
              ],
            },
          ],
          formulas: [
            { nombre: "Fórmula PERT (Tiempo Esperado)", expresion: "E = (O + 4M + P) ÷ 6" },
          ],
          ejemploResuelto: {
            titulo: "Cálculo PERT — Ejemplo Remodelación y Bill Fennema 3.17 (Págs. 4, 13–14)",
            enunciado:
              "Si una tarea tiene Optimista = 30 min, Más probable = 45 min y Pesimista = 60 min, calcular el tiempo esperado E.",
            pasos: [
              "Identificar O = 30, MP = 45, P = 60.",
              "Aplicar la ponderación 1 : 4 : 1 dividida entre 6.",
              "E = (30 + 4 × 45 + 60) ÷ 6 = (30 + 180 + 60) ÷ 6 = 270 ÷ 6.",
            ],
            resultado: "Duración esperada E = 45 minutos. (En el simulador PERT/CPM puedes cargar el proyecto completo de 11 actividades de Bill Fennema Ej. 3.17).",
          },
        },
      },
      {
        orden: 2,
        titulo: "Método de la Ruta Crítica (CPM) Paso a Paso",
        resumen:
          "Recorrido hacia adelante (IP, TP), recorrido hacia atrás (TL, IL), cálculo de holgura (H) y ruta crítica.",
        simuladorTipo: "pert",
        simuladorPreset: "dave_carhart",
        contenido: {
          introduccion:
            "El CPM (Critical Path Method), creado en los años 1950 por DuPont y Remington Rand (y usado en el Proyecto Apolo y la Ópera de Sídney), usa tiempos determinísticos para hallar la secuencia más larga de actividades dependientes que determina la duración mínima total del proyecto.",
          secciones: [
            {
              titulo: "Los 6 pasos de cálculo del CPM (Págs. 29–30)",
              pasos: [
                "1. Identificar actividades, precedentes inmediatos y duración (t).",
                "2. Elaborar el diagrama de red con nodos que muestren IP, t, TP (arriba) e IL, H, TL (abajo).",
                "3. Recorrido hacia adelante: IP = max(TP de precedentes) [0 si no tiene precedentes]; TP = IP + t.",
                "4. Recorrido hacia atrás: En el nodo final TL = duración total del proyecto. Para cada actividad: TL = min(IL de sucesores); IL = TL − t.",
                "5. Calcular Holgura (Float/Slack): H = IL − IP = TL − TP (tiempo que puede demorarse sin retrasar el proyecto).",
                "6. Identificar la Ruta Crítica: Las actividades con Holgura H = 0. Un proyecto puede tener una o varias rutas críticas.",
              ],
            },
            {
              titulo: "Conceptos clave de gestión (Pág. 12)",
              puntos: [
                "Romper la ruta crítica (Crashing): agregar recursos adicionales para comprimir el cronograma.",
                "Ruta rápida (Fast Tracking): ejecutar en paralelo actividades que originalmente eran secuenciales.",
              ],
            },
          ],
          formulas: [
            { nombre: "Recorrido hacia adelante", expresion: "TP = IP + t ,   IP = max(TP_predecesores)" },
            { nombre: "Recorrido hacia atrás", expresion: "IL = TL − t ,   TL = min(IL_sucesores)" },
            { nombre: "Holgura (Slack)", expresion: "H = IL − IP = TL − TP  (Crítica si H = 0)" },
          ],
          ejemploResuelto: {
            titulo: "Consultora Dave Carhart (Págs. 32–43) y Shirley Hopkins (Págs. 43–45)",
            enunciado:
              "Dave Carhart: A(3,-), B(4,A), C(6,A), D(6,B), E(4,B), F(4,C), G(6,D), H(8,E,F).",
            pasos: [
              "Adelante: A[0,3], B[3,7], C[3,9], D[7,13], E[7,11], F[9,13], G[13,19], H[max(11,13)=13, 21]. Duración total = 21 días.",
              "Atrás (desde Final=21): H[13,21], G[15,21], F[9,13], E[9,13], D[9,15], B[5,9], C[3,9], A[0,3].",
              "Holguras: A(0), B(2), C(0), D(2), E(2), F(0), G(2), H(0).",
            ],
            resultado: "Ruta Crítica Dave Carhart: A – C – F – H (21 días). En Shirley Hopkins (Ej. 2): Ruta Crítica B – D – E – G (26 días).",
          },
        },
      },
    ],
  },
  {
    slug: "modelos-de-redes",
    orden: 7,
    titulo: "Modelos de Redes y Algoritmos de Grafos",
    subtitulo: "Árbol de Expansión Mínima, Flujo Máximo y Ruta Más Corta",
    descripcion:
      "Aprende la terminología formal de redes (N, A), cadenas, rutas, ciclos y aplica las técnicas de Árbol de Expansión Mínima, Flujo Máximo y Ruta Más Corta.",
    icono: "🕸️",
    color: "#06b6d4",
    paginasPdf: "Págs. 213–220",
    estimadoMinutos: 25,
    lecciones: [
      {
        orden: 1,
        titulo: "Conceptos de Redes y los 3 Algoritmos Clásicos",
        resumen:
          "Nodos, arcos directos/indirectos, ciclos, Árbol de Expansión Mínima, Flujo Máximo y Ruta Más Corta (RentCar).",
        simuladorTipo: "redes",
        simuladorPreset: "rentcar",
        contenido: {
          introduccion:
            "Una red se define como (N, A), donde N es el conjunto de nodos (vértices) y A el conjunto de arcos (ramales con algún flujo). Un modelo de red tiene algoritmos especializados muchísimo más rápidos que el Simplex tradicional.",
          secciones: [
            {
              titulo: "Terminología esencial (Págs. 214–220)",
              puntos: [
                "Cadena: serie de arcos que conectan nodos (ej. [1-4, 4-7]).",
                "Ruta: secuencia de nodos que forman una cadena (ej. [1, 4, 7]).",
                "Ciclo: cadena cerrada que une un nodo consigo mismo (ej. [4-2, 2-5, 5-7, 7-4]).",
                "Árbol / Árbol de expansión: subgráfica conexa sin ciclos que conecta todos los nodos de la red.",
              ],
            },
            {
              titulo: "Las 3 técnicas fundamentales de redes",
              tarjetas: [
                {
                  nombre: "1. Árbol de Expansión Mínima",
                  detalle: "Conecta todos los nodos minimizando la longitud total. Empieza en cualquier nodo y conecta iterativamente el nodo no conectado más cercano. (Ejemplo: sistema de agua en granja de Roxie LaMothe).",
                },
                {
                  nombre: "2. Técnica del Flujo Máximo",
                  detalle: "Determina cuánto puede fluir de origen a destino. Elige trayectorias con capacidad > 0, toma el cuello de botella C, resta C en sentido directo y suma C en inverso hasta no poder incrementar flujo. (Ejemplo: refinería PetroChem).",
                },
                {
                  nombre: "3. Técnica de la Ruta Más Corta",
                  detalle: "Halla la trayectoria de costo o distancia mínima entre origen y destino etiquetando nodos cercanos iterativamente. (También existen Flujo de Costo Mínimo y Agente Viajero TSP).",
                },
              ],
            },
          ],
          formulas: [
            { nombre: "Máximo de arcos no dirigidos", expresion: "A_max = n(n − 1) / 2" },
            { nombre: "Formulación Ruta Más Corta", expresion: "Min ∑ Cᵢⱼ Xᵢⱼ ,  Xᵢⱼ ∈ {0, 1}" },
          ],
          ejemploResuelto: {
            titulo: "RentCar — Reemplazo de Flotilla (Págs. 217–218)",
            enunciado:
              "RentCar evalúa reemplazar automóviles en un horizonte de 4 años (nodos 1 a 5). Costos de reemplazo por años en operación (1, 2 o 3 años): Año 1→(2:4000, 3:5400, 4:9800); Año 2→(3:4300, 4:6200, 5:8700); Año 3→(4:4800, 5:7100); Año 4→(5:4900).",
            pasos: [
              "Se calcula la distancia acumulada más corta desde el nodo 1 hasta cada nodo siguiente:",
              "Nodo 2: 4,000 (desde 1).",
              "Nodo 3: min(1→3 = 5,400 ; 1→2→3 = 4,000+4,300 = 8,300) = 5,400.",
              "Nodo 4: min(9,800 ; 4,000+6,200=10,200 ; 5,400+4,800=10,200) = 9,800.",
              "Nodo 5: min(4,000+8,700=12,700 ; 5,400+7,100=12,500 ; 9,800+4,900=14,700) = 12,500.",
            ],
            resultado: "Ruta más corta: 1 → 3 → 5. Reemplazar el auto al inicio del año 3 con un costo mínimo total de $12,500.",
          },
        },
      },
    ],
  },
  {
    slug: "modelos-de-inventario",
    orden: 8,
    titulo: "Modelos de Inventario (EOQ, POQ y Probabilístico)",
    subtitulo: "Cantidad económica de pedido, descuentos, lote de producción y revisión continua",
    descripcion:
      "Calcula Q*, punto de reorden R, existencias de seguridad, analiza descuentos por volumen, producción simultánea (POQ/EPQ) y demanda probabilística normal.",
    icono: "📦",
    color: "#14b8a6",
    paginasPdf: "Págs. 15–26, 156–160",
    estimadoMinutos: 40,
    lecciones: [
      {
        orden: 1,
        titulo: "EOQ Clásico, Punto de Reorden y Existencias de Seguridad",
        resumen:
          "Equilibrio entre costos de pedido y mantenimiento, fórmula raíz cuadrada, N, tiempo entre pedidos y casos prácticos.",
        simuladorTipo: "inventario",
        simuladorPreset: "veinteluces",
        contenido: {
          introduccion:
            "La Cantidad Económica de Pedido (EOQ / CEP) determina el tamaño óptimo de lote para minimizar los costos totales de inventario equilibrando el costo fijo de pedir (K o S) y el costo de mantener una unidad al año (G o H).",
          secciones: [
            {
              titulo: "Supuestos del EOQ Clásico (Págs. 15, 18)",
              puntos: [
                "Demanda anual (D) conocida y constante (sin estacionalidad).",
                "Tiempo de entrega (Lead Time, L) constante.",
                "Costo por pedido (K/S) y costo de mantenimiento (G/H) constantes.",
                "Reposición instantánea completa y sin descuentos por volumen.",
              ],
            },
            {
              titulo: "Ejemplos del PDF (Págs. 16–23)",
              tarjetas: [
                { nombre: "Caso Base (Pág. 16)", detalle: "D=1000, K=$50, G=$20 → EOQ = √(2×1000×50 / 20) = 50 unidades." },
                { nombre: "Baldosas (Pág. 17)", detalle: "D=4000, K=100€, G=4€ → Q*=447 baldosas; N = 4000/447 = 8.9 (≈9 pedidos/año)." },
                { nombre: "Veinteluces (Pág. 23)", detalle: "D=1200, S=20, H=0.3, 240 días/año → Q*=400, N=3 órdenes, tiempo entre pedidos=80 días, R=400." },
                { nombre: "Porcentaje de mantenimiento (Pág. 19)", detalle: "Mantenimiento (%) = (Suma mantenimiento / Valor inventario) × 100. Ejemplo muebles: 85,500 / 320,000 = 27%." },
              ],
            },
          ],
          formulas: [
            { nombre: "EOQ Clásico", expresion: "Q* = √( 2 · K · D / G )   [o √(2·S·D / H)]" },
            { nombre: "Pedidos/año y Ciclo", expresion: "N = D / Q* ,   T_ciclo = Días_año / N" },
            { nombre: "Punto de Reorden y Seguridad", expresion: "R = d · L + SS ,   SS = d_promedio × Días_seguridad" },
            { nombre: "Costo Total Anual", expresion: "CT = C·D + (D/Q)·S + (Q/2)·H" },
          ],
          ejemploResuelto: {
            titulo: "Caso Fabricante de Mesas (Pág. 20)",
            enunciado:
              "Demanda D = 1,500 tableros/año, costo por pedido S = $60, costo de mantenimiento H = $30/unidad/año. Calcular Q* y número aproximado de pedidos.",
            pasos: [
              "1. Q* = √(2 × 1500 × 60 / 30) = √(180,000 / 30) = √6000 ≈ 77.46 unidades.",
              "2. Número de pedidos N = D / Q* = 1500 / 77.46 ≈ 19.36 pedidos al año.",
            ],
            resultado: "Lote óptimo ≈ 77 tableros por orden y aproximadamente 19 a 20 pedidos anuales.",
          },
        },
      },
      {
        orden: 2,
        titulo: "EOQ con Descuentos por Cantidad y Modelo POQ / EPQ",
        resumen:
          "Evaluación por tramos de precio (H = i·C) y producción parcial con consumo simultáneo (FitnessYEP).",
        simuladorTipo: "inventario",
        simuladorPreset: "fitness_yep_poq",
        contenido: {
          introduccion:
            "En la realidad existen descuentos por volumen (donde H = i·C depende del precio C) y modelos de producción gradual POQ/EPQ donde el inventario entra a tasa p mientras se consume a tasa d.",
          secciones: [
            {
              titulo: "Algoritmo EOQ con Descuentos por Cantidad (Págs. 21–24)",
              pasos: [
                "1. Para cada tramo de precio C, calcular H = i × C y obtener Q* = √(2·K·D / H).",
                "2. Si Q* cae dentro del rango del tramo, se usa tal cual. Si es MENOR que el límite inferior del rango, se ajusta hacia arriba al límite mínimo del rango. Si es MAYOR que el límite superior, se descarta.",
                "3. Calcular el Costo Total CT = C·D + (D/Q)·S + (Q/2)·H para cada tramo válido y elegir el de menor CT.",
              ],
            },
            {
              titulo: "Modelo POQ / EPQ (Lote Económico de Producción, Págs. 25–26)",
              puntos: [
                "Variables nuevas: tasa de producción diaria (p), tasa de demanda diaria (d), tiempo de producción (t = Q/p) y ciclo entre corridas (T = Q/d).",
                "Durante t el inventario crece a tasa (p − d), alcanzando I_max = Q · (1 − d/p).",
                "Fórmula POQ: Q* = √( (2·D·S) / (H · (1 − d/p)) ).",
              ],
            },
          ],
          formulas: [
            { nombre: "EOQ Descuentos", expresion: "Q* = √( 2·K·D / (i·C) ) ,   CT = C·D + (D/Q)S + (Q/2)iC" },
            { nombre: "POQ / EPQ Lote Óptimo", expresion: "Q* = √( 2·D·S / [ H · (1 − d/p) ] )" },
            { nombre: "Inventario Máximo POQ", expresion: "I_max = Q* · (1 − d/p) = (p − d) · t" },
          ],
          ejemploResuelto: {
            titulo: "Descuentos (Págs. 21–23) y POQ FitnessYEP (Pág. 26)",
            enunciado:
              "FitnessYEP ('PESA DE 20kg'): D=2000/año (240 días, d=8.33/día), p=12/día, C=$35, i=12% (H=4.2), S=$20, entrega L=3 días.",
            pasos: [
              "Q* = √(2 × 2000 × 20 / (4.2 × (1 - 8.333/12))) = 249.68 unidades.",
              "Órdenes/año N = 2000 / 249.68 = 8.01 ≈ 8 órdenes.",
              "Tiempo entre pedidos T = 29.96 días; tiempo de producción t = 249.68/12 = 20.81 días; solo consumo T−t = 9.15 días.",
              "Inventario máximo = 76.29 unidades. Punto de reorden R = 8.33 × 3 = 25 unidades.",
            ],
            resultado: "Costo anual ordenar = $160.21 + Costo mantener = $160.21 → Costo total inventario = $320.42.",
          },
        },
      },
      {
        orden: 3,
        titulo: "Modelos Probabilísticos de Inventario",
        resumen:
          "Revisión continua (Modelo Q) vs Revisión periódica (Modelo P), demanda aleatoria normal y nivel de servicio.",
        simuladorTipo: "inventario",
        simuladorPreset: "probabilistico_93",
        contenido: {
          introduccion:
            "Cuando la demanda o el tiempo de entrega son aleatorios (inciertos), se emplean distribuciones de probabilidad (como la distribución Normal) y existencias de seguridad para alcanzar un nivel de servicio deseado.",
          secciones: [
            {
              titulo: "Sistemas de control probabilístico (Págs. 156–157)",
              tarjetas: [
                { nombre: "Revisión Continua (Modelo Q / Punto de Reorden)", detalle: "Se monitorea tras cada retiro; al llegar a R se pide siempre la cantidad fija Q. Cantidad fija, tiempo variable." },
                { nombre: "Revisión Periódica (Modelo P / Intervalo Fijo)", detalle: "Se revisa cada cierto periodo (semanal, mensual) y se pide cantidad variable según lo faltante. Tiempo fijo, cantidad variable." },
              ],
            },
            {
              titulo: "Proceso de renovación e insensibilidad del EOQ (Págs. 157–158)",
              puntos: [
                "Si la demanda surge de un proceso estocástico de renovación con entregas muy rápidas, la fórmula EOQ usando la demanda promedio es sorprendentemente robusta e insensible a la variabilidad de la demanda.",
                "Para tiempos de entrega L significativos con demanda normal (media anual D, desv. estándar σ): R = d_L + z · σ_L, donde z corresponde al nivel de servicio.",
              ],
            },
          ],
          formulas: [
            { nombre: "Punto de Reorden Probabilístico", expresion: "R = μ_L + z · σ_L ,   SS = z · σ_L" },
            { nombre: "Desviación en Lead Time", expresion: "σ_L = σ_anual · √(L / Días_año)" },
          ],
          ejemploResuelto: {
            titulo: "Demanda Normal con Nivel de Servicio 93% (Págs. 158–159)",
            enunciado:
              "Demanda anual normal μ = 875 u/año, σ = 65 u, costo pedir Cl = $120, tasa transferencia K = 18%, costo unitario Cu = $250, tiempo guía L = 13 días, nivel de servicio = 93% (z ≈ 1.48).",
            pasos: [
              "Costo de mantener H = 0.18 × 250 = $45/unidad/año.",
              "EOQ = √(2 × 875 × 120 / 45) = √4666.67 ≈ 68.31 unidades.",
              "Demanda en L (365 días): μ_L = (875 / 365) × 13 ≈ 31.16 u. Desv en L: σ_L = 65 × √(13/365) ≈ 12.27 u.",
              "Existencias de seguridad SS = 1.48 × 12.27 ≈ 18.15 u. Punto de reorden R ≈ 31.16 + 18.15 = 49.3 u.",
            ],
            resultado: "Pedir ≈ 68 unidades cuando el inventario baje a ≈ 49 unidades (manteniendo ≈ 18 u de seguridad).",
          },
        },
      },
    ],
  },
  {
    slug: "teoria-decisiones-comparacion",
    orden: 9,
    titulo: "Teoría de Decisiones y Comparación por Pares",
    subtitulo: "Certeza, Incertidumbre, Riesgo, VEIPER y Matriz Tipo-L",
    descripcion:
      "Aplica Maximin, Maximax, Arrepentimiento Minimax, Hurwicz, Laplace, Valor Esperado y VEIPER, además de priorizar opciones cualitativas con Matrices de Comparación por Pares.",
    icono: "⚖️",
    color: "#ef4444",
    paginasPdf: "Págs. 222–233",
    estimadoMinutos: 30,
    lecciones: [
      {
        orden: 1,
        titulo: "Toma de Decisiones: Certeza, Incertidumbre y Riesgo",
        resumen:
          "Los 6 pasos en IO, criterios Maximin, Maximax, Minimax, Hurwicz, Laplace, Valor Esperado y VEIPER.",
        simuladorTipo: "decisiones",
        simuladorPreset: "voceador_periodicos",
        contenido: {
          introduccion:
            "La Teoría de Decisiones analiza cómo elegir la mejor alternativa frente a diferentes escenarios futuros (estados de la naturaleza).",
          secciones: [
            {
              titulo: "Tipos de toma de decisiones (Págs. 222–223)",
              tarjetas: [
                { nombre: "Bajo Certeza", detalle: "No hay posibilidad de que suceda algo distinto a lo esperado (probabilidad = 1)." },
                { nombre: "Bajo Incertidumbre", detalle: "Se conocen los estados posibles pero NO se conocen sus probabilidades de ocurrencia." },
                { nombre: "Bajo Riesgo", detalle: "Cada alternativa/estado tiene asociada una probabilidad de ocurrencia conocida." },
              ],
            },
            {
              titulo: "Criterios de decisión (Págs. 225–228)",
              puntos: [
                "Maximin (Pesimista): Escoger 'lo mejor de lo peor' (máximo de los mínimos de cada fila).",
                "Maximax (Optimista): Escoger 'lo mejor de lo mejor' (máximo de los máximos).",
                "Arrepentimiento Minimax (Savage): Crear matriz de costo de oportunidad (Máximo de columna − Pago de celda) y elegir la alternativa cuyo máximo arrepentimiento sea menor.",
                "Criterio de Realismo (Hurwicz): Usar coeficiente α ∈ [0,1]: α·(Mejor) + (1−α)·(Peor).",
                "Probabilidades iguales (Laplace): Promediar todos los pagos de cada alternativa.",
                "Valor Esperado (VE): ∑ (Probabilidad × Pago). Solo bajo riesgo.",
                "VEIPER (Valor Esperado con Información Perfecta): ∑ (Máximo premio por estado × Probabilidad del estado). Tope máximo a pagar por un estudio de mercado.",
              ],
            },
          ],
          formulas: [
            { nombre: "Valor Esperado", expresion: "VE(Aᵢ) = ∑ⱼ P(Eⱼ) · Pago(Aᵢ, Eⱼ)" },
            { nombre: "VEIPER", expresion: "VEIPER = ∑ⱼ [ maxᵢ Pago(Aᵢ, Eⱼ) · P(Eⱼ) ]" },
            { nombre: "Hurwicz (Realismo)", expresion: "H(Aᵢ) = α · max(Aᵢ) + (1 − α) · min(Aᵢ)" },
          ],
          ejemploResuelto: {
            titulo: "Voceador de Periódicos (Págs. 225–227)",
            enunciado:
              "Un voceador compra periódicos a $20 y los vende a $25 (demanda equiprobable de 6, 7, 8, 9 o 10 periódicos, P = 0.2 cada una). Si compra de más, pierde $20 por unidad.",
            pasos: [
              "Maximin (peores por fila: 30, 10, -10, -30, -50) → Comprar 6 (pago mínimo asegurado = $30).",
              "Maximax (mejores por fila: 30, 35, 40, 45, 50) → Comprar 10 ($50).",
              "Arrepentimiento Minimax (máximo arrepentimiento: 20, 20, 40, 60, 80) → Comprar 6 o 7 ($20).",
              "Valor Esperado (filas: 30, 30, 25, 15, 0) → Comprar 6 o 7 ($30).",
              "VEIPER = (30×0.2)+(35×0.2)+(40×0.2)+(45×0.2)+(50×0.2) = 40.",
            ],
            resultado: "VE óptimo = $30; VEIPER = $40 (el valor máximo de la información perfecta sería $40 − $30 = $10 adicionales).",
          },
        },
      },
      {
        orden: 2,
        titulo: "Matriz de Comparación por Pares y Clasificación Alterna",
        resumen:
          "Priorización multicriterio sin datos objetivos mediante Matriz Tipo-L y evaluación comparativa de desempeño (+ / -).",
        simuladorTipo: "decisiones",
        simuladorPreset: "pares_proveedores",
        contenido: {
          introduccion:
            "Cuando los criterios de evaluación son cualitativos o subjetivos y no hay calificación numérica directa, la Matriz de Comparación por Pares (o binaria) compara las opciones de dos en dos para inferir su peso relativo.",
          secciones: [
            {
              titulo: "Procedimiento de Matriz Tipo-L (Págs. 229–231)",
              pasos: [
                "1. Identificar las opciones a evaluar (se recomienda no superar 10 opciones).",
                "2. Preparar tabla Tipo-L anulando autocomparaciones (diagonal) y duplicados.",
                "3. Comparar pares y asignar puntuación: 0 (sin diferencia), 1 (algo superior), 2 (bastante superior), 3 (muy superior), indicando la letra ganadora (ej. A/2).",
                "4. Sumar los puntos obtenidos por cada letra y calcular su porcentaje sobre el total.",
              ],
            },
            {
              titulo: "Evaluación de desempeño por pares y Clasificación Alterna (Págs. 232–233)",
              puntos: [
                "Método de Gary Dessler (2011): compara cada empleado contra todos los demás usando '+' (mejor que) y '-' (menor que) por cada rasgo (ej. Calidad de trabajo, Creatividad).",
                "Escala de Clasificación Alterna: ordena de mayor a menor colocando al mejor en la línea 1, al más bajo en la línea final (ej. 20), al segundo mejor en la línea 2, al segundo más bajo en la 19, y así sucesivamente.",
              ],
            },
          ],
          formulas: [
            { nombre: "Número de pares posibles", expresion: "Pares = n(n − 1) / 2" },
            { nombre: "Porcentaje de prioridad", expresion: "% Opciónᵢ = (Puntosᵢ / ∑ Puntos) × 100" },
          ],
          ejemploResuelto: {
            titulo: "Criterios de Contratación de Proveedores (Págs. 230–231)",
            enunciado:
              "Se comparan 7 criterios (A: Rendimiento, B: Capacidad técnica, C: Estado financiero, D: Calidad, E: Localización, F: Reputación, G: Precio).",
            pasos: [
              "En Tipo-L se realizan 7×6/2 = 21 comparaciones (ej. A vs B = A/2, A vs D = A/3, B vs C = C/2).",
              "Suma de puntos: A=12, C=6, F=6, E=4, G=3, B=2, D=0 (Total = 33 puntos).",
            ],
            resultado: "Prioridad: 1° A. Rendimiento (36.36%), 2° C. Estado financiero y F. Reputación (18.18% c/u), 4° E (12.12%), 5° G (9.09%), 6° B (6.06%).",
          },
        },
      },
    ],
  },
];
