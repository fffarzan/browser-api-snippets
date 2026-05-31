const original = { name: "fff" };
original.itSelf = original;

const clone = structuredClone(original);

console.log("clone", clone);
console.log("is clone equals to original", clone === original);
console.log("is clone.name equals to fff", clone.name === "fff");
console.log("is clone.itSelf equals to clone", clone.itSelf === clone);
