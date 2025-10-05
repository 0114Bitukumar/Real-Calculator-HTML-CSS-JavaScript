const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentExpression = '';

// Update display
function updateDisplay() {
    display.value = currentExpression || '0';
}

// Calculate
function calculate() {
    try {
        // Safe eval
        const result = Function('"use strict";return (' + currentExpression + ')')();
        currentExpression = result.toString();
        updateDisplay();
    } catch {
        display.value = 'Error';
        currentExpression = '';
    }
}

// Percent
function calculatePercent() {
    try {
        const result = Function('"use strict";return (' + currentExpression + ')')() / 100;
        currentExpression = result.toString();
        updateDisplay();
    } catch {
        display.value = 'Error';
        currentExpression = '';
    }
}

// Button clicks
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const value = btn.textContent;

        if(action === 'clear') currentExpression = '';
        else if(action === 'delete') currentExpression = currentExpression.slice(0, -1);
        else if(action === 'equals') calculate();
        else if(action === 'percent') calculatePercent();
        else currentExpression += value;

        updateDisplay();
    });
});

// Keyboard input (numbers & operators only)
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if((key >= '0' && key <= '9') || key === '.') currentExpression += key;
    else if(['+', '-', '*', '/'].includes(key)) currentExpression += key;
    else if(key === 'Enter') calculate();
    else if(key === 'Backspace') currentExpression = currentExpression.slice(0, -1);
    else if(key === 'Escape') currentExpression = '';

    updateDisplay();
});