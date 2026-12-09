//polyfill of includes function
if (!Array.prototype.includes) {
  Array.prototype.includes = function (target, fromIndex) {
    // how to access the current object of the function
    const array = this;

    let start = fromIndex || 0;
    if (start < 0) {
      start = Math.max(0, start + array.length);
    }
    for (let i = start; i < array.length; i++) {
      if (array[i] === target) {
        return true;
      }
    }
    return false;
  };
}

const array = ["A", "B", "C", "D"];

const isPresent = array.includes("A", -3);

console.log(isPresent);
