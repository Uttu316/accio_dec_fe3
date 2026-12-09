if (!Array.prototype.forEach) {
  Array.prototype.forEach = function (callback) {
    let array = this;

    for (let i = 0; i < array.length; i++) {
      callback(array[i], i, array);
    }
  };
}

let array = ["A", "B", "C", "D", "E"];

array.forEach((item, index, arr) => {
  console.log(item);
});
