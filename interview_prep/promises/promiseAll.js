const promiseAll = (promises) => {
    const outputs = [];
    let settledPromiseCount = 0;

    return new Promise((resolve, reject) => {
        promises.forEach(async (promise, i) => {
            try {
                // with saved order
                outputs[i] = await promise;
                settledPromiseCount++;

                if (settledPromiseCount === promises.length) {
                    resolve(outputs);
                }
            } catch (error) {
                reject(error);
            }
        });
    });
};

const arrayOfPromisesResolve = [Promise.resolve(2), Promise.resolve(8), Promise.resolve(10)];
// eslint-disable-next-line prefer-promise-reject-errors
const arrayOfPromisesReject = [Promise.resolve(2), Promise.resolve(8), Promise.reject(10)];

// eslint-disable-next-line unicorn/prefer-top-level-await
promiseAll(arrayOfPromisesResolve)
    .then((v) => console.log(v))
    .catch((error) => console.log(error));
// eslint-disable-next-line unicorn/prefer-top-level-await
promiseAll(arrayOfPromisesReject)
    .then((v) => console.log(v))
    .catch((error) => console.log(error));
