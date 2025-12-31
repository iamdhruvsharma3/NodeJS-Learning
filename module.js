function myFunction1() {
  console.log("hello from function 1");
}

function myFunction2() {
  console.log("hello from function 2");
}

//myFunction2 overwrites myFunction1 in this case
// module.exports = myFunction1;

// module.exports = myFunction2;

//to solve this

module.exports = {
  foo: "bar",
  myFunction1,
  myFunction2,
};
