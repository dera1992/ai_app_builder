// script.js
// SimpleCalculator core logic

// Define constants for DOM elements
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

/**
 * Calculator class encapsulating calculator state and behavior.
 */
class Calculator {
  constructor() {
    // The string currently shown / being entered
    this.currentInput = '';
    // The numeric value stored when an operator is pressed
    this.previousValue = null;
    // The pending operator (+, -, *, /) or null
    this.operator = null;
    // Flag indicating the next digit press should reset the input
    this.resetNext = false;
    this.updateDisplay();
  }

  /** Append a digit (or decimal point) to the current input. */
  appendDigit(digit) {
    if (this.resetNext) {
      this.currentInput = '';
      this.resetNext = false;
    }
    // Prevent multiple leading zeros (except when "0." is being entered)
    if (digit === '0' && this.currentInput === '0') return;
    // Simple handling for decimal point – allow only one per number
    if (digit === '.' && this.currentInput.includes('.')) return;
    this.currentInput += digit;
    this.updateDisplay();
  }

  /** Store the operator and prepare for the next operand. */
  setOperator(op) {
    // If we already have a pending operation, calculate it first
    if (this.operator && !this.resetNext) {
      this.calculate();
    }
    // Store the current number as previousValue
    const value = parseFloat(this.currentInput);
    this.previousValue = isNaN(value) ? 0 : value;
    this.operator = op;
    this.resetNext = true; // next digit starts a new input
  }

  /** Perform the calculation based on stored operator and current input. */
  calculate() {
    if (!this.operator) return; // nothing to do
    const current = parseFloat(this.currentInput);
    const prev = this.previousValue !== null ? this.previousValue : 0;
    let result;
    switch (this.operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        if (current === 0) {
          throw new Error('Division by zero');
        }
        result = prev / current;
        break;
      default:
        return;
    }
    // Clean up state
    this.currentInput = String(result);
    this.previousValue = null;
    this.operator = null;
    this.resetNext = true;
    this.updateDisplay();
    return result;
  }

  /** Reset calculator to its initial state. */
  clear() {
    this.currentInput = '';
    this.previousValue = null;
    this.operator = null;
    this.resetNext = false;
    this.updateDisplay();
  }

  /** Write the current input (or result) to the display element. */
  updateDisplay() {
    // If nothing has been entered yet, show 0 for a friendly UI
    display.value = this.currentInput === '' ? '0' : this.currentInput;
  }
}

// Instantiate the calculator
const calc = new Calculator();

/**
 * Central click handler for calculator buttons.
 * @param {Event} event - Click or key event originating from a button.
 */
function handleButtonClick(event) {
  const target = event.currentTarget || event.target;
  const value = target.getAttribute('data-value');
  if (!value) return;

  if (value >= '0' && value <= '9') {
    calc.appendDigit(value);
  } else if (value === '.' ) {
    calc.appendDigit('.');
  } else if (value === '+' || value === '-' || value === '*' || value === '/') {
    calc.setOperator(value);
  } else if (value === '=') {
    try {
      calc.calculate();
    } catch (err) {
      display.value = 'Error';
      calc.resetNext = true;
    }
  } else if (value.toUpperCase() === 'C') {
    calc.clear();
  }
}

// Attach listeners to each button
buttons.forEach((button) => {
  button.addEventListener('click', handleButtonClick);
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleButtonClick(e);
    }
  });
});

// Keyboard support for the whole document
document.addEventListener('keydown', (e) => {
  const key = e.key;
  // Map keys to button values
  if (key >= '0' && key <= '9') {
    e.preventDefault();
    calc.appendDigit(key);
  } else if (key === '.' ) {
    e.preventDefault();
    calc.appendDigit('.');
  } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '×' || key === '÷') {
    // Normalize multiplication and division symbols
    const op = key === '×' ? '*' : key === '÷' ? '/' : key;
    e.preventDefault();
    calc.setOperator(op);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    try {
      calc.calculate();
    } catch (err) {
      display.value = 'Error';
      calc.resetNext = true;
    }
  } else if (key === 'Escape' || key.toLowerCase() === 'c') {
    e.preventDefault();
    calc.clear();
  }
});

// Expose Calculator globally for potential extensions
window.Calculator = Calculator;
