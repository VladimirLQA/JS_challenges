{
    // O(n)
    function padStart(str = '', len = 0, padChar = '') {
        if (len === 0 ||
            str.length >= len ||
            !padChar) return str;

        // IMPROVE: intermediate array
        const s = [];
        for (let i = 0; i < len; i++) { // IMPROVE: iteration on `len` instead of `len - str.length`
            s.push(padChar);
        }

        // IMPROVE: join() builds string much longer than pad needs
        return s.join('').slice(0, len - str.length) + str;
    }

    console.log(padStart('5', 3, '0')); // '005'
    console.log(padStart('hi', 5, 'xy')); // 'xyxhi'
    console.log(padStart('abc', 2, '0')); // 'abc'
}

/**
 * Optimized version O(n) tighter shape
 */
{
    function padStart(str = '', len = 0, padChar = '') {
        if (len === 0 ||
            str.length >= len ||
            !padChar) return str;

        const need = len - str.length;
        const pad = padChar
            .repeat(Math.ceil(need / padChar.length))
            .slice(0, need);

        return pad + str;
    }

    console.log(padStart('5', 3, '0')); // '005'
    console.log(padStart('hi', 5, 'xy')); // 'xyxhi'
    console.log(padStart('abc', 2, '0')); // 'abc'
}
