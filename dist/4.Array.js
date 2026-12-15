let scores = [90, 85, 88];
let fruits = ["apple", "banana", "cherry"];
console.log(scores[1]);
console.log(fruits.length);
function calculateAverage(scores) {
    let total = scores.reduce((sum, score) => sum + score, 0);
    const result = total / scores.length;
    return Number(result.toFixed(2));
}
let marks = [75, 90, 85];
console.log(`평균 : ${calculateAverage(marks)}`);
let fruitList = ["apple", "banana", "cherry", "blueberry"];
const filterFruits = (fruits) => {
    return fruits.filter((fruit) => fruit.startsWith("b"));
};
console.log(`B로 시작하는 과일 : ${filterFruits(fruitList)}`);
let mixed = [42, "hello", true];
const printType = (arr) => {
    arr.forEach((item, index) => {
        console.log(`index:${index} : ${item} (type: ${typeof item})`);
    });
};
printType(mixed);
export {};
