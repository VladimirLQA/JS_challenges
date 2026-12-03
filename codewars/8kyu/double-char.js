{
    const doubleChar = (str) => str.replaceAll(/./g, (c) => c.repeat(2));

    console.log(doubleChar('Name')); // NNaammee
}
