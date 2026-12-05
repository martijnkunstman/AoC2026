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
        console.log(counter);//8600 to high

        //-----part two...use the long barcode
        let barcode = array.join("");
        console.log(barcode.length);
        let found = false;
        //console.log(barcode);
        //barcode = "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r";
        for (i = 1; i < 10000; i++) {
            let checkarrays = stringToChanks(barcode, i);
            for (j = 0; j < checkarrays.length; j++) {
                checkarrays[j] = checkarrays[j].split("");
            }
            console.log(i);
            if (found) {
                console.log("found!")
                checkarrays = stringToChanks(barcode, i - 1);
                for (j = 0; j < checkarrays.length; j++) {
                    checkarrays[j] = checkarrays[j].split("");
                    checkarrays[j] = checkarrays[j].join("  ");
                }
                console.log(checkarrays);
                
                break;
                //1688 -> to high
            }

            //console.log(checkarrays);

            found = true;
            //now check every item in de array against each other
            for (j = 0; j < i; j++) {
                let temp = "";
                let breakOut = false;

                for (k = 0; k < checkarrays.length; k++) {
                    if (checkarrays[k][j] != "?" && temp == "") {
                        temp = checkarrays[k][j];
                    }
                    if (temp != "") {
                        if (temp != checkarrays[k][j] && checkarrays[k][j] != "?" && checkarrays[k][j] != undefined) {
                            //console.log(temp + "-" + checkarrays[k][j]);
                            breakOut = true;
                            found = false;
                            break;
                        }
                    }
                }

                if (breakOut) {
                    break;
                }
            }
        }
    }
    );

function stringToChanks(string, chunkSize) {
    const chunks = [];
    while (string.length > 0) {
        chunks.push(string.substring(0, chunkSize));
        string = string.substring(chunkSize, string.length);
    }
    return chunks
}

function checkThis(input) {

    // let letters = input.split("?");
    // let uniq = [...new Set(letters)].filter(item => item !== "").sort((a, b) => a.length - b.length);
    // //now i have an array of items that could go in the pattern sorted from short to long

    //check what letters are in the string to define what i can use to make a pattern...
    let valuesInString = input.split("").filter(item => item !== "?");
    valuesInString = [...new Set(valuesInString)];

    if (valuesInString.length == 0) {
        counter++;
        console.log(input + ": empty : counter: " + counter);
        return;
    }

    //console.log(valuesInString);

    let pattern = "";
    let pattern2 = "";
    let pattern3 = "";
    let pattern4 = "";
    let pattern5 = "";
    let pattern6 = "";
    let pattern7 = "";
    let pattern8 = "";


    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        if (checkIfPatternFits(input, pattern, 0)) {
            //console.log(input + " - " + pattern);
            return;
        }
    }

    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            if (checkIfPatternFits(input, pattern2, 0)) {
                //console.log(input + " - " + pattern2);
                return;
            }
        }
    }

    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                if (checkIfPatternFits(input, pattern3, 0)) {
                    //console.log(input + " - " + pattern3);
                    return;
                }
            }
        }
    }

    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    if (checkIfPatternFits(input, pattern4, 0)) {
                        //console.log(input + " - " + pattern4);
                        return;
                    }
                }
            }
        }
    }

    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    for (let i5 = 0; i5 < valuesInString.length; i5++) {
                        pattern5 = pattern4 + valuesInString[i5];
                        if (checkIfPatternFits(input, pattern5, 0)) {
                            //console.log(input + " - " + pattern5);
                            return;
                        }
                    }
                }
            }
        }
    }

    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    for (let i5 = 0; i5 < valuesInString.length; i5++) {
                        pattern5 = pattern4 + valuesInString[i5];
                        for (let i6 = 0; i6 < valuesInString.length; i6++) {
                            pattern6 = pattern5 + valuesInString[i6];
                            if (checkIfPatternFits(input, pattern6, 0)) {
                                //console.log(input + " - " + pattern6);
                                return;
                            }
                        }
                    }
                }
            }
        }
    }


    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    for (let i5 = 0; i5 < valuesInString.length; i5++) {
                        pattern5 = pattern4 + valuesInString[i5];
                        for (let i6 = 0; i6 < valuesInString.length; i6++) {
                            pattern6 = pattern5 + valuesInString[i6];
                            for (let i7 = 0; i7 < valuesInString.length; i7++) {
                                pattern7 = pattern6 + valuesInString[i7];
                                if (checkIfPatternFits(input, pattern7, 0)) {
                                    //console.log(input + " - " + pattern7);
                                    return;
                                }
                            }
                        }
                    }
                }
            }
        }
    }


    for (let i = 0; i < valuesInString.length; i++) {
        pattern = valuesInString[i];
        for (let i2 = 0; i2 < valuesInString.length; i2++) {
            pattern2 = pattern + valuesInString[i2];
            for (let i3 = 0; i3 < valuesInString.length; i3++) {
                pattern3 = pattern2 + valuesInString[i3];
                for (let i4 = 0; i4 < valuesInString.length; i4++) {
                    pattern4 = pattern3 + valuesInString[i4];
                    for (let i5 = 0; i5 < valuesInString.length; i5++) {
                        pattern5 = pattern4 + valuesInString[i5];
                        for (let i6 = 0; i6 < valuesInString.length; i6++) {
                            pattern6 = pattern5 + valuesInString[i6];
                            for (let i7 = 0; i7 < valuesInString.length; i7++) {
                                pattern7 = pattern6 + valuesInString[i7];
                                for (let i8 = 0; i8 < valuesInString.length; i8++) {
                                    pattern8 = pattern7 + valuesInString[i8];
                                    if (checkIfPatternFits(input, pattern8, 0)) {
                                        //console.log(input + " - " + pattern8);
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









    todo++;
    console.log(todo + " - " + input)




}

function checkIfPatternFits(input, pattern, show) {

    //console.log("checking: " + input + " with pattern: " + pattern);

    inputArray = input.split("");
    patternArray = pattern.split("");
    for (let i = 0; i < inputArray.length; i++) {
        if (inputArray[i] != patternArray[i % patternArray.length] && inputArray[i] != "?") {
            return false;
        }
    }
    counter = counter + pattern.length;
    console.log(input + " - " + pattern + " - counter:" + counter);
    return true;
}

// the trick is to find the pattern starting from the first charachter
// and then find the next char after that
// reduce options till you got the right solution

