const api = (userId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId % 2 === 0) {
        reject("UserF");
      } else {
        resolve("UserS");
      }
    }, 3000);
  });

async function getUser(users) {
  try {
    for (let i = 0; i < users.length; i++) {
      const res = await api(users[i]);
      console.log(res);
    }
    console.log("Done");
  } catch (e) {
    console.log("Error", e);
  }
}

const users = ["A", "B", "C"];

getUser(users);
console.log("Finish");
