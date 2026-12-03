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
        //now do it all over again but also check rotated squares
        //loop through all cells and check for every cell right and under from it.
        //then use two distances to check if a square exists with a new function
        countSquares = 0;
        countSquares = 0;
        for (let y = 0; y < multiArray.length; y++) {
            for (let x = 0; x < multiArray[y].length; x++) {
                if (multiArray[y][x] === "#") {
                    for (let yy = y; yy < multiArray.length; yy++) {
                        let startX = (yy === y) ? x + 1 : x;
                        for (let xx = startX; xx < multiArray[yy].length; xx++) {
                            if (multiArray[yy][xx] === "#") {
                                let distanceX = xx - x;
                                let distanceY = yy - y;
                                if (checkSquareRotated(x, y, distanceX, distanceY)) {
                                    countSquares++;
                                }
                            }
                        }
                    }
                }
            }
        }
        console.log("antwoord2: " + countSquares);//1602 to high
    }
);

function checkSquare(x, y, distance) {
    if (y + distance >= multiArray.length) {
        return false;
    }
    return multiArray[y + distance][x] == "#" &&
        multiArray[y + distance][x + distance] == "#";
}

function checkSquareRotated(x, y, distanceX, distanceY) {
    let x3 = x - distanceY;
    let y3 = y + distanceX;
    let x4 = x + distanceX - distanceY;
    let y4 = y + distanceY + distanceX;

    // both bottom corners are inside the grid
    if (y3 >= multiArray.length || y4 >= multiArray.length || x3 < 0 || x4 < 0) {
        return false;
    }

    return multiArray[y3][x3] == "#" &&
           multiArray[y4][x4] == "#";
}