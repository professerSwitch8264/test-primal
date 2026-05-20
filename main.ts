// npx ts-node --esm main.ts 

export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    sortASC(collection_1);
    sortDESC(collection_2);
    sortASC(collection_3);

    let arr: number[] = [...collection_1, ...collection_2, ...collection_3];

    return sortASC(arr);
}

export function sortASC(arr: number[]): number[] {

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 1; j < arr.length; j++) {
            if (i >= j) continue;
            if (arr[i] >= arr[j]) {
                let temp = arr[j];
                arr[j] = arr[i];
                arr[i] = temp;
            }
        }
    }
    return arr;
}

export function sortDESC(arr: number[]): number[] {

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 1; j < arr.length; j++) {
            if (i >= j) continue;
            if (arr[i] <= arr[j]) {
                let temp = arr[j];
                arr[j] = arr[i];
                arr[i] = temp;
            }
        }
    }
    return arr;
}

console.log(merge([1, 2, 3, 4, 5], [2, 5, 4], [6, 5, 4, 1]))