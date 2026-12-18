

let display = document.getElementById("display");
let firstNumber = null;
let operator = "";
let newNumber = false;


function addValue(value) {

    if (value == "+" || value == "-" ||
        value == "*" || value == "/") {

        if (display.value == "Error") {
            clearDisplay();
            return;
        }

        if (operator != "" && newNumber == false) {
            calculate();
        }

        if (display.value == "Error") {
            return;
        }

        firstNumber = Number(display.value);
        operator = value;
        newNumber = true;

    } else {

        if (newNumber || display.value == "Error") {
            display.value = "0";
            newNumber = false;
        }

        if (value == ".") {
            if (!display.value.includes(".")) {
                display.value += ".";
            }
        } else if (display.value == "0") {
            display.value = value;
        } else {
            display.value += value;
        }
    }
}


function clearDisplay() {
    display.value = "0";
    firstNumber = null;
    operator = "";
    newNumber = false;
}


function deleteNumber() {
    if (newNumber || display.value == "Error") {
        clearDisplay();
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value == "" || display.value == "-") {
        display.value = "0";
    }
}


function percentage() {
    if (display.value != "Error") {
        display.value = Number(display.value) / 100;
    }
}


function calculate() {

    if (operator == "" || newNumber) {
        return;
    }

    let secondNumber = Number(display.value);
    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber == 0) {
                clearDisplay();
                display.value = "Error";
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    display.value = Number(result.toFixed(10));
    firstNumber = null;
    operator = "";
    newNumber = true;
}

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if ("0123456789+-*/.".includes(key) && key.length == 1) {
        event.preventDefault();
        addValue(key);
    }

    else if (key == "Enter" || key == "=") {
        event.preventDefault();
        calculate();
    }

    else if (key == "Escape") {
        clearDisplay();
    }

    else if (key == "Backspace") {
        event.preventDefault();
        deleteNumber();
    }

    else if (key == "%") {
        percentage();
    }
});
