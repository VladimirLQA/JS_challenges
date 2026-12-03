// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/*
 * Complete the function that accepts a string parameter,
 * and reverses each word in the string.
 * All spaces in the string should be retained.
 * Examples
 * "This is an example!" ==> "sihT si na !elpmaxe"
 * "double  spaces"      ==> "elbuod  secaps"
 */

{
    const reverseWords = (str: string): string =>
        str
            .split(/\s+/)
            // eslint-disable-next-line unicorn/no-array-reverse
            .map((word) => [...word].reverse().join(''))
            .join(' ');

    console.log(reverseWords('a b c d'));
    console.log(reverseWords('The quick brown fox jumps over the lazy dog.'));
    console.log(reverseWords('double  spaced  words'));
}
{
    // eslint-disable-next-line unicorn/no-array-reverse
    const reverseWords = (str: string): string => str.replaceAll(/\S+/g, (match) => match.split('').reverse().join(''));

    console.log(reverseWords('a b c d'));
    console.log(reverseWords('The quick brown fox jumps over the lazy dog.'));
    console.log(reverseWords('double  spaced  words'));
}

{
    const reverseStringRecursively = (str: string): string =>
        str === '' ? '' : reverseStringRecursively(str.slice(1)) + str.charAt(0);

    console.log(reverseStringRecursively('a b c d'));
    console.log(reverseStringRecursively('The quick brown fox jumps over the lazy dog.'));
    console.log(reverseStringRecursively('double  spaced  words'));
}
