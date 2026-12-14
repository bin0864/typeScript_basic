let isCompleted:boolean=false
let hasPermission:boolean=true

console.log(`완료 ${isCompleted}`);

console.log(`권한 여부 ${hasPermission}`);


function checkAccess(userRole:string):boolean{
    return userRole==='admin'
}

let role:string='user'

console.log(`승인여부 ${checkAccess(role)}`)

function isPositive(num:number):boolean{
    return num > 0
}

let value:number=3

console.log(`양수 인가요? ${isPositive(value)}`)