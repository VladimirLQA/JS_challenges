const getMaxNumbers = (arr) =>
    arr.map(
        (item) =>
            +item
                .toString()
                .split('')
                // eslint-disable-next-line unicorn/no-array-sort
                .sort((a, b) => +b - +a)
                .join(''),
    );

console.log(getMaxNumbers([123, 902])); // [321, 920]
