console.log("A");

const getUserData = (userId) => {
  console.log("B");
  return new Promise((resolve, reject) => {
    console.log("C");
    setTimeout(() => {
      console.log("D");
      if (userId.indexOf("A")) {
        resolve("Hello");
      } else {
        reject("Bye");
      }
      console.log("E");
    }, 3000);
    console.log("F");
  });
  console.log("G");
};

console.log("H");

getUserData("Abc")
  .then((v) => {
    console.log(v);
  })
  .catch((e) => {
    console.log("Error", e);
  });
console.log("I");
