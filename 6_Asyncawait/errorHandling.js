const api = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("User");
    }, 3000);
  });

async function getUser() {
  try {
    console.log("B");
    const res = await api();
    console.log(res);
  } catch (e) {
    console.log("Error", e);
  }
}

console.log("A");
getUser();
console.log("C");
