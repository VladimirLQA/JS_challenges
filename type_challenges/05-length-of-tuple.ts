// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Length<TTuple extends readonly any[]> = TTuple['length'];

// eslint-disable-next-line no-unused-vars
type NTypeof = (typeof tesla)['values']; // we have all the possible methods for an array

const tesla = ['tesla', 'model 3', 'model X'] as const;

// eslint-disable-next-line no-unused-vars
type Result = Length<typeof tesla>; // 3

const spaceX = ['Falcon 9', 'Falcon heavy', 'dragon']; // without 'as const'

// eslint-disable-next-line no-unused-vars
type Result2 = Length<typeof spaceX>; // number
