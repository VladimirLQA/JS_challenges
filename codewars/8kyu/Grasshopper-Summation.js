/*
 Write a program that finds the summation of every number from 1 to num.
 The number will always be a positive integer greater than 0.
 Your function only needs to return the result, what is shown between
 parentheses in the example below is how you reach that result and
 it's not part of it, see the sample tests.

 For example (Input -> Output):

 2 -> 3 (1 + 2)
 8 -> 36 (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8)
*/

{
    const summation = (num) =>
        // eslint-disable-next-line no-useless-assignment
        Array.from({ length: num }, (_, idx) => idx + 1).reduce((sum, currentNum) => (sum += currentNum), 0);

    console.log(summation(1));
    console.log(summation(2));
    console.log(summation(8));
}

{
    const summation = (num) => (num ? summation(num - 1) + num : num);

    console.log(summation(1));
    console.log(summation(2));
    console.log(summation(8));
}
