// type First<TArray extends any[]> = TArray[0] extends undefined ? never: TArray[0];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type First<TArray extends any[]> = TArray extends [infer TFirst, ...any[]] ? TFirst : never;

// eslint-disable-next-line no-unused-vars
type Result = First<[1, 2, 3]>; // 1
// eslint-disable-next-line no-unused-vars
type Result2 = First<[() => 123, { a: string }]>; // () => 123
// eslint-disable-next-line no-unused-vars
type Result3 = First<[]>; // never
// eslint-disable-next-line no-unused-vars
type Result4 = First<[undefined]>; // undefined

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
// eslint-disable-next-line no-unused-vars
type ResultError = First<'dfsdf'>; // Type 'string' does not satisfy the constraint 'any[]'
