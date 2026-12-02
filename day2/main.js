let pattern = "roygbvroygbv";
let counter = 0;
let currentLetter = "r";
fetch("input.txt")
    .then(response => response.text())
    .then(data => {
        array = data.split("");
        for (let i = 0; i < array.length; i++) {
            counter = counter + findDistance(currentLetter, array[i]);
            currentLetter = array[i];
        }
        console.log("antwoord1: " + counter);
        console.log("antwoord2: " + (array.length * 6 - 5)) ;
    });

function findDistance(currentLetter, nextLetter) {
    let temp = pattern;
    let currentIndex = temp.indexOf(currentLetter);
    let stringFromCurrentIndex = temp.substring(currentIndex + 1);
    return stringFromCurrentIndex.indexOf(nextLetter) + 1;
}