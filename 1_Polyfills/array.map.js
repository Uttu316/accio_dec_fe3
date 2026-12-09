if (!Array.prototype.map) {
  Array.prototype.map = function (callback) {
    let array = this;

    let output = [];
    for (let i = 0; i < array.length; i++) {
      output[i] = callback(array[i], i, array);
    }
    return output;
  };
}

let array = ["A", "B", "C", "D", "E"];

const output = array.map((item, index, arr) => {
  return item + index;
});
console.log(output);
