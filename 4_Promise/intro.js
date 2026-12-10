const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    if ("A" < "B") {
      resolve("Big");
    } else {
      reject("Small");
    }
  }, 3000);
});

p.then((value) => {
  console.log(value);
}).catch((err) => {
  console.log(err);
});
