// eslint-disable-next-line no-unused-vars
const arr: number[] = [1, 2, 3];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type UnionFromType<T extends any[]> = T[number];

// eslint-disable-next-line no-unused-vars
type Res = UnionFromType<[1, 2, 3]>;
