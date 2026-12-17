const convertToCelsius = function(fahrenheitTemp) {
  let unroundedConversion = (fahrenheitTemp - 32) * 5/9; 

  return Math.round(unroundedConversion * 10) / 10;
};

const convertToFahrenheit = function(celsiusTemp) {
  let unroundedConversion = (celsiusTemp * 9/5 + 32);

  return Math.round(unroundedConversion * 10) / 10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
