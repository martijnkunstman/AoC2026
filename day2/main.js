let pattern = "roygbvroygbv";
let counter = 0;
let counter2 = 0;
let currentLetter = "r";
fetch("input.txt")
    .then(response => response.text())
    .then(data => {
        //data = "roygbvroygbvroygbv";
        array = data.split("");
        console.log(array);
        for (let i = 0; i < array.length; i++) {
            counter = counter + findDistance(currentLetter, array[i]);
            currentLetter = array[i];
        }
        console.log(counter);
        //--
        counter2 = data.split("r").length - 1;
        counter2 = counter2 + data.split("o").length - 1;
        counter2 = counter2 + data.split("y").length - 1;
        counter2 = counter2 + data.split("g").length - 1;
        counter2 = counter2 + data.split("b").length - 1;
        counter2 = counter2 + data.split("v").length - 1;
        console.log(counter2*6-5);
        //--
        console.log(array.length*6-5);
    });

function findDistance(currentLetter, nextLetter) {
    let temp = pattern;
    let currentIndexPosition = temp.indexOf(currentLetter);
    let stringFromCurrentIndexPosition = temp.substring(currentIndexPosition+1);
    return stringFromCurrentIndexPosition.indexOf(nextLetter) + 1;
}