# 01 - Anagramas

Este proyecto contiene la lógica para agrupar listas de palabras en anagramas. Está implementado en TypeScript y utiliza **Vitest** para las pruebas unitarias.

## Consideraciones

- Se considera que los strings solo se compondrán de caracteres correspondientes a las letras del alfabeto inglés [A-Za-z]
- Se considera que 2 strings son anagramas si contienen las mismas letras en diferente orden, sin distinción de mayúsculas o minúsculas.

## Solución

La idea de solcuión propuesta consiste en la propiedad de que 2 strings son anagramas si contienen los mismos caracteres en órdenes distintos, por lo que la manera más facil para verificar lo anterior es ordenando cada string y agrupándolos por sus versiones ordenadas.

Teniendo esto en cuenta, la clave o `key` de agregación de una palabra S es la misma palabra S pero con sus caracteres ordenados alfabéticamente. Para el ordenamiento alfabético tomamos la propiedad de que las letras del alfabeto aparecen en el ASCII, por lo que convirtiendo el string en un arreglo de sus caracteres minúsculos, y ordenándolo se obtiene el string con sus caracteres ordenados alfabéticamente.

Este key se utiliza en un `Map<string,string[]>` en donde se añaden los strings según la key a la que pertenezcan. Dado que esta estructura mantiene el orden de inserción, las palabras se retornan en el orden en el que su key apareció por primera vez.

## Cómo ejecutar las pruebas

Asegúrate de haber instalado las dependencias primero:
```bash
npm install
```

Para correr las pruebas, ejecuta el siguiente comando en tu terminal (estando dentro del directorio `01-anagramas`):

```bash
npm run test
```

Si deseas ejecutar las pruebas en modo *watch* (para que se reejecuten automáticamente cada vez que guardes un archivo), puedes usar:
```bash
npx vitest
```