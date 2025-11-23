const display = document.getElementById("display");
let num1 = "";
let operator = "";
let num2 = "";
let isResultDisplay = false;

function inputDigit(digit){
    if(isResultDisplay){
        num1 = digit;
        display.value += digit;
        isResultDisplay = false;
        return;
    }

    num1 += digit;
    display.value += digit;
}

function inputOperator(op){
    if(num1 === ""){
        operator = op;
        display.value += op;
        return;
    }
    if(num2 === ""){
        num2 = num1;
        operator = op;
        display.value += op;
        num1 = "";
        return;        
    }
    if(num1 !== ""){
        calculate();
    }
    num2 = num1;
    console.log("num2",num2)
    operator = op;
    display.value += op;
    num1 = "";
}

function clearDisplay(){
    display.value = "";
    num1 = "";
    num2 = "";
    operator = "";
}

function add(a, b){
    return a + b;
}

function substract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    if(b === 0) return "#DIV/0";
    return a / b;
}

function calculate(){
    if(num1 === "" || operator === "" || num2 === "") return;

    let x = Number(num2);
    let y = Number(num1);
    let result = 0;

    switch(operator){
        case "+": 
            result = add(x, y);
            break;
        case "-":
            result = substract(x, y);
            break;  
        case "*":
            result = multiply(x, y);
            break;   
        case "/":
            result = divide(x, y);
            break;             
    }
    display.value = result;
    num1 = result.toString();
    num2 = "";
    operator = "";
    isResultDisplay = true;
}




