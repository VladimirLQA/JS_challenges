/*
 Given a string str, reverse it and omit all non-alphabetic characters.
 Example
  For str = "krishan", the output should be "nahsirk".
  For str = "ultr53o?n", the output should be "nortlu".
*/
{
    const reverseLetter = (str) =>
        [...str]
            // eslint-disable-next-line unicorn/no-array-reverse
            .reverse()
            .filter((char) => /[a-z]/gi.test(char))
            .join('');

    console.log(reverseLetter('ultr53o?n'));
}

{
    // eslint-disable-next-line unicorn/no-array-reverse
    const reverseLetter = (str) => str.match(/[a-z]/gi).reverse().join('');
    console.log(reverseLetter('ultr53o?n'));
}
