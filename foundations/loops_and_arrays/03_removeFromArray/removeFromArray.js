const removeFromArray = function(givenArray, ...args) {

    givenArray = arguments[0];
    
    return givenArray.filter(item => !args.includes(item));
};

// Do not edit below this line
module.exports = removeFromArray;
