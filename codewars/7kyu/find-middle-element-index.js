/*
 As a part of this Kata, you need to create a function that when provided
 with a triplet, returns the index of the numerical element
 that lies between the other two elements.

 The input to the function will be an array of three
 distinct numbers (Haskell: a tuple).
 */

{
    // eslint-disable-next-line unicorn/no-array-sort
    const gimme = (arr) => arr.indexOf([...arr].sort((a, b) => a - b)[1]);

    console.log(gimme([2, 3, 1])); // 0
    console.log(gimme([5, 10, 14])); // 1
}
