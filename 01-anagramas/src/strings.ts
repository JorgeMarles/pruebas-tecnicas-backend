
/**
 * Agrupa la lista de strings por aquellos que son anagramas entre sí
 * 
 * Se considera que 2 strings A y B son anagramas si los caracteres de B pueden reorganizarse
 * sin añadir o quitar caracteres para convertirse en un string igual a A. No se distinguirá de 
 * mayúsculas o minúsculas para este concepto de anagrama.
 * 
 * Para agrupar se utiliza como clave el string ordenado alfabéticamente
 * @param wordList La lista de strings, los strings deben componerse únicamente de caracteres
 * correspondientes a las letras del alfabeto inglés [a-zA-Z], sin variaciones de Unicode.
 * @returns Una lista de strings con los strings agrupados entre aquellos que son anagramas entre sí,
 * Se devuelven en el orden en que aparecen en `wordList`
 */
export function groupAnagrams(wordList: string[]): string[][] {
    const wordGroups: Map<string, string[]> = new Map();

    for(const word of wordList) {
        const key = getAggregationKey(word);
        if(!wordGroups.has(key)){
            wordGroups.set(key, [])
        }

        wordGroups.get(key)!.push(word);
    }

    return wordGroups.values().toArray()
}

/**
 * Obtiene la llave de agrupación para un string, la cual es el string con sus caracteres 
 * ordenados alfabéticamente
 * @param word string requerido para obtener su llave de agrupacion
 * @returns un string con los caracteres de `word` ordenados alfabéticamente
 */
export function getAggregationKey(word: string): string {
    const charArray: string[] = stringToCharList(word);

    charArray.sort();

    return charArray.join("")
}

/**
 * Convierte un string en una lista de los caracteres que lo componen
 * 
 * @param word string, se requiere que los caracteres que componen este string 
 * sean letras del alfabeto inglés.
 * @returns una lista de strings de lenght 1 de los caracteres que componen a `word`
 */
export function stringToCharList(word: string): string[] {
    const charArray: string[] = Array.from({length: word.length})

    for(let i = 0; i < word.length; ++i){
        charArray[i] = word.charAt(i).toLowerCase();
    }

    return charArray;
}
