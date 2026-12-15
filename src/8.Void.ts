
const greetUser = (name: string): void => {
    console.log(`Hello, ${name}!`)
}

greetUser("Alice")

const printFruits = (fruits: string[]): void => {
    fruits.forEach((fruit) => {
        console.log(`🍎 ${fruit}`)
    })
}

printFruits(["사과", "바나나", "오렌지"])

const newFruits = (fruits: string[]): string[] => {
    return fruits.map((fruit) => `🍎 ${fruit}`)
}

console.log(newFruits(["사과", "바나나", "오렌지"]))