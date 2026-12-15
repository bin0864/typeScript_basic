const greetUser = (name) => {
    console.log(`Hello, ${name}!`);
};
greetUser("Alice");
const printFruits = (fruits) => {
    fruits.forEach((fruit) => {
        console.log(`🍎 ${fruit}`);
    });
};
printFruits(["사과", "바나나", "오렌지"]);
const newFruits = (fruits) => {
    return fruits.map((fruit) => `🍎 ${fruit}`);
};
console.log(newFruits(["사과", "바나나", "오렌지"]));
export {};
