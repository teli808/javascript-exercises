const add = function(num1, num2) {
	return num1 + num2;
};

const subtract = function(num1, num2) {
	return num1 - num2;
};

const sum = function(numArray) {
	arraySum = numArray.reduce((accumulator, currentValue) => accumulator + currentValue)
  return arraySum;
};

const multiply = function(numArray) {
  multiplyTotal = numArray.reduce((total, currNum) => total * currNum)
  return multiplyTotal;
};

const power = function(base, exponent) {
	return base ** exponent;
};

const factorial = function(num) {
  let total = 1;

	for (let i = num; i >= 1; i--) {
    total *= i;
  }

  return total;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
