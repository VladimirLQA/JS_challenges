/*
 *  Expected: 186276 part one
 *  Expected: 193050 part two
 */
function findThreeMostCommonIds(): number[] {
    const arrOfDigits = getInput().split('\n');
    const storedCount = arrOfDigits.reduce((acc: Record<number, number>, n: string) => {
        const digit = +n;
        if (acc[digit]) acc[digit] = acc[digit] + 1;
        else acc[digit] = 1;

        return acc;
    }, {});

    return Object.entries(storedCount)
        .toSorted((aTuple, bTuple) => {
            if (aTuple[1] > bTuple[1]) return 1; // Depending on sort direction you get different result
            if (aTuple[1] < bTuple[1]) return -1;
            return 0;
        })
        .slice(0, 3)
        .map(([id]) => +id);
}

function multiplyArrayValues(arr: number[]): number {
    return arr.reduce((acc, digit) => acc * digit, 1);
}

console.log(multiplyArrayValues(findThreeMostCommonIds()));

function getInput(): string {
    return `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
}
