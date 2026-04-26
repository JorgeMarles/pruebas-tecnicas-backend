export type ComparatorFn<T extends {}> = (a: T, b: T) => boolean;

/**
 * Implementación de Heap con un array
 * Expone los métodos push(x), pop() y size()
 */
export default class Heap<T extends {}> {
    private array: T[] = [];
    /**
     * Comparador para 2 elementos
     * NO USAR DIRECTAMENTE
     * llamar a this.cmp() en su lugar
     */
    private comparator: ComparatorFn<T>;

    /**
     * Crea un Heap nuevo, asignándole el comparador requerido para definir el orden del heap
     * @param cmp Comparador entre 2 elmentos `T` `a` y `b` para determinar su orden dentro del Heap, debe
     * retornar `true` si `a` debe ir antes que `b` en el orden del heap
     * 
     * IMPORTANTE: El Heap inherentemente NO garantiza mantener el orden de inserción para 2 elementos que 
     * se consideren 'iguales'. Es por esto que a la hora de implementar `cmp`, hay que tener en cuenta lo siguiente
     * 
     * Sean `a` y `b` 2 elementos de tipo `T`, se debe cumplir que:
     * 
     * `cmp(a,b) != cmp(b,a)`
     */
    constructor(cmp: ComparatorFn<T>) {
        this.comparator = cmp;
    }

    /**
     * Decorador del comparador para procesar undefined:
     * - Si `a` o ambos son undefined, devuelve false (b tiene prioridad)
     * - Si `b` es undefined, devuelve true (a tiene prioridad)
     * - De otro modo, se calcula con la función dada
     * @param a 
     * @param b 
     */
    private cmp(a: T | undefined, b: T | undefined): boolean {
        if (a === undefined) {
            return false;
        }
        if (b === undefined) {
            return true;
        }
        return this.comparator(a, b);
    }

    /**
     * Obtiene el elemento en la posición idx (1-indexado)
     * @param idx indice (1-index)
     * @returns el elemento en la posición del arreglo `[idx-1]` o `undefined`
     */
    private get(idx: number): T | undefined {
        return this.array[idx - 1];
    }

    /**
     * Modifica el elemento en la posición idx (1-indexado)
     * @param idx índice (1-index)
     * @param value el nuevo valor del elemento
     */
    private set(idx: number, value: T) {
        this.array[idx - 1] = value;
    }

    /**
     * Intercambia los elementos en las posiciones de 2 índices (1-indexado)
     * @param idxA indice (1-index)
     * @param idxB indice (1-index)
     */
    private swap(idxA: number, idxB: number) {
        const temp = this.get(idxA)!;
        this.set(idxA, this.get(idxB)!);
        this.set(idxB, temp);
    }

    /**
     * Devuelve el tamaño actual del Heap
     * @returns tamaño actual del heap
     */
    size(): number {
        return this.array.length;
    }

    /**
     * Inserta un elemento dentro del Heap de manera ordenada
     * @param el 
     */
    push(el: T) {
        if(el === undefined) {
            throw Error("Cant push an undefined value");
        }

        let index = this.array.push(el);

        while (index !== 1) {
            //Obtengo el índice del padre
            const parentIndex = index >> 1;
            //Si yo debo ir antes que mi padre, intercambio
            if (this.cmp(this.get(index), this.get(parentIndex))) {
                this.swap(index, parentIndex);
            } else {
                break;
            }
            index = parentIndex;
        }        
    }

    /**
     * Elimina y retorna el elemento con mayor valor en el Heap según `cmp`
     * @returns El elemento con mayor valor en el Heap, o `undefined` si el Heap está vacío
     */
    pop(): T | undefined {
        if (this.array.length === 0) return undefined;

        this.swap(1, this.array.length);
        const data = this.array.pop()

        let index = 1;

        while (index !== this.array.length) {
            const leftChildIndex = index << 1;
            const rightChildIndex = leftChildIndex + 1;

            const leftChild: T | undefined = this.get(leftChildIndex);
            const rightChild: T | undefined = this.get(rightChildIndex);

            if (leftChild === undefined && rightChild === undefined) {
                //No tengo hijos, break;
                break;
            }

            if (this.cmp(leftChild, rightChild)) {
                //Si no tengo hijo derecho o mi hijo izquierdo es mejor, me voy por el izquierdo
                const result = this.tryGoLeft(index);
                //Si no pude bajar, paro
                if (!result) {
                    break;
                }
                index = leftChildIndex;
            } else {
                //Si no tengo hijo izquierdo o mi hijo derecho es mejor, me voy por el derecho
                const result = this.tryGoRight(index);
                //Si no pude bajar, paro
                if (!result) {
                    break;
                }
                index = rightChildIndex;
            }

        }

        return data;
    }

    /**
     * Intenta bajar al hijo izquierdo (index * 2) aplicando la siguiente lógica
     * si cmp(hijo izquierdo, index), intercambio index con hijo izquierdo y retorno true
     * de otro modo, retorno false
     * @param index Indice
     */
    private tryGoLeft(index: number): boolean {
        const leftChildIndex = index << 1;
        const leftChild = this.get(leftChildIndex);
        const result = this.cmp(leftChild, this.get(index));
        if (result) {
            this.swap(index, leftChildIndex);
        }
        return result;
    }

    /**
     * Intenta bajar al hijo derecho (index * 2 + 1) aplicando la siguiente lógica
     * si cmp(hijo derecho, index), intercambio index con hijo derecho y retorno true
     * de otro modo, retorno false
     * @param index Indice
     */
    private tryGoRight(index: number): boolean {
        const rightChildIndex = (index << 1) + 1;
        const rightChild = this.get(rightChildIndex);
        const result = this.cmp(rightChild, this.get(index));
        if (result) {
            this.swap(index, rightChildIndex);
        }
        return result;
    }
}