const processInput = (value) => {
    if (typeof value === "string") {
        console.log(`String : ${value.toUpperCase()}`);
    }
    else if (typeof value === "number") {
        console.log(`Number : ${value.toFixed(2)}`);
    }
    else {
        console.log(`Unknown Type`);
    }
};
processInput("Hello");
processInput(123);
processInput(true);
const handle = (value) => {
    if (Array.isArray(value)) {
        console.log(`배열의 길이 : ${value.length}`);
    }
    else {
        console.log('배열이 아닙니다');
    }
};
handle([1, 2, 3]);
handle("어라;ㅓㅁㄴㄹ어ㅏㅓ");
let value = "Typescript";
// value=20
console.log(value.toUpperCase());
export {};
