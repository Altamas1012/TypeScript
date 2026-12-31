console.log("NEW BUILD CHECK");
let value = "Altamas";
function printValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(2));
    }
}
printValue("alta");
printValue(122);
function printId(id) {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    }
    else {
        console.log(id);
    }
}
printId("Smooth Coding");
printId(10);
console.log("NEW BUILD CHECK");
export {};
//# sourceMappingURL=typeNarrowing.js.map