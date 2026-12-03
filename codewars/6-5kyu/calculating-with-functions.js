{
    // eslint-disable-next-line no-unused-vars
    const zero = (action) => (action ? action(0) : 0);
    const one = (action) => (action ? action(1) : 1);
    const two = (action) => (action ? action(2) : 2);
    // eslint-disable-next-line no-unused-vars
    const three = (action) => (action ? action(3) : 3);
    // eslint-disable-next-line no-unused-vars
    const four = (action) => (action ? action(4) : 4);
    // eslint-disable-next-line no-unused-vars
    const five = (action) => (action ? action(5) : 5);
    // eslint-disable-next-line no-unused-vars
    const six = (action) => (action ? action(6) : 6);
    // eslint-disable-next-line no-unused-vars
    const seven = (action) => (action ? action(7) : 7);
    // eslint-disable-next-line no-unused-vars
    const eight = (action) => (action ? action(8) : 8);
    // eslint-disable-next-line no-unused-vars
    const nine = (action) => (action ? action(9) : 9);

    const plus = (rightO) => (leftO) => leftO + rightO;
    // eslint-disable-next-line no-unused-vars
    const minus = (rightO) => (leftO) => leftO - rightO;
    // eslint-disable-next-line no-unused-vars
    const times = (rightO) => (leftO) => leftO * rightO;
    // eslint-disable-next-line no-unused-vars
    const dividedBy = (rightO) => (leftO) => Math.floor(leftO / rightO);

    console.log(one(plus(two())));
}

{
    const num = (n) => (f) => (f ? f(n) : n);

    // eslint-disable-next-line no-unused-vars
    const zero = num(0),
        one = num(1),
        two = num(2),
        // eslint-disable-next-line no-unused-vars
        three = num(3),
        // eslint-disable-next-line no-unused-vars
        four = num(4),
        // eslint-disable-next-line no-unused-vars
        five = num(5),
        // eslint-disable-next-line no-unused-vars
        six = num(6),
        // eslint-disable-next-line no-unused-vars
        seven = num(7),
        // eslint-disable-next-line no-unused-vars
        eight = num(8),
        // eslint-disable-next-line no-unused-vars
        nine = num(9);

    const plus = (a) => (b) => a + b,
        // eslint-disable-next-line no-unused-vars
        minus = (a) => (b) => b - a,
        // eslint-disable-next-line no-unused-vars
        times = (a) => (b) => a * b,
        // eslint-disable-next-line no-unused-vars
        dividedBy = (a) => (b) => Math.floor(b / a);

    console.log(one(plus(two())));
}
