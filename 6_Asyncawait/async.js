console.log("A");
async function getData(params) {
  console.log("D");
  throw "Bye"; // return a reject promise with reason Bye
}
console.log("B");
getData()
  .then((v) => {
    console.log(v);
  })
  .catch((e) => {
    console.log("Error", e);
  });
console.log("C");
