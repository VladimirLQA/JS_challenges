import { makeAccountWithSelector } from './method-selector.ts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function deposit(account: any, amount: number) {
    return account('deposit')(amount);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withdraw(account: any, amount: number) {
    return account('withdraw')(amount);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getBalance(account: any) {
    return account('balance')();
}

const acc = makeAccountWithSelector(1000);
console.log(deposit(acc, 100));
console.log(withdraw(acc, 20));
console.log(getBalance(acc));
