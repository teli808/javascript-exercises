const sumAll = function(num1, num2) {
    // num1 = 2, num2 = 5
    // num1 = 5, num2 = 2

    if ((!Number.isInteger(num1) || !Number.isInteger(num2)) ||
    (num1 < 0 || num2 < 0)) return "ERROR";

    sum = 0;
    lowerBound = Math.min(num1, num2);
    upperBound = Math.max(num1, num2);

    while (lowerBound <= upperBound) {
        sum += lowerBound;
        lowerBound++;
    }

    return sum;
}
// Do not edit below this line
module.exports = sumAll;
