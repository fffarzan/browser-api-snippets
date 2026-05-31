const buffer = new ArrayBuffer(16); // 16 bytes
const obj = {
  buffer,
};

const clonedObj = structuredClone(obj, { transfer: [buffer] });

const int32View2 = new Int32Array(clonedObj.buffer);
int32View2[0] = 42;
console.log(int32View2[0]);
