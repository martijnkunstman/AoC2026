let buttons = [];
let numbersMade = [];
let currentDisplay = "";
let displayNumber = "0";
fetch("input.txt")
    .then(response => response.text())
    .then(data => {
        //data = "[9] [*9] [/2] [1->9] [oct] [bksp]";
        data = "[/3] [*5] [*8] [bksp] [9] [1->9] [2] [oct] [0->3]";
        buttons = data.split(" ");
        console.log(buttons);

        //i got 9 buttons, i can press 3 times
        //check every combination and store numbers
        //brute force approach, i see in need to make this smarter and look for cycles that combinations of buttons produce

        runtests();

        numbersMade.push(0);

        let buttonsPushed = [];

        //15100418
        //29812172 -> to low
        //

        for (i = 0; i < 1000; i++) {
            //push all the buttons in the number i
            let sequence = i.toString().split("");
            let pushThese = "";
            for (j = 0; j < sequence.length; j++) {
                //if (sequence[j] == 1 || sequence[j] == 2 || sequence[j] == 3 || sequence[j] == 4 || sequence[j] == 5 || sequence[j] == 6) {
                if (sequence[j] == 1 || sequence[j] == 2 || sequence[j] == 3 || sequence[j] == 4 || sequence[j] == 5 || sequence[j] == 6 || sequence[j] == 7 || sequence[j] == 8 || sequence[j] == 9) {
                    pushThese = pushThese + "" + sequence[j];
                }
            }
            buttonsPushed.push(pushThese);
            buttonsPushed = [...new Set(buttonsPushed)];
        }
        buttonsPushed = [...new Set(buttonsPushed)];

        for (i = 0; i < buttonsPushed.length; i++) {
            let pushTheseButtons = buttonsPushed[i].split("");
            currentDisplay = 0;
            displayNumber = 0
            //console.log(pushTheseButtons);
            for (j = 0; j < pushTheseButtons.length; j++) {
                pushButton(buttons[pushTheseButtons[j] - 1])
            }
            numbersMade.push(displayNumber);

        }
        numbersMade = [...new Set(numbersMade)];
        numbersMade.sort(function (a, b) {
            return a - b;
        });
        console.log(numbersMade);
        console.log(numbersMade.reduce((a, b) => a + b, 0));//opgeteld alle nummers 17676

        //----------- part two BFS
    }
    );

function pushButton(button) {

    if (button == "[9]") { displayNumber = numberButton(displayNumber, 9) }
    if (button == "[*9]") { displayNumber = multiplyButton(displayNumber, 9) }
    if (button == "[/2]") { displayNumber = divideButton(displayNumber, 2) }
    if (button == "[1->9]") { displayNumber = replaceButton(displayNumber, 1, 9) }
    if (button == "[oct]") { displayNumber = okt(displayNumber) }
    if (button == "[bksp]") { displayNumber = bksp(displayNumber) }
    if (button == "[/3]") { displayNumber = divideButton(displayNumber, 3) }
    if (button == "[*5]") { displayNumber = multiplyButton(displayNumber, 5) }
    if (button == "[*8]") { displayNumber = multiplyButton(displayNumber, 8) }
    if (button == "[2]") { displayNumber = numberButton(displayNumber, 2) }
    if (button == "[0->3]") { displayNumber = replaceButton(displayNumber, 0, 3) }

}

function okt(value) {
    value = parseInt(value);
    let temp = value;
    let result = parseInt(value.toString(8));
    if (result < 10000) {
        return result;
    }
    else {
        return temp;
    }
}
function bksp(value) {
    let string = value.toString();
    string = string.substring(0, string.length - 1);
    if (string == "") {
        string = "0";
    }
    return parseInt(string);
}


function numberButton(value, number) {
    value = parseInt(value);
    number = parseInt(number);
    if (value == 0) {
        return number;
    }
    else {
        let temp = parseInt(value.toString() + "" + number.toString());
        if (temp < 10000) {
            return temp;
        }
        else {
            return value;
        }
    }
}

function divideButton(value, number) {
    value = parseInt(value);
    number = parseInt(number);
    return Math.floor(value / number);
}

function multiplyButton(value, number) {
    value = parseInt(value);
    number = parseInt(number);
    if (value * number < 10000) {
        return value * number;
    }
    else {
        return value;
    }
}

function replaceButton(value, number1, number2) {
    let string = value.toString();
    return parseInt(string.replaceAll(number1.toString(), number2.toString()));
}

function runtests() {
    //test-----

    console.log(okt(123) + " = 173");
    console.log(okt(173) + " = 255");
    console.log(okt("123") + " = 173");
    console.log(okt("173") + " = 255");
    console.log(bksp(123) + " = 12");
    console.log(bksp(17) + " = 1");
    console.log(bksp(2) + " = 0");
    console.log(bksp(0) + " = 0");
    console.log(bksp("123") + " = 12");
    console.log(bksp("17") + " = 1");
    console.log(bksp("2") + " = 0");
    console.log(bksp("0") + " = 0");

    console.log(divideButton(9, 2) + " = 4");
}