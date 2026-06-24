# Refactorización y limpieza de una API REST en Node.js con Express

La empresa de fintech 'FintechX' ha identificado que su API REST construida con Node.js y Express necesita una refactorización y limpieza para mejorar su mantenibilidad y escalabilidad. La API actual maneja solicitudes de usuarios para crear, leer, actualizar y eliminar registros de productos en una base de datos en memoria. Los productos tienen atributos como nombre, precio, stock y categoría. La API debe garantizar que los nombres de los productos sean únicos y que los precios no sean negativos. Además, debe manejar correctamente los errores y proporcionar respuestas adecuadas a los clientes. La carga típica es de 1 000 solicitudes por segundo durante las horas pico.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Node.js Express Cleanup |
| **Nivel** | junior-l1 |
| **Tipo** | practical |
| **Tiempo estimado** | 4 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Obtener el proyecto base funcional enviando el Código Base a un asistente de IA, que lo analizará, corregirá errores y generará un ZIP listo para usar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Asegúrate de tener instalado para ejecutar el proyecto: Node.js 18+, npm, VS Code o similar.
- Copia todo el contenido del campo **Código Base** de este reto — incluyendo el texto de instrucciones que aparece al inicio.
- Abre un asistente de IA (Claude en claude.ai, ChatGPT o Gemini — se recomienda Claude), pega el contenido copiado en el chat y envíalo.
- El asistente analizará los archivos, corregirá errores y generará un archivo ZIP descargable. Descárgalo y extráelo en la carpeta donde quieras trabajar.
- Ejecuta `npm install && npm run build` (o `npm start`). Si no hay errores, estás listo.

**Entregable:** El proyecto compila/arranca sin errores.

<details>
<summary>Pistas de conocimiento</summary>

- Copia el Código Base completo incluyendo el texto de instrucciones al inicio — esas instrucciones le indican al asistente exactamente qué hacer con los archivos.
- Si el asistente no genera el ZIP automáticamente al terminar el análisis, escríbele: "genera el ZIP ahora".
- Si el proyecto tiene errores al arrancar, comparte el mensaje de error con el mismo asistente para que lo corrija.

</details>

### Fase 1: Revisión y comprensión del código existente

**Objetivo:** Entender la estructura y funcionalidad actual de la API.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Analiza el código fuente proporcionado para identificar las principales funcionalidades y componentes de la API.
- Documenta las principales rutas, métodos y manejo de errores presentes en el código.

**Entregable:** Documentación clara y concisa de la estructura y funcionalidad actual de la API.

<details>
<summary>Pistas de conocimiento</summary>

- Identifica las buenas prácticas y áreas de mejora en el código existente.

</details>

### Fase 2: Refactorización del código para mejorar la mantenibilidad

**Objetivo:** Refactorizar el código para seguir buenas prácticas y mejorar su mantenibilidad.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Aplica patrones de diseño y buenas prácticas de codificación para refactorizar el código.
- Organiza el código en módulos y archivos separados para mejorar la legibilidad y mantenibilidad.

**Entregable:** Código refactorizado que sigue buenas prácticas de diseño y codificación.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza patrones como MVC o MVVM para organizar el código.
- Aplica principios SOLID para mejorar la estructura del código.

</details>

### Fase 3: Implementación de validaciones y manejo de errores

**Objetivo:** Implementar validaciones y un manejo de errores más robusto en la API.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Implementa validaciones para garantizar que los nombres de los productos sean únicos y que los precios no sean negativos.
- Mejora el manejo de errores para proporcionar respuestas más informativas y útiles a los clientes.

**Entregable:** API con validaciones implementadas y manejo de errores mejorado.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza bibliotecas de validación para simplificar el proceso de validación.
- Aplica estrategias de manejo de errores como try-catch y middleware de Express.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una API REST y cómo se estructura en Node.js con Express?
- **paraQueSirve**: ¿Para qué sirven las validaciones y el manejo de errores en una API REST?
- **comoSeUsa**: ¿Cómo se aplican patrones de diseño y buenas prácticas de codificación en una API REST?
- **erroresComunes**: ¿Cuáles son los errores comunes que se pueden encontrar en una API REST y cómo se pueden prevenir?
- **queDecisionesImplica**: ¿Qué decisiones de diseño y arquitectura implica la refactorización y limpieza de una API REST?

## Criterios de Evaluacion

- Comprensión y documentación del código existente.
- Refactorización del código siguiendo buenas prácticas de diseño y codificación.
- Implementación de validaciones y manejo de errores más robusto.

---

*Reto generado automaticamente por Challenge Generator - Pragma*
