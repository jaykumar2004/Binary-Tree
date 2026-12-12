/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let first = 0;
    let second = 0;

    for (const num of nums) {
        const value = Math.abs(num);

        if (value > first) {
            second = first;
            first = value;
        } else if (value > second) {
            second = value;
        }
    }

    return first * second * 100000;
};