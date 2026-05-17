const display = document.getElementById('display');
let expression = "";

function append(char) {
    if (expression === "0" && char !== ".") {
        expression = char;
    } else {
        expression += char;
    }
    render();
}

function clearDisplay() {
    expression = "0";
    render();
}

function deleteLast() {
    expression = expression.length > 1 ? expression.slice(0, -1) : "0";
    render();
}

function calculate() {
    try {
        // Evaluate the string as a mathematical expression
        const result = eval(expression);
        expression = Number.isFinite(result) ? result.toString() : "Error";
    } catch {
        expression = "Error";
    }
    render();
}

function render() {
    display.innerText = expression;
}