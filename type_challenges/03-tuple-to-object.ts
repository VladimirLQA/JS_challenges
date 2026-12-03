type TupleToObject<TTuple extends readonly PropertyKey[]> = {
    [TIndex in TTuple[number]]: TIndex;
};

// eslint-disable-next-line no-unused-vars
type TupleIndex = (typeof tuple)[number];
//    ^?

const tuple = ['tesla', 'model 2', 'model X', 'model Y'] as const;

// eslint-disable-next-line no-unused-vars
type TeslaModels = TupleToObject<typeof tuple>;
//    ^?
