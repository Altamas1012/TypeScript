const file = {
    name: "my chize",
    price: 150
};
const s = { id: 1, name: "my book" };
const apply50 = (p) => p * 0.5;
// without generic
function print(value) {
    return value;
}
console.log(print(100));
console.log(print("hii"));
// with  generic
function prints(vlaue) {
    return vlaue;
}
console.log(prints(100));
console.log(prints("hello bhai"));
function add(value) {
    return value;
}
add(100); // T aoutomaticaly number
add("hello"); // T aoutomaticaly string
let box1 = {
    value: 100
};
let box2 = {
    value: "hii"
};
export {};
//# sourceMappingURL=interfaceAndGen.js.map