const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("A");
  }, 3000);
}); //resolve A 3Sec

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("B");
  }, 2000);
}); //reject B 2Sec

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("C");
  }, 1000);
}); //reject C 1Sec

const p = Promise.race([p1, p2, p3]);

console.time("s");
p.then((values) => {
  console.timeEnd("s");
  console.log(values);
}).catch((e) => {
  console.log("error", e);
});
