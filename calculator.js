// Create a calculator

function absoluteValue(num1) {
    return Math.abs(num1);
}

function powerValue(num1, num2) {
    return Math.pow(num1, num2);
}

function squareRoot(num1) {
    return Math.sqrt(num1);
}

function maximumValue(array) {
    return Math.max(...array);
}

function minimumValue(array) {
    return Math.min(...array);
}

function genRandomNum() {
    return Math.random() * 50;
}

function roundNumber(num1) {
    return Math.round(num1 * 100)/100;
}

let randomArr = [3, 78, -12, 0.5, 27];

console.log(absoluteValue(-45.67));

console.log(powerValue(5, 3));

console.log(squareRoot(144));

console.log(maximumValue(randomArr));

console.log(minimumValue(randomArr));

console.log(genRandomNum());

console.log(roundNumber(23.67891));