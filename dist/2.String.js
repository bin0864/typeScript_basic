let firstName = "John";
let lastName = "Doe";
let fullName = `${firstName} ${lastName}`;
console.log(fullName);
function greet(name) {
    return `Hello, ${name}`;
}
let userNmae = "Alice";
console.log(greet(userNmae));
let message = "TypeScript is fun!";
console.log(`메세지 길이 : ${message.length}`);
console.log(`대문자로 바꾸기 : ${message.toUpperCase()}`);
export {};
