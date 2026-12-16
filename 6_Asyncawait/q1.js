console.log("A");

const getData = async () => {
  console.log("A");
  setTimeout(() => {
    console.log("B");
  }, 3000);
  console.log("C");
  return "Okay"; // resolve promise value okay, push finally and then function in  micro task queue
};

getData()
  .finally(() => {
    console.log("Done");
  })
  .then((v) => {
    console.log(v);
  })
  .catch((e) => {
    console.log("Error", e);
  });
console.log("D");
