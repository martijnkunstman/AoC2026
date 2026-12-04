let counter = 0;
let todo = 0;
let values = ["r", "o", "y", "g", "b", "v"];
fetch("input.txt")
    .then(response => response.text())
    .then(data => {
        array = data.split("\r\n");
        for (let i = 0; i < array.length; i++) {
            checkThis(array[i]);
        }
    }
    );

function checkThis(input) {
    let extra = 0;
    let show = 0;
    if (input == "???r???b")
    {
        extra = 1;
        show = 1;
    }


    // let letters = input.split("?");
    // let uniq = [...new Set(letters)].filter(item => item !== "").sort((a, b) => a.length - b.length);
    // //now i have an array of items that could go in the pattern sorted from short to long

    //check what letters are in the string to define what i can use to make a pattern...
    let valuesInString = input.split("").filter(item => item !== "?");
    valuesInString = [...new Set(valuesInString)];

    if (extra == 1) {
            console.log(valuesInString);
        }

    if (valuesInString.length == 0) {
        if (extra == 1) {
            console.log(input + ": empty");
        }
        counter++;
        return;
    }

    for (let i1 = 0; i1 < valuesInString.length; i1++) {
        let pattern1 = valuesInString[i1];
        let pattern2;
        let pattern3;
        let pattern4;
        let pattern5;
        let pattern6;
        let pattern7;
        let pattern8;
        if (checkIfPatternFits(input, pattern1, show)) {
            if (extra == 1) {
                console.log(input + ": " + pattern1);
            }
            counter = counter + 1;
            return;
        }
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern1 + valuesInString[i2];
            if (checkIfPatternFits(input, pattern2, show)) {
                if (extra == 1) {
                    console.log(input + ": " + pattern2);
                }
                counter = counter + 2;
                return;
            }
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                if (checkIfPatternFits(input, pattern3, show)) {
                    if (extra == 1) {
                        console.log(input + ": " + pattern3);
                    }
                    counter = counter + 3;
                    return;
                }
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    if (checkIfPatternFits(input, pattern4, show)) {
                        if (extra == 1) {
                            console.log(input + ": " + pattern4);
                        }
                        counter = counter + 4;
                        return;
                    }

                    for (let i5 = 0; i5 < valuesInString.length; i5++) {
                        pattern5 = pattern4 + valuesInString[i5];
                        if (checkIfPatternFits(input, pattern5, show)) {
                            if (extra == 1) {
                                console.log(input + ": " + pattern5);
                            }
                            counter = counter + 5;
                            return;
                        }
                        for (let i6 = 0; i6 < valuesInString.length; i6++) {
                            pattern6 = pattern5 + valuesInString[i6];
                            if (checkIfPatternFits(input, pattern6, show)) {
                                if (extra == 1) {
                                    console.log(input + ": " + pattern6);
                                }
                                counter = counter + 6;
                                return;
                            }
                            ////-----
                            for (let i7 = 0; i7 < valuesInString.length; i7++) {
                                pattern7 = pattern6 + valuesInString[i7];
                                if (checkIfPatternFits(input, pattern7, show)) {
                                    if (extra == 1) {
                                        console.log(input + ": " + pattern7);
                                    }
                                    counter = counter + 7;
                                    return;
                                }
                                for (let i8 = 0; i8 < valuesInString.length; i8++) {
                                    pattern8 = pattern7 + valuesInString[i8];
                                    if (checkIfPatternFits(input, pattern8, show)) {
                                        if (extra == 1) {
                                            console.log(input + ": " + pattern8);
                                        }
                                        counter = counter + 8;
                                        return;
                                    }
                                }
                            }
                        }
                    }
                }
            }

        }
    }
}

function checkIfPatternFits(input, pattern, show) {
    if (show == 1) {
        console.log("checking: " + input + " with pattern: " + pattern);
    }
    inputArray = input.split("");
    patternArray = pattern.split("");
    for (let i = 0; i < inputArray.length; i++) {
        if (inputArray[i] != patternArray[i % patternArray.length] && inputArray[i] != "?") {
            return false;
        }
    }
    return true;
}

// the trick is to find the pattern starting from the first charachter
// and then find the next char after that
// reduce options till you got the right solution

