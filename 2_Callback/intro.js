const x = 8;
console.log("A");
function abc(a, b, callbackfn) {
  let p = 2;
  let q = 3;
  console.log("B");
  const r = callbackfn(p + a, q + b) + callbackfn(q + a, p + b);
  console.log("C");
  return r;
}

function mul(x, y) {
  console.log("D");
  return x * y;
}
const o = abc(2, 4, mul);
console.log("E");
console.log(o);
