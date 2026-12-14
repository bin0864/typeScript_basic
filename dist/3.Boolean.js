let isCompleted = false;
let hasPermission = true;
console.log(`완료 ${isCompleted}`);
console.log(`권한 여부 ${hasPermission}`);
function checkAccess(userRole) {
    return userRole === 'admin';
}
let role = 'user';
console.log(`승인여부 ${checkAccess(role)}`);
function isPositive(num) {
    return num > 0;
}
let value = 3;
console.log(`양수 인가요? ${isPositive(value)}`);
export {};
