// 1. 문자열 유니언 타입 Status 만들기 ("success" / "error" / "loading" 중 하나)
// 2. 객체 타입 ApiResponse 만들기
//    - status: Status
//    - data: 선택적 속성 (any)
//    - error: 선택적 속성 (string)
// 3. ApiResponse를 받고 반환값이 없는(void) 함수 handleResponse 만들기
//    - status가 "success"면 data의 id, name 출력
//    - status가 "error"면 error 출력
//    - 그 외(loading)는 "Loading..." 출력
// 4. 두 번 호출해 보기
//    - { status: "success", data: { id: 1, name: "Alice" } }
//    - { status: "error", error: "Something went wrong." }
// 출력: Id: 1, Name: Alice
// 출력: Error: Something went wrong.
const handleResponse = (response) => {
    if (response.status == "success") {
        console.log(`Id:${response.data.id},Name:${response.data.name}`);
    }
    else if (response.status == "error") {
        console.log(`Data :${response.error}`);
    }
    else {
        console.log("Loading중,,,,");
    }
};
handleResponse({
    status: "success",
    data: {
        id: 1,
        name: 'alice'
    }
});
handleResponse({
    status: "error",
    error: "잘못됬습니다!"
});
handleResponse({
    status: 'loading'
});
const circle = {
    radius: 5,
    area() {
        return Number((Math.PI * this.radius ** 2).toFixed(2));
    }
};
console.log(`Circle Area: ${circle.area()}`);
const products = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Mouse", price: 20 }
];
const calculateTotal = (products) => {
    return products.reduce((sum, product) => sum + product.price, 0);
};
console.log(`Total Price: ${calculateTotal(products)}`);
const user = {
    name: "Eve",
    age: 30
};
const r1 = "admin";
const r2 = "guest";
const info = {
    name: "Kim",
    email: "kim@example.com"
};
const add = (a, b) => a + b;
console.log(add(10, 20));
const nums = [1, 2, 3, 4];
export {};
