const uInt8Array = new Uint8Array(1024 * 1024 * 8).map((v, i) => i); // 8MB = 1024 * 1024 * 8 B
console.log(uInt8Array.byteLength); // 8388608

// should be fixed.
const worker = new Worker("./worker.js");

worker.postMessage(uInt8Array, [uInt8Array.buffer]);
console.log(uInt8Array.byteLength); // 0
