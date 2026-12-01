let resultArray = [];
let resultArray2 = [];

fetch("input.txt")//load input.txt
    .then(response => response.text())
    .then(data => {
        //convert string into array
        array = data.split("\n");
        //convert text to numbers
        for (a = 0; a < array.length; a++) {
            array[a] = parseInt(array[a])
        }
        //check if result is what i want
        console.log(array);
        //convert to object!!!
        object = {};
        for (a = 0; a < array.length; a++) {
            if (object[array[a]] == null) {
                object[array[a]] = 1;
            }
            else {
                object[array[a]] = object[array[a]] + 1;
                //put the answer that occurs most (6 times) in an array so i can use it later
                if (object[array[a]] == 6) {
                    resultArray.push(array[a]);
                }
            }
        }
        for (const [key, value] of Object.entries(object)) {
            console.log(key, value);
            if (value == 2 || value == 1) {
                resultArray2.push(parseInt(key));
            }
        }
        console.log(object);//i observe 6 is the number that is the most and occurs 3 times
        console.log(resultArray);
        console.log("answer_part_1:" + resultArray[0] * resultArray[1] * resultArray[2]);
        console.log(resultArray2);
        console.log("answer_part_2:" + resultArray2[0] * resultArray2[1] * resultArray2[2]);
    });