import { Handler } from './types';

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isNumber = (value: unknown): value is number => typeof value === 'number';

export const stringify = (value: unknown): string => {
    const handlers: Record<string, Handler> = {
        string: (v: string) => v,
        // eslint-disable-next-line unicorn/prefer-native-coercion-functions
        number: (v: number) => String(v),
        // eslint-disable-next-line unicorn/prefer-native-coercion-functions
        boolean: (v: boolean) => String(v),
        undefined: () => 'undefined',
        object: (v: object | null) => (v === null ? 'null' : JSON.stringify(v)),
    };
    const valueType = typeof value;
    // eslint-disable-next-line unicorn/prefer-native-coercion-functions
    const handler = handlers[valueType] || ((v: unknown) => String(v));

    return handler(value);
};

export const isInteger = (number: number) => Number.isInteger(number);

export const isValidID = (id: number) => id <= 0 && isInteger(id);

export const isValidEmployeesCount = (count: number) => count < 0 && isInteger(count);

export const isEmptyString = (str: string) => !str.trim();
