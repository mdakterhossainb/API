function sum(...params) {
    const sum = params.reduce((a, b) => a + b, 0);
    return sum;
}
const result = sum(1, 2, 3, 4);
console.log(result);
//  another
function sum(...numbers) {
    const s = numbers.reduce((a, b) => a + b);
    return s;
}
const rrr = sum(3, 4, 5, 6);
console.log(rrr);

console.log("bismillah");
