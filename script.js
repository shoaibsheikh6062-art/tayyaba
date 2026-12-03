const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

let expression = "";

// Show the expression on screen
function updateDisplay() {
    display.value = expression
        .replaceAll("*", "×")
        .replaceAll("/", "÷");
}

// Read manually typed input
display.addEventListener("input", () => {

    expression = display.value
        .replaceAll("×", "*")
        .replaceAll("÷", "/");

    // Allow only calculator characters
    expression = expression.replace(
        /[^0-9+\-*/%.() ]/g, ""
    );

    updateDisplay();
});

// Clear everything
function clearDisplay() {
    expression = "";
    updateDisplay();
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Calculate answer
function calculate() {

    if (!expression.trim()) return;

    try {

        // Check allowed mathematical characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Evaluate mathematical expression
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(
            Number(result.toPrecision(12))
        );

        updateDisplay();

    } catch (error) {

        display.value = "Invalid Calculation";
        expression = "";

    }
}

// Button functionality
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearDisplay();
            return;
        }

        if (action === "delete") {
            deleteLast();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (value === "%") {
            expression += "/100";
        } else if (value) {
            expression += value;
        }

        updateDisplay();

    });

});

// Keyboard support
document.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

    else if (event.key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }

    else if (/^[0-9+\-*/%.()]$/.test(event.key)) {
        if (document.activeElement !== display) {
            expression += event.key;
            updateDisplay();
        }
    }

});