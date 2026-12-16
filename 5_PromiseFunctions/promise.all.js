const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("A");
  }, 3000);
}); //resolve A 3Sec

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("B");
  }, 2000);
}); //resolve B 2Sec

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("C");
  }, 1000);
}); //resolve C 1Sec

const p = Promise.all([p1, p2, p3]);

console.time("s");
p.then((values) => {
  console.timeEnd("s");
  console.log(values);
}).catch((e) => {
  console.log(e);
});
