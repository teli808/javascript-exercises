const findTheOldest = function(people) {
    const oldestPerson = people.reduce((oldestPerson, currPerson) => {
        let currPersonAge = checkAge(currPerson.yearOfBirth, currPerson.yearOfDeath);
        let oldestPersonAge = checkAge(oldestPerson.yearOfBirth, oldestPerson.yearOfDeath);

        return currPersonAge > oldestPersonAge ? currPerson : oldestPerson;
    })

    return oldestPerson;
};

function checkAge(birthYear, deathYear) {
    if (!deathYear) {
        deathYear = new Date().getFullYear();
    }
    return deathYear - birthYear;
}

// Do not edit below this line
module.exports = findTheOldest;
