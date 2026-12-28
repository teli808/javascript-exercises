const palindromes = function (inputString) {
    const filteredString = inputString.split('').filter(char => {
        return /[a-zA-Z0-9]/.test(char);
    }).join('');

    forwardPointer = 0;
    backPointer = filteredString.length - 1;

    while (forwardPointer <= backPointer) {
        if (filteredString.charAt(forwardPointer).toLowerCase() !== filteredString.charAt(backPointer).toLowerCase())  {
            return false;
        }
        forwardPointer++;
        backPointer--;
    }

    return true;
};

// Do not edit below this line
module.exports = palindromes;
