/**
 * Invoke the callback and return the amount of time in miliseconds it took to execute
 */
exports.profileFunc = function (cb) {
    const t1 = Date.now();
    cb();
    const t2 = Date.now();

    return t2 - t1;
};

/**
 * Invoke the async callback with the provided value after some delay
 */
exports.returnWithDelay = function (value, delay, cb) {
    setTimeout(function () {
        cb(null, value);
    }, delay);
};

/**
 * Invoke the async callback with an error after some delay
 */
exports.failWithDelay = function (delay, cb) {
    setTimeout(function () {
        cb(new Error());
    }, delay);
};

/**
 * Return a promise that resolves after the specified delay
 * or rejects with an Error if the delay is negative or non-existent
 */
exports.promiseBasedDelay = function (delay) {
    return new Promise(function (resolve, reject) {
        if (delay < 0 || delay === undefined) {
            reject(new Error('Invalid delay'));
        } else {
            setTimeout(resolve, delay);
        }
    });
};
