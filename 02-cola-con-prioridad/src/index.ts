import PriorityQueue from "./priority-queue.js";
import type { Person } from "./priority-queue.js";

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

let size = 5;

while (size--) {
    const person = pq.dequeue();
    output.push(person)
}

console.log(output);
