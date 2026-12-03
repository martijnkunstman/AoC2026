let multiArray = [];
let countSquares = 0;
fetch("input.txt")
    .then(response => response.text())
    .then(data => {
        array = data.split("\n");
        for (let i = 0; i < array.length; i++) {
            let tempArray = array[i].split("");
            multiArray.push(tempArray);
        }
        console.log(multiArray);
        //loop through every cell in the multiArray and check if it is a #.
        //if it is a # check if there are # to the right of it
        //if there is a # to the right of it, check the distance, and then check if there are cells under it that make a square...
        for (let y = 0; y < multiArray.length; y++) {
            for (let x = 0; x < multiArray[y].length; x++) {
                if (multiArray[y][x] === "#") {
                    for (let i = x + 1; i < multiArray[y].length; i++) {
                        if (multiArray[y][i] === "#") {
                            let distance = i - x;
                            if (checkSquare(x, y, distance)) {
                                console.log("x:" + x + "-y:" + y + "-d:" + distance);
                                countSquares++;
                            }
                        }
                    }
                }
            }
        }
        console.log("antwoord: " + countSquares);//318
    });

function checkSquare(x, y, distance) {
    if (y + distance >= multiArray.length) {
        return false;
    }
    return multiArray[y + distance][x] == "#" &&
        multiArray[y + distance][x + distance] == "#";
}