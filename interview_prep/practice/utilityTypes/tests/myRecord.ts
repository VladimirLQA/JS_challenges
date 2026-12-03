/* eslint-disable import/no-unresolved */
/* eslint-disable no-unused-vars */
import { MyRecord } from '../utilityTypes';

const b: MyRecord<string, string> = {
    teste: 'stirn',
    342_342: 'stirn',
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    tes: {},
};

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const a: MyRecord<number, Function> = {
    dfsdf: () => 'test',
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    2: 'string',
};

const c: MyRecord<string, number | (() => 'test') | never> = {
    test: 1,
    dream: () => 'test',
    fanta: () => {
        throw new Error();
    },
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    fail: () => 234_234,
};
