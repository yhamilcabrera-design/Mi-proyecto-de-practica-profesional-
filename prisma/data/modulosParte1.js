export const modulosParte1 = [
  {
    slug: "introduccion-io",
    orden: 1,
    titulo: "Investigación Operativa: Fundamentos",
    subtitulo: "Método científico, elementos clave y etapas de modelado",
    descripcion:
      "Comprende qué es la Investigación Operativa, sus características cuantitativas, los 3 pilares (probabilidad, optimización y simulación) y las 5 etapas para resolver problemas organizacionales.",
    icono: "🧭",
    color: "#3b82f6",
    paginasPdf: "Págs. 210–212",
    estimadoMinutos: 15,
    lecciones: [
      {
        orden: 1,
        titulo: "¿Qué es la Investigación Operativa y cómo se aplica?",
        resumen:
          "Método analítico avanzado basado en el método científico para optimizar decisiones estratégicas y operacionales.",
        simuladorTipo: null,
        simuladorPreset: null,
        contenido: {
          introduccion:
            "La Investigación Operativa (IO) es un método analítico avanzado que permite resolver problemas complejos y tomar mejores decisiones en las organizaciones mediante lógica matemática, simulación, análisis de redes, teoría de colas y teoría de juegos.",
          secciones: [
            {
              titulo: "Características principales",
              puntos: [
                "Utiliza el método científico de investigación.",
                "Inicia con la observación del problema y recolección de datos.",
                "Presenta el problema de forma cuantitativa para poder analizarlo y evaluarlo.",
                "Busca la mejor alternativa (solución óptima) para problemas organizacionales.",
                "Requiere trabajo en equipo multidisciplinario formado por expertos.",
              ],
            },
            {
              titulo: "Los 3 elementos clave de la IO",
              tarjetas: [
                {
                  nombre: "1. Probabilidad y Estadísticas",
                  detalle: "Mide el riesgo, extrae patrones de los datos y genera pronósticos confiables.",
                },
                {
                  nombre: "2. Optimización",
                  detalle: "Reduce innumerables opciones posibles a la mejor decisión bajo restricciones.",
                },
                {
                  nombre: "3. Simulación",
                  detalle: "Permite probar diferentes enfoques e ideas en un entorno controlado antes de implementar.",
                },
              ],
            },
            {
              titulo: "Las 5 etapas de la Investigación Operativa",
              pasos: [
                "1. Formular el problema: Identificar consecuencias, marco teórico, objetivos, limitaciones y recolectar datos.",
                "2. Formulación del modelo matemático: Representación abstracta de la realidad con variables y restricciones.",
                "3. Solución del modelo matemático: Asignar valores óptimos a las variables de decisión.",
                "4. Validación del modelo: Comprobar que la solución cumple los requisitos reales del problema.",
                "5. Implementar la solución: Aplicar el modelo en la organización y actualizar los procesos previos.",
              ],
            },
            {
              titulo: "Usos y limitaciones",
              puntos: [
                "Decisiones estratégicas: evaluar si reemplazar el sistema organizacional o cambiar políticas.",
                "Decisiones operacionales: organizar plantilla laboral, plan de desarrollo de productos y minimizar uso de recursos.",
                "Limitaciones: suele requerir simplificar la realidad, optimiza un solo objetivo a la vez y a veces implementar el modelo es más costoso que sus beneficios.",
              ],
            },
          ],
          formulas: [
            { nombre: "Estructura de decisión", expresion: "Optimizar Z = f(x₁, x₂, ..., xₙ) sujeto a restricciones" },
          ],
          ejemploResuelto: {
            titulo: "Enfoque de decisión en una empresa",
            enunciado:
              "Una organización necesita decidir cómo asignar su presupuesto de producción y personal entre varias líneas de producto sin exceder horas máquina.",
            pasos: [
              "Paso 1: Definir el objetivo (maximizar utilidad o minimizar costo).",
              "Paso 2: Identificar variables de decisión (unidades a fabricar de cada línea).",
              "Paso 3: Plantear restricciones cuantitativas (horas disponibles, materia prima, demanda).",
              "Paso 4: Resolver matemáticamente (ej. Método Simplex) y validar con datos históricos.",
            ],
            resultado: "Se obtiene un plan cuantitativo reproducible que reduce desperdicios y mejora la productividad.",
          },
        },
      },
    ],
  },
  {
    slug: "programacion-lineal-grafico",
    orden: 2,
    titulo: "Programación Lineal y Método Gráfico",
    subtitulo: "Modelado matemático, región factible y optimización en 2D",
    descripcion:
      "Domina la formulación de modelos lineales, el Teorema Fundamental de la PL, los tipos de soluciones y la resolución gráfica paso a paso con 6 casos del PDF.",
    icono: "📈",
    color: "#6366f1",
    paginasPdf: "Págs. 197–208",
    estimadoMinutos: 35,
    lecciones: [
      {
        orden: 1,
        titulo: "Fundamentos y Formulación de Programación Lineal",
        resumen:
          "Origen histórico (Monge, Kantoróvich, Dantzig), función objetivo, restricciones y tipos de soluciones.",
        simuladorTipo: "grafico",
        simuladorPreset: "pantalones_chaquetas",
        contenido: {
          introduccion:
            "El término 'programar' proviene del ámbito militar y significa realizar planes o propuestas de tiempo y logística. Fue impulsado por L. V. Kantoróvich (1939, Premio Nobel 1975) y consolidado por George Dantzig con el Método Simplex (1947).",
          secciones: [
            {
              titulo: "Elementos esenciales de un modelo de PL",
              puntos: [
                "Variables de decisión: incógnitas elevadas a potencia 1 (ej. x, y o x₁, x₂).",
                "Función Objetivo: expresión lineal a Maximizar o Minimizar: Z = c₁x₁ + c₂x₂ + ... + cₙxₙ.",
                "Restricciones estructurales: ecuaciones o inecuaciones lineales que limitan recursos o exigen mínimos.",
                "Restricciones de no negatividad: xᵢ ≥ 0 (no se pueden producir cantidades negativas).",
                "Región factible: conjunto de todos los puntos que satisfacen simultáneamente todas las restricciones.",
              ],
            },
            {
              titulo: "Tipos de soluciones en 2 variables",
              tarjetas: [
                { nombre: "Factible con solución única", detalle: "Un único vértice optimiza la función objetivo." },
                { nombre: "Factible con solución múltiple", detalle: "Dos vértices consecutivos dan el mismo valor óptimo y todo el segmento entre ellos es óptimo." },
                { nombre: "Factible no acotada", detalle: "La región es abierta en dirección de mejora y Z puede crecer/decrecer sin límite." },
                { nombre: "No factible", detalle: "Las restricciones son inconsistentes; la intersección es vacía." },
              ],
            },
            {
              titulo: "Teorema Fundamental de la Programación Lineal",
              puntos: [
                "Si existe una solución óptima finita en un programa lineal, esta siempre se encuentra en un punto extremo (vértice) de la región factible acotada, nunca en el interior.",
              ],
            },
          ],
          formulas: [
            { nombre: "Función Objetivo", expresion: "Max / Min Z = c₁x₁ + c₂x₂ + ... + cₙxₙ" },
            { nombre: "Restricciones", expresion: "∑ aᵢⱼ xⱼ (≤, =, ≥) bᵢ ,   xⱼ ≥ 0" },
          ],
          ejemploResuelto: {
            titulo: "Caso Pantalones y Chaquetas (Págs. 200–202)",
            enunciado:
              "Un fabricante dispone de 750 m de algodón y 1000 m de poliéster. Cada pantalón (x) usa 1 m de algodón y 2 m de poliéster (precio $50). Cada chaqueta (y) usa 1.5 m de algodón y 1 m de poliéster (precio $40).",
            pasos: [
              "1. Variables: x = pantalones, y = chaquetas.",
              "2. Función Objetivo: Maximizar F(x,y) = 50x + 40y.",
              "3. Restricciones: x + 1.5y ≤ 750 (2x + 3y ≤ 1500), 2x + y ≤ 1000, x ≥ 0, y ≥ 0.",
              "4. Vértices de la región factible: (0, 500), (500, 0) y la intersección (375, 250).",
              "5. Evaluar F(x,y): F(0,500) = $20,000; F(500,0) = $25,000; F(375,250) = $28,750.",
            ],
            resultado: "Óptimo: Fabricar 375 pantalones y 250 chaquetas para un beneficio máximo de $28,750.",
          },
        },
      },
      {
        orden: 2,
        titulo: "Casos Prácticos Resueltos del Método Gráfico",
        resumen:
          "5 problemas aplicados del PDF: pastelería, puente aéreo, helado/horchata, empresa textil y cultivos agrícolas.",
        simuladorTipo: "grafico",
        simuladorPreset: "pasteleria",
        contenido: {
          introduccion:
            "El método gráfico consta de 6 pasos: definir incógnitas, plantear función objetivo, escribir restricciones, graficar semiplanos para hallar la región factible, calcular coordenadas de los vértices y evaluar cada vértice en Z.",
          secciones: [
            {
              titulo: "Resumen de casos resueltos en el PDF (Págs. 202–208)",
              tarjetas: [
                {
                  nombre: "Pastelería (Tartas A y B)",
                  detalle: "Max 24x + 30y | Masa: x + 1.5y ≤ 300; Chocolate: 1.5x + y ≤ 300. Óptimo: 120 de A y 120 de B → Ingreso = 6,480€.",
                },
                {
                  nombre: "Puente Aéreo (Minimización)",
                  detalle: "Min 4000x + 1000y | Personas: 200x + 100y ≥ 1600; Carga: 6x + 15y ≥ 96; x ≤ 11, y ≤ 8. Óptimo: 4 tipo A y 8 tipo B → Costo = 24,000€.",
                },
                {
                  nombre: "Helado y Horchata (Restricción Entera)",
                  detalle: "Max 25x + 12y | x ≤ 15; x + y ≥ 10; x + 2y ≤ 20. El vértice continuo es (15, 2.5); al exigir enteros dentro de la región se elige (15, 2) → 399€.",
                },
                {
                  nombre: "Empresa Textil (Camisetas)",
                  detalle: "Max 5x + 4y | Algodón: 70x + 60y ≤ 4200; Poliéster: 20x + 10y ≤ 800; y ≥ 10; 2y ≥ x. Óptimo: 12 lisas y 56 estampadas → 284€.",
                },
                {
                  nombre: "Agricultor (Cultivos C1 y C2)",
                  detalle: "Max 3000x + 1500y | x + y ≥ 4; 20x + 10y ≤ 180; 100x + 300y ≤ 2400; y ≥ x. Óptimo: 6 ha de C1 y 6 ha de C2 → 27,000€.",
                },
              ],
            },
          ],
          formulas: [
            { nombre: "Intersección de rectas", expresion: "Resolver sistema 2×2 de las restricciones activas en el vértice" },
          ],
          ejemploResuelto: {
            titulo: "Caso Helado y Horchata (Págs. 205–206)",
            enunciado:
              "Una voluntaria prepara helado (1h/L, beneficio 25€, máx 15L) y horchata (2h/L, beneficio 12€). Mínimo 10L totales en máximo 20 horas.",
            pasos: [
              "Max Z = 25x + 12y sujeto a x ≤ 15, x + y ≥ 10, x + 2y ≤ 20.",
              "En el gráfico, el vértice de mayor beneficio es (15, 2.5).",
              "Como no se pueden vender 2.5 litros enteros según el enunciado, se prueban (15, 3) y (15, 2).",
              "(15, 3) viola 15 + 2(3) = 21 > 20. El punto factible es (15, 2).",
            ],
            resultado: "Preparar 15 litros de helado y 2 litros de horchata: Z = 25(15) + 12(2) = 399€.",
          },
        },
      },
    ],
  },
  {
    slug: "metodo-simplex",
    orden: 3,
    titulo: "Método Simplex, Gran M, Dos Fases y Dual",
    subtitulo: "Algoritmo iterativo tabular, variables artificiales y dualidad",
    descripcion:
      "Aprende a pasar de la forma estándar a la tabla Simplex, ejecutar Gauss-Jordan, detectar soluciones no acotadas y resolver restricciones ≥ o = con Gran M, Dos Fases y Simplex Dual.",
    icono: "🧮",
    color: "#8b5cf6",
    paginasPdf: "Págs. 98–155",
    estimadoMinutos: 45,
    lecciones: [
      {
        orden: 1,
        titulo: "Método Simplex Tradicional (Maximización y Minimización)",
        resumen:
          "Forma estándar, variables de holgura, condición de optimalidad, condición de factibilidad y operaciones Gauss-Jordan.",
        simuladorTipo: "simplex",
        simuladorPreset: "simplex_max_3x1_2x2",
        contenido: {
          introduccion:
            "El Método Simplex (George Dantzig, 1947) recorre vértices adyacentes del poliedro convexo factible mejorando Z en cada iteración hasta verificar la condición de optimalidad.",
          secciones: [
            {
              titulo: "Los 5 pasos del Método Simplex",
              pasos: [
                "1. Forma estándar: Verificar lado derecho bᵢ ≥ 0 (si es negativo, multiplicar por -1 invirtiendo ≤ ↔ ≥). Agregar holguras +Sᵢ para ≤.",
                "2. Solución básica inicial: Las variables de holgura entran a la base; las de decisión son no básicas (= 0).",
                "3. Condición de optimalidad (Variable de entrada): En Maximización entra el más negativo en fila Z (óptimo si todos ≥ 0). En Minimización entra el más positivo (óptimo si todos ≤ 0).",
                "4. Condición de factibilidad (Variable de salida): Dividir columna R entre la columna pivote (solo coeficientes > 0). Sale la fila con menor razón. Si ninguno es > 0, solución ilimitada no acotada.",
                "5. Actualizar matriz (Gauss-Jordan): Nueva Fila Pivote = Fila Pivote / Elemento Pivote. Otras filas: Nuevo = Actual - (Coef. en Columna Pivote × Nueva Fila Pivote).",
              ],
            },
            {
              titulo: "Ejemplos clave y casos especiales del PDF",
              tarjetas: [
                { nombre: "Ejemplo Base Max (Págs. 114–124)", detalle: "Max Z = 3x₁ + 2x₂ | 2x₁+5x₂≤35, 3x₁-2x₂≤18, 2x₁+4x₂≤26 → x₁=31/4, x₂=21/8, Z=57/2." },
                { nombre: "Gutchi Company (Págs. 134–137)", detalle: "Max 24x₁+22x₂+45x₃ | Piel (42), Costura (40), Acabado (45). Óptimo Z=882 (x₂=36, x₃=2). Piel y Costura escasos (holgura 0), Acabado abundante (holgura 25)." },
                { nombre: "Minimización sin artificiales (Pág. 127)", detalle: "Min Z = 3x₁ - 2x₂ | 2x₁+x₂≤18, 2x₁+3x₂≤42, 3x₁-2x₂≤5 → x₁=0, x₂=14, Z=-28." },
                { nombre: "Solución Ilimitada No Acotada (Pág. 132)", detalle: "Max 2x₁+3x₂ | -x₁+x₂≤2, x₂≤5. En Tabla 3 entra S₁ (-2), pero columna pivote tiene [0, -1], ningún valor > 0 → No acotada." },
              ],
            },
          ],
          formulas: [
            { nombre: "Nueva Fila Pivote", expresion: "Fila Pivote_nueva = Fila Pivote_actual / Elemento Pivote" },
            { nombre: "Otras Filas", expresion: "Fila_nueva = Fila_actual − (Elemento en Columna Pivote × Fila Pivote_nueva)" },
            { nombre: "Razón mínima (Salida)", expresion: "min { Rᵢ / aᵢₖ : aᵢₖ > 0 }" },
          ],
          ejemploResuelto: {
            titulo: "Gutchi Company — Análisis de Recursos (Págs. 134–137)",
            enunciado:
              "Bolsos de mano ($24), bolsos para rasuradora ($22) y mochilas ($45) consumen piel (42 pies²), costura (40 h) y acabado (45 h).",
            pasos: [
              "Tabla 1: Entra X₃ (-45), sale S₁ (42/3 = 14). Pivote = 3.",
              "Tabla 2: Z = 630. Entra X₂ (-7), sale S₂ (12 / (1/3) = 36). Pivote = 1/3.",
              "Tabla 3: Todos los costes reducidos en Z son ≥ 0: [20, 0, 0, 1, 21, 0].",
              "Solución: X₁=0, X₂=36, X₃=2, S₁=0, S₂=0, S₃=25, Z = 882.",
            ],
            resultado: "Utilidad óptima $882. Piel y Costura son recursos escasos (S=0); Acabado es abundante (sobran 25 h).",
          },
        },
      },
      {
        orden: 2,
        titulo: "Método de la M Grande (Penalización)",
        resumen:
          "Uso de variables de exceso y artificiales con penalización M para restricciones ≥ o =.",
        simuladorTipo: "simplex",
        simuladorPreset: "gran_m_dieta_pablo",
        contenido: {
          introduccion:
            "Cuando el origen (0,0) no pertenece a la región factible por tener restricciones de tipo ≥ o =, no podemos partir solo con holguras. El método de la M Grande introduce variables artificiales penalizadas.",
          secciones: [
            {
              titulo: "Reglas de conversión de restricciones",
              puntos: [
                "Restricción ≤ : se suma variable de holgura (+Sᵢ).",
                "Restricción ≥ : se resta variable de exceso (-Sᵢ) y se suma variable artificial (+Rᵢ).",
                "Restricción = : se suma variable artificial (+Rᵢ).",
                "Penalización en F.O.: -M·Rᵢ si se Maximiza; +M·Rᵢ si se Minimiza.",
                "Paso crítico inicial: Antes de iterar, eliminar las variables artificiales de la fila Z sumando/restando múltiplos de sus filas de restricción para que su coeficiente en Z sea 0.",
              ],
            },
            {
              titulo: "Ejemplos del PDF con Gran M",
              tarjetas: [
                { nombre: "Dieta de Pablo (Págs. 107–108)", detalle: "Min 4x₁ + 2x₂ (carne y papas) con ≥50g carb, ≥40g prot, ≤60g grasa → x₁=1.27, x₂=2.91, Z=$10.91." },
                { nombre: "Hospital Lomas Verdes (Págs. 109–110)", detalle: "Doña Tencha: Min 0.375x₁ + 0.5x₂ con 3 restricciones ≥ → x₁=5, x₂=2.5, Z=3.125." },
                { nombre: "Minimización 3 variables (Págs. 99–101)", detalle: "Min 3x₁ + 2x₂ + 4x₃ | 2x₁+2x₂+3x₃≥15, 2x₁+3x₂+x₃≤12 → x₁=0, x₂=3, x₃=3, Z=18." },
                { nombre: "Infactibilidad en Gran M (Pág. 106)", detalle: "Si en la tabla óptima alguna variable artificial sigue en la base con valor > 0, el problema es infactible." },
              ],
            },
          ],
          formulas: [
            { nombre: "Penalización Maximizar", expresion: "Max Z = ∑ cⱼxⱼ − M ∑ Rᵢ" },
            { nombre: "Penalización Minimizar", expresion: "Min Z = ∑ cⱼxⱼ + M ∑ Rᵢ" },
          ],
          ejemploResuelto: {
            titulo: "Dieta de Pablo: Carne con Papas (Págs. 107–108)",
            enunciado:
              "Min Z = 4x₁ + 2x₂ sujeto a 5x₁ + 15x₂ ≥ 50, 20x₁ + 5x₂ ≥ 40, 15x₁ + 2x₂ ≤ 60.",
            pasos: [
              "Forma ampliada: se restan x₃, x₄ y se suman artificiales a₁, a₂; holgura x₅.",
              "Se eliminan Ma₁ y Ma₂ de la fila Zj-Cj mediante Gauss: Zj-Cj inicial = [25M-4, 20M-2, M, M, 0, 0, 0 | 90M].",
              "Entra X₁ (25M-4 es el mayor positivo en minimización), sale a₂ (40/20 = 2).",
              "Siguiente iteración: entra X₂, sale a₁. Ambas artificiales salen de la base (a₁=0, a₂=0).",
            ],
            resultado: "Solución óptima: X₁ = 1.27 porciones de carne, X₂ = 2.91 porciones de papas, Costo mínimo Z = $10.91.",
          },
        },
      },
      {
        orden: 3,
        titulo: "Método de las Dos Fases y Método Simplex Dual",
        resumen:
          "Alternativas limpias sin manipular la constante M: Fase I/II y el criterio de factibilidad dual.",
        simuladorTipo: "simplex",
        simuladorPreset: "dos_fases_1",
        contenido: {
          introduccion:
            "Tanto el Método de las Dos Fases como el Simplex Dual evitan problemas numéricos de usar un número M arbitrariamente grande en computadoras.",
          secciones: [
            {
              titulo: "Método de las Dos Fases (Págs. 141–151)",
              pasos: [
                "Fase 1: Se crea una función auxiliar Z' = Minimizar la suma de las variables artificiales (ej. Min R₁ + R₂). Se resuelve con Simplex.",
                "Condición de paso: Si en el óptimo de Fase 1 el valor de Z' = 0, el problema es factible. Si Z' > 0, no tiene solución (infactible) y se detiene.",
                "Fase 2: Se eliminan las columnas de variables artificiales, se restaura la función objetivo original, se ponen en cero los costos reducidos de las variables básicas actuales y se continúa Simplex normal.",
              ],
            },
            {
              titulo: "Método Simplex Dual (Págs. 152–155)",
              pasos: [
                "Se usa cuando los costos reducidos ya cumplen optimalidad (solución dual factible), pero el lado derecho R tiene valores negativos (primal infactible, ej. tras multiplicar ≥ por -1).",
                "Variable que SALE: la variable básica con el lado derecho (R) más negativo.",
                "Variable que ENTRA: mínimo cociente entre el negativo del costo reducido y los coeficientes estrictamente negativos de la fila pivote: min { -(Zⱼ-Cⱼ) / aᵣⱼ : aᵣⱼ < 0 }.",
                "Se itera con Gauss-Jordan hasta que toda la columna R sea ≥ 0.",
              ],
            },
          ],
          formulas: [
            { nombre: "Fase I", expresion: "Min Z' = ∑ Rᵢ  (debe terminar en Z' = 0 para pasar a Fase II)" },
            { nombre: "Criterio entrante Simplex Dual", expresion: "min { |coste_reducido_j / a_rj| : a_rj < 0 }" },
          ],
          ejemploResuelto: {
            titulo: "Comparación Dos Fases vs Simplex Dual (Págs. 143–155)",
            enunciado:
              "Min Z = 160X₁ + 120X₂ + 280X₃ sujeto a 2X₁ + X₂ + 4X₃ ≥ 1, 2X₁ + 2X₂ + 2X₃ ≥ 3/2.",
            pasos: [
              "Por Dos Fases: se agregan exceso X₄, X₅ y artificiales X₆, X₇. En Fase I se minimiza X₆+X₇ hasta llegar a Z'=0 con X₁=1/4, X₂=1/2. En Fase II se verifica optimalidad inmediata.",
              "Por Simplex Dual: se multiplican las restricciones por -1 quedando R = [-1, -3/2] con costos reducidos [160, 120, 280] ≥ 0. Sale X₅ (-3/2), entra X₂. Luego sale X₄ (-1/4), entra X₁.",
            ],
            resultado: "Ambos métodos llegan exactamente a X₁ = 1/4, X₂ = 1/2, X₃ = 0, Z = 100.",
          },
        },
      },
    ],
  },
  {
    slug: "programacion-lineal-entera",
    orden: 4,
    titulo: "Programación Lineal Entera (ILP / MILP / BILP)",
    subtitulo: "Variables discretas, riesgos del redondeo y modelos mixtos",
    descripcion:
      "Comprende la clasificación de modelos enteros (puro, mixto y binario), por qué redondear falla y analiza los casos Boxcar y Srta. Mednick.",
    icono: "🧱",
    color: "#ec4899",
    paginasPdf: "Págs. 161–163",
    estimadoMinutos: 20,
    lecciones: [
      {
        orden: 1,
        titulo: "Clasificación ILP y Peligros del Redondeo",
        resumen:
          "Diferencias entre AILP, MILP y BILP, impacto en la función objetivo y casos aplicados.",
        simuladorTipo: "grafico",
        simuladorPreset: "boxcar",
        contenido: {
          introduccion:
            "En muchos problemas reales no es posible abrir 4.3 restaurantes ni comprar 12.7 acciones. Cuando algunas o todas las variables deben ser enteras, hablamos de Programación Lineal Entera (ILP).",
          secciones: [
            {
              titulo: "Clasificación de modelos ILP",
              tarjetas: [
                { nombre: "Completamente Entero (AILP)", detalle: "Todas las variables de decisión deben tomar valores enteros." },
                { nombre: "Entero Mixto (MILP)", detalle: "Algunas variables son enteras y otras pueden ser continuas (reales)." },
                { nombre: "Entero Binario (BILP)", detalle: "Todas las variables solo pueden tomar valores 0 o 1 (decisiones sí/no)." },
              ],
            },
            {
              titulo: "¿Por qué no redondear simplemente la solución real?",
              puntos: [
                "1. El punto redondeado puede volverse NO-FACTIBLE (violar alguna restricción).",
                "2. El punto puede ser factible, pero NO-ÓPTIMO (existe otro entero con mejor Z).",
                "3. Solo en ocasiones coincide con ser factible y óptimo.",
                "Nota fundamental: Agregar restricción de enteros restringe más el problema; por ello, en maximización el Z entero nunca será mayor que el Z real (disminuye o se mantiene igual).",
              ],
            },
          ],
          formulas: [
            { nombre: "Cota en Maximización", expresion: "Z_entero* ≤ Z_real*" },
            { nombre: "Cota en Minimización", expresion: "Z_entero* ≥ Z_real*" },
          ],
          ejemploResuelto: {
            titulo: "Problema 1: Cadena de restaurantes Boxcar (Págs. 161–162)",
            enunciado:
              "Boxcar dispone de $2.7M y 19 administradores. Suburbios (X₁): $200k, 3 admins, ganancia $1,200/sem. Centro (X₂): $600k, 1 admin, ganancia $2,000/sem (al menos 2 en centro).",
            pasos: [
              "Modelo: Max Z = 1200X₁ + 2000X₂ sujeto a 2X₁ + 6X₂ ≤ 27, 3X₁ + X₂ ≤ 19, X₂ ≥ 2, X₁,X₂ ∈ Z⁺.",
              "Solución continua (real): X₁ = 87/16 (5.4375), X₂ = 43/16 (2.6875), Z = $11,900.",
              "Si redondeamos a (6, 3): 2(6)+6(3) = 30 > 27 (¡no factible!).",
              "Evaluando puntos enteros factibles se obtiene la solución entera óptima.",
            ],
            resultado: "Solución entera: X₁ = 4 suburbios, X₂ = 3 en el centro, Ganancia = $10,800/semana. (En Problema 2 MILP Srta. Mednick: X₁ = 12 acciones enteras y X₂ = $1,044.44 en fondo mutuo).",
          },
        },
      },
    ],
  },
];
