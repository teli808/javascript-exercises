const repeatString = function(str, numOfTimes) {
    returnString = "";

    if (numOfTimes < 0) return "ERROR";

    for (let x = 0; x < numOfTimes; x++) {
        returnString += str;
    }

    return returnString;
};

// Do not edit below this line
module.exports = repeatString;
