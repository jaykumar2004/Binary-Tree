/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    let i = 0, j = 0;
    const n = s.length;

    for (const ch of t) {
        if (ch === s[i]) {
            i++;

            if (i === n)
                return true;

            if (j < i) {
                j = i;
                continue;
            }
        } else if (i === j) {
            j++;

            if (j === n)
                return true;

            continue;
        }

        if (ch === s[j]) {
            j++;

            if (j === n)
                return true;
        }
    }

    return false;

};