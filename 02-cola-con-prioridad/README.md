# 02 - Cola con Prioridad

Este proyecto contiene la implementación de una Cola de Prioridad (Priority Queue) sostenida internamente por una estructura de datos Heap (Montículo). Está implementado en TypeScript y utiliza **Vitest** para las pruebas unitarias.

## Consideraciones

- Los elementos que entran a la cola son "Personas", cada una definida con un nombre (`name`) y un nivel de prioridad (`priority` numérico).
- Se asume que una prioridad numéricamente menor indica una mayor urgencia (ej. Prioridad 1 entra antes que Prioridad 3).
- Si dos elementos comparten exactamente el mismo nivel de prioridad, se debe respetar su orden de llegada continuo (comportamiento FIFO como mecanismo de desempate).

## Solución

La solución consiste en implementar un Heap genérico personalizado desde cero para que la extracción e inserción mantengan una complejidad algorítmica de **O(log N)**.

Sin embargo, dado que los Heaps inherentemente **no** son estructuras de datos estables (no garantizan mantener el orden de inserción cuando ocurren empates entre valores), se construyó un envoltorio o wrapper (`PriorityQueue`). Al momento de encolar un elemento, este envoltorio le adjunta internamente un sello de tiempo secuencial progresivo (`arrivalTime`).

Al Heap se le inyecta una función comparadora personalizada que primero evalúa las propiedades de urgencia de ambos ítems:
- Si las prioridades son distintas, simplemente gana quien tenga el menor número (mayor prioridad).
- Si las prioridades son idénticas, el comparador utiliza el `arrivalTime` interno para decidir, forzando a que la persona que fue encolada más temprano gane el desempate.

De esta manera, se garantiza que la cola de prioridad sea estricta, justa y algorítmicamente eficiente.

## Cómo ejecutar las pruebas

Asegúrate de haber instalado las dependencias primero:
```bash
npm install
```

Para correr las pruebas, ejecuta el siguiente comando en tu terminal (estando dentro del directorio `02-cola-con-prioridad`):

```bash
npm run test
```

Si deseas ejecutar las pruebas en modo *watch* (para que se reejecuten automáticamente cada vez que guardes un archivo), puedes usar:
```bash
npx vitest
```