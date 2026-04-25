
import { describe, test, expect } from 'vitest';
import { groupAnagrams } from '../src/strings.js';

describe('groupAnagrams', () => {
    
    test('debe agrupar correctamente los anagramas de una lista', () => {
        const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
        const result = groupAnagrams(input);
        
        expect(result.length).toBe(3);
        
        expect(result).toEqual([
            ["eat", "tea", "ate"],
            ["tan", "nat"],
            ["bat"]
        ]);
    });

    test('debe agrupar correctamente palabras sin distinción de mayúscula o minúscula', () => {
        const input = ["anA", "ANA", "ana", "aNa", "AnB"]
        const result = groupAnagrams(input)

        expect(result.length).toBe(2)

        expect(result).toEqual([
            ["anA", "ANA", "ana", "aNa"],
            ["AnB"]
        ])
    });

    test('debe devolver un arreglo vacío si la entrada está vacía', () => {
        const input: string[] = [];
        const result = groupAnagrams(input);
        
        expect(result).toEqual([]);
    });

    test('debe guardar 2 veces una palabra si esta aparece 2 veces en la entrada', () => {
        const input: string[] = ["abc", "abc", "ghi", "def", "cba"]
        const result = groupAnagrams(input);

        expect(result).toEqual([
            ["abc", "abc", "cba"],
            ["ghi"],
            ["def"]
        ])
    });

    test('debe mantener el orden en el que aparecen las palabras en la entrada', () => {
        const input: string[] = ["hola","soy","marles","programando","gramandopro"]
        const result = groupAnagrams(input)

        expect(result).toEqual([
            ["hola"],
            ["soy"],
            ["marles"],
            ["programando", "gramandopro"]
        ])
    })

    test('debe colocar cada palabra en su propio grupo si no hay anagramas', () => {
        const input = ["tin", "tan", "tun"];
        const result = groupAnagrams(input);
        
        expect(result).toEqual([
            ["tin"],
            ["tan"],
            ["tun"]
        ]);
    });

});