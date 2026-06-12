

let numA = '';
let numB = '';
let operator = null;
const MAX_CHAR = 10;

//Math Operation
function add(a, b){
    return a + b;
}
function subtract(a, b){
    return a - b;
}
function multiply(a, b){
    return a * b;
}
function divide(a, b){
    if (b === 0){
        return 'Thats not happening buddy!👀';
    }
    return a / b;
}
function modulo(a, b){
    return a % b;
}

function operate(numA, numB, operator){
    switch(operator){
        case('+'):
            return add(numA, numB);
        case('-'):
            return subtract(numA, numB);
        case('*'):
            return multiply(numA, numB);
        case('/'):
            return divide(numA, numB);
        case('%'):
            return modulo(numA, numB);
    }
}

function updateDisplay(){
    document.getElementById('display-current').textContent =  (numB !== '') ? numB : numA || 0;
    const simbolOperator = (operator !== null) ? operator : '';
    document.getElementById('display-formula').textContent =  numA + simbolOperator + numB;
}

function clearDisplay(){
    numA = '';
    numB = '';
    operator = null;
    updateDisplay();
}

const keypad = document.getElementById('keypad');

function appendNumber(number){
    if (operator === null) {
        if (numA.length >= MAX_CHAR) return;
        numA += number;
    } else {
        if (numB.length >= MAX_CHAR) return;
        numB += number;
    }
    updateDisplay();
}

function backspace(){
    if (numB !== '') {
        numB = numB.slice(0, -1);
    } else if (operator !== null) {
        operator = null;
    } else if (numA !== '') {
        numA = numA.slice(0, -1);
    }
    updateDisplay();
}

keypad.addEventListener('click', function(event){
    const target = event.target;
    if (target.tagName !== 'BUTTON') return;

    if (target.id === 'number') {
        appendNumber(target.textContent);
    }
    else if (target.id === 'dot') {
        if (operator === null) {
            if (!numA.includes('.')) {
                numA = (numA === '') ? '0.' : numA + '.';
            }
        }   
            else {
            if (!numB.includes('.')) {
                numB = (numB === '') ? '0.' : numB + '.';
            }
        }
        updateDisplay();
    }
    else if (target.id === 'operator') {
        const val = target.textContent;
        if (val === '=') {
            if (numA !== '' && numB !== '' && operator !== null) {
                const result = operate(parseFloat(numA), parseFloat(numB), operator);
                numA = String(result);
                numB = '';
                operator = null;
                updateDisplay();
            }
        } 
            else {
            operatorBaru = val === '÷' ? '/' : val;
                if (numA !== '' && numB !== '' && operator !== null){
                const result = operate(parseFloat(numA), parseFloat(numB), operator);
                numA = String(result);
                numB = '';
                }
            operator = operatorBaru
            updateDisplay();
            }
    }
    else if (target.id === 'support') {
        if (target.classList.contains('clear')) {
            clearDisplay();
        } else if (target.classList.contains('backspace')) {
            backspace();
        }
    }
});

