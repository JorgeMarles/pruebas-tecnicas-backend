import { describe, expect, test } from "vitest"
import type { Person } from "../src/priority-queue.js"
import PriorityQueue from "../src/priority-queue.js"


describe('priority queue', () => {
    test('should order people by lowest priority and oldest insertion time', () => {
        const input: Person[] = [
            { name: "Alice", priority: 3 },
            { name: "Bob", priority: 2 },
            { name: "Charlie", priority: 1 },
            { name: "Dave", priority: 2 }
        ]

        const pq: PriorityQueue = new PriorityQueue();

        for (const person of input) {
            pq.enqueue(person);
        }

        const output: (Person | undefined)[] = [];
        const size = input.length;

        for (let _ = 0; _ < size; ++_) {
            const person = pq.dequeue();
            output.push(person)
        }

        expect(output).toEqual([
            { name: 'Charlie', priority: 1 },
            { name: 'Bob', priority: 2 },
            { name: 'Dave', priority: 2 },
            { name: 'Alice', priority: 3 },
        ])
    })

    test('should return undefined when empty', () => {
        const pq = new PriorityQueue();
        expect(pq.dequeue()).toBeUndefined()
    })

    test('should behave exactly like a regular queue when all people have the same priority', () => {
        const pq: PriorityQueue = new PriorityQueue();
        const input: Person[] = [
            { name: "Alice", priority: 1 },
            { name: "Bob", priority: 1 },
            { name: "Charlie", priority: 1 },
            { name: "Dave", priority: 1 },
            { name: "Eve", priority: 1 }
        ];

        for (const person of input) {
            pq.enqueue(person);
        }

        const output: (Person | undefined)[] = [];
        for (let _ = 0; _ < input.length; ++_) {
            const person = pq.dequeue();
            output.push(person);
        }

        expect(output).toEqual(input);
    });

    test('should completely ignore insertion order if all priorities are strictly different', () => {
        const pq: PriorityQueue = new PriorityQueue();

        pq.enqueue({ name: "Bob", priority: 2 });
        pq.enqueue({ name: "Alice", priority: 10 });
        pq.enqueue({ name: "Charlie", priority: 1 });
        pq.enqueue({ name: "Dave", priority: 5 });

        const output: (Person | undefined)[] = [];
        for (let _ = 0; _ < 4; ++_) {
            const person = pq.dequeue();
            output.push({ name: person!.name, priority: person!.priority });
        }

        expect(output).toEqual([
            { name: "Charlie", priority: 1 },
            { name: "Bob", priority: 2 },
            { name: "Dave", priority: 5 },
            { name: "Alice", priority: 10 }
        ]);
    });

    test('should maintain order during interleaved enqueue and dequeue operations', () => {
        const pq = new PriorityQueue();

        pq.enqueue({ name: "Persona A", priority: 3 });
        pq.enqueue({ name: "Persona B", priority: 1 });

        expect(pq.dequeue()).toEqual({ name: "Persona B", priority: 1 });

        pq.enqueue({ name: "Persona C", priority: 3 });
        pq.enqueue({ name: "Persona D", priority: 2 });

        expect(pq.dequeue()).toEqual({ name: "Persona D", priority: 2 });

        expect(pq.dequeue()).toEqual({ name: "Persona A", priority: 3 });

        expect(pq.dequeue()).toEqual({ name: "Persona C", priority: 3 });

        expect(pq.dequeue()).toBeUndefined();
    });
})