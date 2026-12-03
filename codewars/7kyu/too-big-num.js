{
    const certainSum = (a, b) => [a, b, a + b].every(Number.isSafeInteger) && a + b;

    console.log(certainSum(2, 2)); // 4
    console.log(certainSum(22, -3)); // 19
    console.log(certainSum(-9_007_199_254_740_900, -999)); // false
}
