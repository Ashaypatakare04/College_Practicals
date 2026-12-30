function add(a, b) {
  console.log(a + b);
}

function sub(a, b) {
  console.log(a - b);
}

function multiply(a, b) {
  console.log(a * b);
}

function division(a, b) {
  console.log(a / b);
}

let x = 2
let y= 10
let z= 4

switch (z) {
  case 1:
    add(x,y);
    break;
  case 2:
    sub(x,y); 
    break;
  case 3:
    multiply(x,y);
    break;
  case 4:
    division(x,y);
    break;
  default:
    console.log("Invalid choice");
}