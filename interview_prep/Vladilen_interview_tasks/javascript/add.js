'use strict';

function add(a, b) {
    if (a === undefined) {
        return add;
    }

    if (b === undefined) {
        return function sum(c) {
            if (c === undefined) {
                return sum;
            }
            return a + c;
        };
    }
    return a + b;
}

console.log(add(20, 22)); // -> 42
console.log(add(20)(22)); // -> 42
console.log(add(20)()(22)); // -> 42
console.log(add(20)()()(22)); // -> 42
console.log(add(20)()()()()()()(22)); // -> 42
console.log(add()(20)(22)); // -> 42
console.log(add()()()()(20)(22)); // -> 42
console.log(add()(20)()(22)); // -> 42
console.log(add()()()()()(20)()()()(22)); // -> 42
