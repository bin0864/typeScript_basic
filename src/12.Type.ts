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


type Status = "success" | "error" | "loading"

type ApiResponse= {
    status:Status
    data?:any
    error?:string
}

const handleResponse=(response:ApiResponse)=>{
    if(response.status=="success"){
        console.log(`Id:${response.data.id},Name:${response.data.name}`)
    }else if(response.status=="error"){
        console.log(`Data :${response.error}`)

    }else{
        console.log("Loading중,,,,")
    }
}

handleResponse({
    status:"success",
    data:{
        id:1,
        name:'alice'
    }
})
handleResponse({
    status:"error",
    error:"잘못됬습니다!"
})
handleResponse({
    status:'loading'
})

// 1. 숫자를 돌려주는 메서드 area를 가진 타입 Shape 만들기
// 2. Shape에 radius: number를 더한 교차 타입(&) Circle 만들기
// 3. Circle 타입 객체 circle 만들기
//    - radius: 5
//    - area: 원의 넓이(π × 반지름²)를 소수 둘째 자리까지 number로 return
//      (힌트: this.radius, toFixed()는 문자열을 돌려줘요)
// 4. circle.area() 결과 출력하기
// 출력: Circle Area: 78.54

type Shape = {
  area: () => number;
};

type Circle = Shape & {
  radius: number;
};

const circle: Circle = {
  radius: 5,
  area() {
    return Number((Math.PI * this.radius ** 2).toFixed(2));
  }
};

console.log(`Circle Area: ${circle.area()}`);

// 1. 상품 타입 Product 만들기 (id: number, name: string, price: number)
// 2. Product 배열 products 만들기
//    - { id: 1, name: "Laptop", price: 1500 }
//    - { id: 2, name: "Mouse", price: 20 }
// 3. Product 배열을 받아 가격 합계(number)를 돌려주는 함수 calculateTotal 만들기 (힌트: reduce)
// 4. 총합 출력하기
// 출력: Total Price: 1520
type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Mouse", price: 20 }
];

const calculateTotal = (products: Product[]): number => {
  return products.reduce((sum, product) => sum + product.price, 0);
};

console.log(`Total Price: ${calculateTotal(products)}`);



















//1
type User = {
  name: string;
  age: number;
};

const user: User = {
  name: "Eve",
  age: 30
};

//2
type Role = "admin" | "user";

const r1: Role = "admin";
const r2: Role = "guest";

//3
type Person = { name: string };
type Account = { email: string };

type UserInfo = Person & Account;

const info: UserInfo = {
  name: "Kim",
  email: "kim@example.com"
};

//4
type AddFn = (a: number, b: number) => number;

const add: AddFn = (a, b) => a + b;

console.log(add(10, 20));

//5
type Container<T> = T[];

const nums: Container<number> = [1, 2, 3, 4];