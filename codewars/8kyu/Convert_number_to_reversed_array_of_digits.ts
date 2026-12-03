function digitize(n: number): number[] {
    // eslint-disable-next-line unicorn/no-array-reverse
    return [...String(n)].map((v) => +v).reverse();
}

console.log(digitize(23_582_357));
console.log(digitize(984_764_738));
console.log(digitize(45_762_893_920));
console.log(digitize(548_702_838_394));
