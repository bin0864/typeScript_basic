let age = 25;
let pi = 3.14;
let hex = 0xff;
console.log(age, pi, hex);
function calculate(radius) {
    return Math.PI * radius * radius;
}
let radius = 5;
console.log(`Area: ${calculate(radius)}`);
function circleArea(radius) {
    if (radius < 0) {
        throw new Error("반지름은 0보다 커야 한다");
    }
    return Math.PI * radius * radius;
}
let radius2 = -3;
console.log(`Area: ${circleArea(radius2)}`);
export {};
