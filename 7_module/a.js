console.log("B");
export let x = 20;

var y = 30;

const z = 40;

export function sum(a, b) {
  return a + b;
}

const Main = (title) => {
  const el = document.createElement("h2");
  el.innerHTML = title;
  document.body.append(el);
};
export default Main;
