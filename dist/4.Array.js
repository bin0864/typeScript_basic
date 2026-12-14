let scores = [90, 85, 88];
let fruits = ["apple", "banana", "cherry"];
console.log(scores[1]);
console.log(fruits.length);
function calculateAverage(scores) {
    let total = scores.reduce((sum, scores) => sum + scores, 0);
    const result = total / scores.length;
    return Number(result.toFixed(2));
}
let marks = [75, 90, 85];
console.log(`평균 : ${calculateAverage(marks)}`);
export {};
