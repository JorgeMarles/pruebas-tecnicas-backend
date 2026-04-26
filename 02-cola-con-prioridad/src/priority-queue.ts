import Heap, { type ComparatorFn } from "./heap.js";

export type Person = {
    name: string;
    priority: number;
}

type PersonInfo = Person & {
    arrivalTime: number
}

const comparator: ComparatorFn<PersonInfo> = (personA, personB) => {
    if (personA.priority === personB.priority) {
        return personA.arrivalTime < personB.arrivalTime;
    }
    return personA.priority < personB.priority
}

/**
 * Implementa una Cola de prioridad de Personas
 * 
 * Esta cola de prioridad mantiene el orden de inserción para 2 elementos con la misma prioridad
 */
export default class PriorityQueue {
    private heap: Heap<PersonInfo> = new Heap<PersonInfo>(comparator);
    private time: number = 0;

    /**
     * Inserta a la cola de prioridad a una persona de tal manera que quede unicamente por detrás de 
     * aquellos con una mayor prioridad, o con una misma prioridad pero que hallan llegado antes
     * @param person 
     */
    enqueue(person: Person) {
        this.heap.push({ ...person, arrivalTime: this.time })
        ++this.time;
    }

    /**
     * Devuelve a la persona que está en la cabeza de la fila
     * @returns la información de la Persona en la cabeza de la fila, o undefined si la fila está vacía
     */
    dequeue(): Person | undefined {
        const personInfo = this.heap.pop();
        if (personInfo === undefined) return undefined;
        return {
            name: personInfo.name,
            priority: personInfo.priority
        }
    }
}