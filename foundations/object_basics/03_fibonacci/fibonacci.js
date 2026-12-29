const fibonacci = function(fibNum) {
//1, 1, 2, 3, 5, 8
    if (typeof fibNum !== "number" || Number.isNaN(fibNum) || fibNum < 1) return "OOPS";

    let num1 = 1;
    let num2 = 1;

    if (fibNum === 1 || fibNum === 2) return 1;

    //fibNum = 3 or higher
    for (let i = 3; i <= fibNum; i++) {
        let sum = num1 + num2;
        num1 = num2;
        num2 = sum;
    }

    return num2;
};

// Do not edit below this line
module.exports = fibonacci;
