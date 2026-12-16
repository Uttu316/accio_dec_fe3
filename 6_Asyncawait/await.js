const api = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve("User");
    }, 3000);
  });

async function getUser() {
  console.log("B");
  const res = await api();
  console.log(res);
}

console.log("A");
getUser();
console.log("C");
