import { describe, expect, test } from 'vitest';
import Heap from "../src/heap.js";

describe('heap functionality', () => {
    test('should order with comparator function', () => {
        const input = [1, 9, 3, 5, 6, 4, 0];
        const heap: Heap<number> = new Heap((a, b) => a > b);
        for (const x of input) {
            heap.push(x);
        }
        const lenght = heap.size();
        expect(lenght).toBe(7);

        const output = [];
        while (heap.size()) {
            const a: number | undefined = heap.pop();
            expect(a).toBeDefined();
            output.push(a);
        }

        expect(output).toEqual([9, 6, 5, 4, 3, 1, 0]);
    });

    test('should return undefined when popped over an empty heap', () => {
        const heap: Heap<number> = new Heap((a, b) => a > b);
        const result = heap.pop();
        expect(result).toBeUndefined()
    })

    test('should sort a random array correctly', () => {
        const randomArray = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10000));

        const heap = new Heap<number>((a, b) => a > b);
        for (const x of randomArray) {
            heap.push(x);
        }

        expect(heap.size()).toBe(randomArray.length);

        const output = [];
        while (heap.size()) {
            output.push(heap.pop());
        }

        const expected = randomArray.sort((a, b) => b - a);

        expect(output).toEqual(expected);
    });

    test('should work correctly with custom objects and comparators', () => {
        type Person = { name: string, age: number };
        const input: Person[] = [
            { name: "Alice", age: 30 },
            { name: "Bob", age: 20 },
            { name: "Charlie", age: 40 }
        ];

        const heap = new Heap<Person>((a, b) => a.age > b.age);
        for (const x of input) {
            heap.push(x);
        }

        expect(heap.pop()?.name).toBe("Charlie"); // 40
        expect(heap.pop()?.name).toBe("Alice"); // 30
        expect(heap.pop()?.name).toBe("Bob"); // 20
    });

    test('should maintain heap property during interleaved push and pop operations', () => {
        const heap = new Heap<number>((a, b) => a > b);

        heap.push(10);
        heap.push(20);

        expect(heap.pop()).toBe(20);

        heap.push(5);
        heap.push(30); // Tope 30

        expect(heap.pop()).toBe(30);
        expect(heap.pop()).toBe(10);
        expect(heap.pop()).toBe(5);
        expect(heap.pop()).toBeUndefined();
    });

    test('size should independently track size correctly after operations', () => {
        const heap = new Heap<number>((a, b) => a > b);

        expect(heap.size()).toBe(0);
        heap.push(1);
        expect(heap.size()).toBe(1);
        heap.pop();
        expect(heap.size()).toBe(0);

        for (let i = 0; i < 50; i++) heap.push(i);
        expect(heap.size()).toBe(50);
    });

});