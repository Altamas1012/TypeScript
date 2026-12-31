const chai = {
    name: "masalachai",
    price: 33,
    isHot: true
};
let tea;
tea = {
    name: "Gingar wali",
    price: 44,
    isHot: true
};
const updatchai = (updates) => {
    console.log("updating chai with", updates);
};
updatchai({ price: 30 });
updatchai({ name: "gingertea" });
updatchai({ isHot: true });
console.log(updatchai);
const chaiInfo = {
    name: "lemon Tea",
    price: 33
};
console.log(chaiInfo);
export {};
//# sourceMappingURL=objectTS.js.map