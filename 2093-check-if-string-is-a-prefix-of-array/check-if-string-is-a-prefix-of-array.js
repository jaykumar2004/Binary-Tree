/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let idx = 0;                
    for (const str of words) {
        if (idx === s.length) return true;
        const n = str.length;
        if (str !== s.substring(idx, idx + n)) return false;
        idx += n;
    }
    return idx === s.length;   
};



