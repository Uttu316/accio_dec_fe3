console.log("A");
const p1 = new Promise((resolve, reject) => {
  console.log("B");
  setTimeout(() => {
    if (2 < 4) {
      resolve("Hey");
    } else {
      reject("Bye");
    }
  }, 3000);
  console.log("C");
});
const p2 = new Promise((resolve, reject) => {
  console.log("D");
  reject("Oops");
  console.log("F");
});
const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("G");
    resolve("Okay");
  }, 10);
});

console.log("H");
p1.then((v) => {
  console.log("P1", v);
}).catch((e) => {
  console.log("Error p1", e);
});
p2.then((v) => {
  console.log("P2", v);
}).catch((e) => {
  console.log("Error p2", e);
});
p3.then((v) => {
  console.log("P3", v);
}).catch((e) => {
  console.log("Error p3", e);
});
console.log("I");
