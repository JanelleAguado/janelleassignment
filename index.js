const display = document.getElementById("display");

function pressBtn(value) {
    document.getElementById("screen").value += value;
}

function clearScreen() {
    document.getElementById("screen").value = "";
}

function calculate() {
    let expression = document.getElementById("screen").value;

    try {
        document.getElementById("screen").value = eval(expression);
    } catch {
        document.getElementById("screen").value = "Error";
    }
}

